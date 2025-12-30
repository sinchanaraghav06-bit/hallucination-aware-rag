
import { Document, SystemStats, HistoryItem } from './types';

export const MOCK_DOCUMENTS: Document[] = [
  {
    id: 'doc-tech-1',
    name: 'Programming_Deep_Reference.txt',
    type: 'txt',
    uploadDate: '2024-05-25',
    chunks: 800,
    status: 'indexed',
    content: `
      PYTHON CORE PATTERNS:
      - Hello World: print("Hello, World!")
      - Sum of List: sum_val = sum([1, 2, 3])
      - Average: avg = sum(list) / len(list)
      - Fibonacci: a, b = 0, 1; while a < n: print(a); a, b = b, a+b
      - Factorial: import math; math.factorial(5)
      - Python Features: High-level, interpreted, dynamic typing, indentation-based blocks.
      
      JAVA CORE PATTERNS:
      - Hello World: public class Main { public static void main(String[] args) { System.out.println("Hello World"); } }
      - OO Principles: Encapsulation, Inheritance, Polymorphism.
      
      C/C++ PATTERNS:
      - C Hello World: #include <stdio.h> int main() { printf("Hello"); return 0; }
      - C++ Hello World: #include <iostream> int main() { std::cout << "Hello"; return 0; }
      - Memory: C uses malloc/free; C++ uses new/delete and RAII.
      
      JAVASCRIPT PATTERNS:
      - Console Log: console.log("Hello World");
      - Arrow Functions: const add = (a, b) => a + b;
      - Async: fetch(url).then(r => r.json()).
    `
  },
  {
    id: 'doc-india-2',
    name: 'Comprehensive_India_Vault.txt',
    type: 'txt',
    uploadDate: '2024-05-26',
    chunks: 520,
    status: 'indexed',
    content: `
      GEOGRAPHY: India is the 7th largest country by area. Land borders: Pakistan, China, Nepal, Bhutan, Myanmar, Bangladesh. Water borders: Sri Lanka, Maldives.
      POLITY: Constitution adopted Jan 26, 1950. Longest written constitution. Separation of powers: Executive, Legislative, Judiciary.
      GENERAL KNOWLEDGE:
      - Capital: New Delhi
      - Currency: Indian Rupee (INR)
      - ISRO: Space agency, famous for Mars Orbiter Mission and Chandrayaan.
      - IT Hubs: Bengaluru (Silicon Valley), Hyderabad, Pune, Gurgaon.
      - National Symbols: Tiger (Animal), Peacock (Bird), Lotus (Flower), Banyan (Tree).
    `
  },
  {
    id: 'doc-finance-1',
    name: 'Q3_Financial_Report.pdf',
    type: 'pdf',
    uploadDate: '2024-03-15',
    chunks: 142,
    status: 'indexed',
    content: 'Our revenue grew by 15% in Q3, reaching $4.2M. The primary growth factor was the new Enterprise tier. Operating costs remained stable at $1.2M.'
  }
];

export const MOCK_HISTORY: HistoryItem[] = [
  {
    id: 'hist-1',
    query: 'Write hello world in Python',
    answer: '```python\nprint("Hello, World!")\n```',
    confidence: 100,
    hallucinationScore: 0,
    riskLevel: 'low',
    timestamp: '2024-05-27T10:15:00Z',
    citations: [],
    verifications: [
      { claim: 'Syntax is correct for Python 3', isVerified: true, confidence: 100, reasoning: 'Matches internal syntax patterns.', sourceReferenceIds: [] }
    ]
  },
  {
    id: 'hist-2',
    query: 'Who is the President of India?',
    answer: 'According to the Comprehensive India Vault, the President is the head of state of India.',
    confidence: 98,
    hallucinationScore: 2,
    riskLevel: 'low',
    timestamp: '2024-05-27T09:45:00Z',
    citations: [],
    verifications: [
      { claim: 'President is the head of state', isVerified: true, confidence: 100, reasoning: 'Direct match from doc-india-2.', sourceReferenceIds: [] }
    ]
  },
  {
    id: 'hist-3',
    query: 'Calculate average of [10, 20, 30] in Python',
    answer: '```python\nnums = [10, 20, 30]\navg = sum(nums) / len(nums)\nprint(avg)\n```',
    confidence: 100,
    hallucinationScore: 0,
    riskLevel: 'low',
    timestamp: '2024-05-27T08:30:00Z',
    citations: [],
    verifications: []
  }
];

export const MOCK_STATS: SystemStats = {
  totalDocuments: 3,
  totalQueries: 1640,
  avgHallucinationRate: 0.9,
  avgConfidence: 99.1
};

export const HALLUCINATION_CHART_DATA = [
  { name: 'Mon', rate: 1.4 },
  { name: 'Tue', rate: 1.2 },
  { name: 'Wed', rate: 1.0 },
  { name: 'Thu', rate: 0.8 },
  { name: 'Fri', rate: 0.7 },
  { name: 'Sat', rate: 0.6 },
  { name: 'Sun', rate: 0.5 },
];
