
import React from 'react';
import { 
  Search, 
  Clock, 
  ChevronRight, 
  ShieldCheck, 
  AlertTriangle, 
  Trash2, 
  Filter,
  ArrowDownToLine,
  Eye,
  CheckCircle2
} from 'lucide-react';
import { MOCK_HISTORY } from '../constants';
import { HistoryItem } from '../types';

const HistoryLogs: React.FC = () => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedItem, setSelectedItem] = React.useState<HistoryItem | null>(null);

  const filteredHistory = MOCK_HISTORY.filter(item => 
    item.query.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">System Audit Logs</h3>
          <p className="text-slate-500 font-medium">Traceable history of all RAG generations and verification cycles.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2.5 rounded-xl font-bold hover:bg-slate-50 transition-all shadow-sm">
            <ArrowDownToLine className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Logs List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Filter logs by query content..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
              />
            </div>
            <button className="p-2 text-slate-400 hover:text-indigo-600">
              <Filter className="w-5 h-5" />
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="divide-y divide-slate-100">
              {filteredHistory.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  className={`w-full text-left p-6 hover:bg-slate-50 transition-all flex items-center gap-4 group ${selectedItem?.id === item.id ? 'bg-indigo-50/50 border-l-4 border-l-indigo-600' : ''}`}
                >
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                    item.riskLevel === 'low' ? 'bg-emerald-50 text-emerald-600' : 
                    item.riskLevel === 'medium' ? 'bg-amber-50 text-amber-600' : 'bg-red-50 text-red-600'
                  }`}>
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                        <Clock className="w-3 h-3" />
                        {new Date(item.timestamp).toLocaleString()}
                      </span>
                      <span className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter ${
                        item.riskLevel === 'low' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        {item.riskLevel} risk
                      </span>
                    </div>
                    <h4 className="text-slate-900 font-bold truncate pr-8">{item.query}</h4>
                  </div>

                  <ChevronRight className={`w-5 h-5 text-slate-300 group-hover:text-indigo-600 transition-all ${selectedItem?.id === item.id ? 'translate-x-1 text-indigo-600' : ''}`} />
                </button>
              ))}
            </div>
            
            {filteredHistory.length === 0 && (
              <div className="p-12 text-center">
                <p className="text-slate-400 font-medium italic">No logs found matching your search.</p>
              </div>
            )}
          </div>
        </div>

        {/* Details Sidebar */}
        <div className="space-y-6">
          {selectedItem ? (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden animate-in slide-in-from-right-4 duration-300 h-fit sticky top-8">
              <div className="bg-slate-900 p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-emerald-500/20 p-2 rounded-xl">
                    <Eye className="w-5 h-5 text-emerald-400" />
                  </div>
                  <button onClick={() => setSelectedItem(null)} className="text-slate-400 hover:text-white">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                <h4 className="text-lg font-black leading-tight mb-2">Detailed Inspection</h4>
                <p className="text-slate-400 text-xs font-medium">Audit reference: {selectedItem.id}</p>
              </div>

              <div className="p-6 space-y-6">
                <div>
                  <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Query Context</h5>
                  <p className="text-sm font-bold text-slate-800 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
                    "{selectedItem.query}"
                  </p>
                </div>

                <div>
                  <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Confidence Metrics</h5>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
                      <p className="text-[10px] font-black text-emerald-700 uppercase mb-1">Grounding</p>
                      <p className="text-2xl font-black text-emerald-800">{selectedItem.confidence}%</p>
                    </div>
                    <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-100">
                      <p className="text-[10px] font-black text-indigo-700 uppercase mb-1">Purity</p>
                      <p className="text-2xl font-black text-indigo-800">100%</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Claim Verifications ({selectedItem.verifications.length})</h5>
                  <div className="space-y-3">
                    {selectedItem.verifications.map((v, i) => (
                      <div key={i} className="flex gap-3 items-start p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-slate-900 mb-1">{v.claim}</p>
                          <p className="text-[10px] text-slate-500 leading-tight italic">{v.reasoning}</p>
                        </div>
                      </div>
                    ))}
                    {selectedItem.verifications.length === 0 && (
                      <p className="text-xs text-slate-400 italic">No explicit claims identified for verification.</p>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <button className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2">
                    <ShieldCheck className="w-4 h-4" />
                    Run Re-verification
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl p-12 text-center h-fit sticky top-8">
              <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                <AlertTriangle className="w-8 h-8 text-slate-300" />
              </div>
              <h4 className="text-slate-900 font-black tracking-tight mb-2">No Selection</h4>
              <p className="text-slate-500 text-sm font-medium">Select an entry from the audit logs to inspect the full verification lifecycle.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HistoryLogs;
