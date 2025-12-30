
import { GoogleGenAI, Type } from "@google/genai";
import { RAGResponse, Document, Citation, ClaimVerification } from "../types";
import { MOCK_DOCUMENTS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const queryRAG = async (query: string): Promise<RAGResponse> => {
  const queryLower = query.toLowerCase();
  
  // 1. Precise Retrieval Logic
  let relevantDocs = MOCK_DOCUMENTS.filter(doc => {
    const keywords = [
      'python', 'java', 'c++', 'javascript', 'india', 'revenue', 'isro', 
      'geography', 'polity', 'code', 'hello world', 'average', 'sum', 'math'
    ];
    return keywords.some(k => queryLower.includes(k) && doc.content.toLowerCase().includes(k));
  });

  if (relevantDocs.length === 0) {
    relevantDocs = [MOCK_DOCUMENTS[0]]; 
  }

  const context = relevantDocs.map(d => `[Doc: ${d.name}] ${d.content}`).join('\n\n');
  
  // 2. Strict Generation with Intent Parsing
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `
      You are a Grounded Research Assistant. 
      Use the following Knowledge Base as your ONLY source of truth:
      ---
      ${context}
      ---

      User Question: ${query}

      STRICT OUTPUT RULES:
      1. INTENT CHECK: 
         - If the user asks for INFORMATION (e.g. "Tell me about India"), provide ONLY descriptive text.
         - If the user asks for CODE (e.g. "Write hello world in Python"), provide ONLY the markdown code block.
         - If the user asks for BOTH, provide both clearly separated.
      2. ZERO HALLUCINATION: Only use facts/syntax from the context. If the context has a Python example for sum/average, use that logic.
      3. ACCURACY: Ensure the code is syntactically correct for the requested language.
      4. CITATIONS: Extract 3 key factual claims to verify.

      Output as JSON.
    `,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          answer: { type: Type.STRING, description: "Markdown text or code blocks." },
          confidence: { type: Type.NUMBER },
          hallucinationScore: { type: Type.NUMBER },
          verifications: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                claim: { type: Type.STRING },
                isVerified: { type: Type.BOOLEAN },
                reasoning: { type: Type.STRING },
                confidence: { type: Type.NUMBER }
              },
              required: ["claim", "isVerified", "reasoning", "confidence"]
            }
          }
        },
        required: ["answer", "confidence", "hallucinationScore", "verifications"]
      }
    }
  });

  const data = JSON.parse(response.text || '{}');

  const citations: Citation[] = relevantDocs.map((doc, idx) => ({
    id: `cit-${idx}`,
    sourceDocId: doc.id,
    sourceDocName: doc.name,
    snippet: doc.content.substring(0, 300).trim() + '...',
    relevance: 100
  }));

  return {
    query,
    answer: data.answer || "No matching data found in the vault.",
    hallucinationScore: data.hallucinationScore ?? 0,
    confidence: data.confidence ?? 100,
    citations,
    verifications: (data.verifications || []).map((v: any) => ({
      ...v,
      sourceReferenceIds: [citations[0]?.id]
    })),
    timestamp: new Date().toISOString()
  };
};
