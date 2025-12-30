
export interface Document {
  id: string;
  name: string;
  type: 'pdf' | 'txt' | 'docx';
  uploadDate: string;
  chunks: number;
  status: 'indexed' | 'processing' | 'failed';
  content: string;
}

export interface Citation {
  id: string;
  sourceDocId: string;
  sourceDocName: string;
  snippet: string;
  relevance: number;
}

export interface ClaimVerification {
  claim: string;
  isVerified: boolean;
  confidence: number;
  reasoning: string;
  sourceReferenceIds: string[];
}

export interface RAGResponse {
  query: string;
  answer: string;
  hallucinationScore: number; // 0-100 (higher is worse)
  confidence: number; // 0-100
  citations: Citation[];
  verifications: ClaimVerification[];
  timestamp: string;
}

export interface HistoryItem extends RAGResponse {
  id: string;
  riskLevel: 'low' | 'medium' | 'high';
}

export interface SystemStats {
  totalDocuments: number;
  totalQueries: number;
  avgHallucinationRate: number;
  avgConfidence: number;
}

export type ViewType = 'dashboard' | 'query' | 'vault' | 'history';
