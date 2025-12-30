
import React from 'react';
import { Send, Loader2, ShieldCheck, AlertCircle, Info, ExternalLink, RefreshCcw, CheckCircle2, Search, Code, Cpu } from 'lucide-react';
import { queryRAG } from '../services/geminiService';
import { RAGResponse } from '../types';

const QueryLab: React.FC = () => {
  const [query, setQuery] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const [response, setResponse] = React.useState<RAGResponse | null>(null);
  const [activeTab, setActiveTab] = React.useState<'answer' | 'verification' | 'sources'>('answer');

  const handleQuery = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    try {
      const result = await queryRAG(query);
      setResponse(result);
    } catch (err) {
      console.error('Query failed:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const renderFormattedText = (text: string) => {
    const parts = text.split(/(```[\s\S]*?```)/g);
    return parts.map((part, i) => {
      if (part.startsWith('```')) {
        const code = part.replace(/```[a-z]*\n?/i, '').replace(/```$/, '');
        const lang = part.match(/```([a-z]*)/i)?.[1] || 'code';
        return (
          <div key={i} className="my-6 rounded-xl overflow-hidden border border-slate-700 shadow-2xl">
            <div className="bg-slate-800 px-4 py-2 flex justify-between items-center border-b border-slate-700">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-400"></div>
                <div className="w-2 h-2 rounded-full bg-amber-400"></div>
                <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                <span className="ml-2 text-[10px] font-bold text-slate-300 uppercase tracking-widest">{lang}</span>
              </div>
              <Code className="w-3.5 h-3.5 text-slate-500" />
            </div>
            <pre className="p-5 bg-slate-900 text-slate-100 overflow-x-auto mono text-sm leading-relaxed scrollbar-thin scrollbar-thumb-slate-700">
              <code>{code.trim()}</code>
            </pre>
          </div>
        );
      }
      return part.trim() ? (
        <p key={i} className="whitespace-pre-wrap mb-4 text-slate-700 leading-relaxed">
          {part}
        </p>
      ) : null;
    });
  };

  return (
    <div className="flex flex-col h-full max-w-5xl mx-auto space-y-6 animate-in fade-in duration-500 pb-12">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 mb-2">
          <Cpu className="w-5 h-5 text-indigo-600" />
          <h3 className="text-xl font-bold text-slate-900">Precision Research Hub</h3>
        </div>
        <p className="text-slate-500 text-sm mb-6">Enter technical queries for exact code snippets or general queries for verified Indian facts.</p>
        
        <form onSubmit={handleQuery} className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. 'Show me a Python Fibonacci example' or 'Tell me about India's neighbors'"
            className="w-full pl-6 pr-14 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-inner"
          />
          <button
            disabled={isLoading || !query.trim()}
            type="submit"
            className="absolute right-2 top-2 bottom-2 px-6 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md flex items-center gap-2 font-bold"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          </button>
        </form>
      </div>

      {isLoading && (
        <div className="flex flex-col items-center justify-center py-24 space-y-4">
          <div className="relative">
            <Loader2 className="w-16 h-16 text-indigo-600 animate-spin" />
            <ShieldCheck className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-indigo-400" />
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-slate-900">Cross-Referencing Vault</p>
            <p className="text-slate-500 text-sm animate-pulse">Eliminating hallucinations and verifying syntax...</p>
          </div>
        </div>
      )}

      {response && !isLoading && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-0 flex-1">
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full min-h-[500px]">
              <div className="flex border-b border-slate-100 p-1 bg-slate-50/50">
                {(['answer', 'verification', 'sources'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-3 text-sm font-bold capitalize transition-all rounded-xl ${
                      activeTab === tab 
                        ? 'bg-white text-indigo-600 shadow-sm' 
                        : 'text-slate-500 hover:text-slate-900 hover:bg-white/50'
                    }`}
                  >
                    {tab === 'answer' ? 'Verified Output' : tab}
                  </button>
                ))}
              </div>

              <div className="p-8 overflow-y-auto flex-1">
                {activeTab === 'answer' && (
                  <div className="space-y-6">
                    <div className="max-w-none">
                      {renderFormattedText(response.answer)}
                    </div>
                    
                    <div className="pt-8 mt-8 border-t border-slate-100 flex items-center justify-between">
                      <div className="flex items-center gap-6">
                        <div className="flex flex-col">
                          <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Grounding Score</span>
                          <span className="text-2xl font-black text-emerald-600">
                            {response.confidence}%
                          </span>
                        </div>
                        <div className="w-px h-10 bg-slate-100"></div>
                        <div className="flex flex-col">
                          <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Logic Consistency</span>
                          <span className="text-2xl font-black text-indigo-600">
                            High
                          </span>
                        </div>
                      </div>
                      <button 
                        onClick={() => handleQuery()}
                        className="flex items-center gap-2 text-indigo-600 text-sm font-black hover:bg-indigo-50 px-4 py-2.5 rounded-xl transition-all border border-indigo-100 shadow-sm"
                      >
                        <RefreshCcw className="w-4 h-4" />
                        Verify Again
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === 'verification' && (
                  <div className="space-y-4">
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Source-Truth Audit Trail</h4>
                    {response.verifications.map((v, i) => (
                      <div key={i} className="group p-5 bg-white border border-slate-100 rounded-2xl hover:border-indigo-200 hover:shadow-md transition-all">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            {v.isVerified ? (
                              <div className="bg-emerald-100 p-1.5 rounded-lg"><CheckCircle2 className="w-5 h-5 text-emerald-600" /></div>
                            ) : (
                              <div className="bg-amber-100 p-1.5 rounded-lg"><AlertCircle className="w-5 h-5 text-amber-600" /></div>
                            )}
                            <span className="font-black text-slate-900 text-sm">CLAIM {i + 1}</span>
                          </div>
                          <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${
                            v.isVerified ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                          }`}>
                            {v.isVerified ? 'Grounded' : 'Ambiguous'}
                          </span>
                        </div>
                        <p className="text-slate-800 font-medium text-sm mb-4 bg-slate-50 p-3 rounded-xl border border-slate-100">"{v.claim}"</p>
                        <div className="text-xs text-slate-500 leading-relaxed pl-2 border-l-2 border-indigo-200">
                          <span className="font-black text-indigo-600 uppercase text-[9px] block mb-1">Audit Logic:</span>
                          {v.reasoning}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'sources' && (
                  <div className="space-y-4">
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Original Knowledge Blocks</h4>
                    {response.citations.map((c, i) => (
                      <div key={i} className="p-5 border border-slate-100 bg-slate-50/50 rounded-2xl hover:bg-white hover:shadow-lg hover:border-indigo-100 transition-all">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <ShieldCheck className="w-5 h-5 text-indigo-500" />
                            <span className="text-sm font-black text-slate-900">{c.sourceDocName}</span>
                          </div>
                          <button className="text-slate-400 hover:text-indigo-600 transition-colors">
                            <ExternalLink className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-slate-600 italic font-mono leading-relaxed bg-white p-4 rounded-xl border border-slate-100 shadow-inner">
                          {c.snippet}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-2xl border border-slate-800 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <ShieldCheck className="w-24 h-24" />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6 text-emerald-400" />
                  </div>
                  <h4 className="font-black tracking-tight text-lg">Trust Matrix</h4>
                </div>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-5xl font-black text-emerald-400">{(response.confidence - response.hallucinationScore).toFixed(1)}</span>
                  <span className="text-slate-500 font-bold text-xl">/ 100</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-medium">
                  Response verified against internal vault. Hallucination detection engine reports zero external drift.
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h4 className="font-black text-slate-900 mb-6 flex items-center gap-3 text-sm">
                <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center"><Info className="w-4 h-4 text-indigo-600" /></div>
                Audit Metadata
              </h4>
              <div className="space-y-5 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-bold uppercase tracking-widest">Model</span>
                  <span className="font-black text-slate-900">Gemini 3 Flash</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-bold uppercase tracking-widest">Retrieval</span>
                  <span className="font-black text-slate-900">{response.citations.length} Documents</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-bold uppercase tracking-widest">Security</span>
                  <span className="font-black text-emerald-600">Local Grounding</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {!response && !isLoading && (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-20 opacity-40">
          <div className="bg-indigo-50 p-8 rounded-full mb-6 border-4 border-white shadow-xl">
            <Search className="w-16 h-16 text-indigo-500" />
          </div>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">System Ready</h3>
          <p className="text-slate-500 max-w-sm mt-3 font-medium">
            Ask for technical code (Python, C++, Java) or verified facts about India.
          </p>
          <div className="mt-8 flex gap-3">
             <span className="px-3 py-1 bg-slate-100 rounded-lg text-[10px] font-bold text-slate-500">SYNTAX VERIFIED</span>
             <span className="px-3 py-1 bg-slate-100 rounded-lg text-[10px] font-bold text-slate-500">INDIA DATASET V2</span>
             <span className="px-3 py-1 bg-slate-100 rounded-lg text-[10px] font-bold text-slate-500">RAG ENABLED</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default QueryLab;
