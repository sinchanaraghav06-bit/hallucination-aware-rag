
import React from 'react';
import { 
  FileText, 
  Upload, 
  MoreVertical, 
  Search, 
  Plus, 
  Filter,
  CheckCircle2,
  Clock,
  AlertCircle
} from 'lucide-react';
import { MOCK_DOCUMENTS } from '../constants';

const KnowledgeVault: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold text-slate-900">Knowledge Vault</h3>
          <p className="text-slate-500">Manage your indexed documentation and vector embeddings.</p>
        </div>
        <button className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-indigo-600/20 transition-all">
          <Plus className="w-5 h-5" />
          Ingest New Source
        </button>
      </div>

      {/* Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search vault..." 
            className="w-full pl-12 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-600 font-medium">
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-600 font-medium">
            <Upload className="w-4 h-4" />
            Import CSV
          </button>
        </div>
      </div>

      {/* Document Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_DOCUMENTS.map((doc) => (
          <div key={doc.id} className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all overflow-hidden">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-2xl ${
                  doc.type === 'pdf' ? 'bg-red-50 text-red-600' : 
                  doc.type === 'docx' ? 'bg-blue-50 text-blue-600' : 'bg-slate-50 text-slate-600'
                }`}>
                  <FileText className="w-6 h-6" />
                </div>
                <button className="text-slate-400 hover:text-slate-900 p-1">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
              <h4 className="font-bold text-slate-900 truncate mb-1 group-hover:text-indigo-600 transition-colors">{doc.name}</h4>
              <p className="text-xs text-slate-400 mb-4 uppercase font-bold tracking-widest">{doc.type} document • {doc.chunks} Chunks</p>
              
              <div className="flex items-center gap-2 text-xs font-semibold">
                {doc.status === 'indexed' ? (
                  <div className="flex items-center gap-1.5 text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Live & Searchable
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full">
                    <Clock className="w-3.5 h-3.5" />
                    Processing
                  </div>
                )}
              </div>
            </div>
            
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Added {doc.uploadDate}</span>
              <button className="text-indigo-600 font-bold hover:underline">Inspect Vector</button>
            </div>
          </div>
        ))}
        
        {/* Upload Placeholder */}
        <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center p-8 text-center hover:border-indigo-300 hover:bg-indigo-50/30 transition-all cursor-pointer group">
          <div className="bg-white p-4 rounded-full shadow-sm mb-4 group-hover:scale-110 transition-transform">
            <Upload className="w-8 h-8 text-indigo-500" />
          </div>
          <p className="font-bold text-slate-900">Drop files here</p>
          <p className="text-sm text-slate-400 mt-1">PDF, TXT, DOCX up to 50MB</p>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeVault;
