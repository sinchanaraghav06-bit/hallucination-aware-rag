
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { FileText, MessageSquare, AlertTriangle, CheckCircle2, TrendingUp, ArrowUpRight } from 'lucide-react';
import { MOCK_STATS, HALLUCINATION_CHART_DATA } from '../constants';

const StatCard = ({ title, value, unit, icon: Icon, color, trend }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
        <div className="flex items-baseline gap-1">
          <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
          <span className="text-slate-400 text-sm">{unit}</span>
        </div>
      </div>
      <div className={`p-3 rounded-xl ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
    </div>
    {trend && (
      <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full w-fit">
        <TrendingUp className="w-3.5 h-3.5" />
        {trend} vs last month
      </div>
    )}
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <StatCard 
          title="Indexed Docs" 
          value={MOCK_STATS.totalDocuments} 
          unit="files" 
          icon={FileText} 
          color="bg-indigo-50 text-indigo-600" 
          trend="+12%"
        />
        <StatCard 
          title="Total Queries" 
          value={MOCK_STATS.totalQueries.toLocaleString()} 
          unit="requests" 
          icon={MessageSquare} 
          color="bg-blue-50 text-blue-600" 
          trend="+8.4%"
        />
        <StatCard 
          title="Hallucination Rate" 
          value={MOCK_STATS.avgHallucinationRate} 
          unit="%" 
          icon={AlertTriangle} 
          color="bg-amber-50 text-amber-600" 
          trend="-2.1%"
        />
        <StatCard 
          title="Avg Confidence" 
          value={MOCK_STATS.avgConfidence} 
          unit="%" 
          icon={CheckCircle2} 
          color="bg-emerald-50 text-emerald-600" 
          trend="+1.2%"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Hallucination Trend Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Hallucination Accuracy</h3>
              <p className="text-sm text-slate-500">Weekly rate of verified claims</p>
            </div>
            <button className="text-sm text-indigo-600 font-semibold flex items-center gap-1 hover:underline">
              View full report <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={HALLUCINATION_CHART_DATA}>
                <defs>
                  <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dx={-10} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="rate" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorRate)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Source Distribution */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Source Health</h3>
          <div className="space-y-6">
            {[
              { name: 'Financial PDFs', health: 98, color: 'bg-emerald-500' },
              { name: 'Compliance Manuals', health: 94, color: 'bg-indigo-500' },
              { name: 'Legal TXT Files', health: 82, color: 'bg-amber-500' },
              { name: 'Wiki Articles', health: 76, color: 'bg-red-500' },
            ].map((source, i) => (
              <div key={i}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-slate-700">{source.name}</span>
                  <span className="text-sm font-bold text-slate-900">{source.health}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full ${source.color}`} style={{ width: `${source.health}%` }}></div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 p-4 bg-slate-50 rounded-xl border border-slate-100">
            <p className="text-xs text-slate-500 leading-relaxed italic">
              "System is detecting high noise in Wiki Articles source. Recommendation: Re-indexing suggested."
            </p>
          </div>
        </div>
      </div>

      {/* Recent High-Risk Logs */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="text-lg font-bold text-slate-900">Recent Validation Alerts</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Timestamp</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Query Snippet</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Risk Level</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Detected Issue</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { time: '2 mins ago', query: 'What are the penalty clauses...', risk: 'High', issue: 'Entity Hallucination', status: 'Pending Review' },
                { time: '14 mins ago', query: 'List revenue by region...', risk: 'Medium', issue: 'Calculation Error', status: 'Auto-corrected' },
                { time: '1 hour ago', query: 'Summary of GDPR Art 4...', risk: 'Low', issue: 'Minor Paraphrasing', status: 'Verified' },
              ].map((log, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-slate-600">{log.time}</td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-900 truncate max-w-[200px]">{log.query}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      log.risk === 'High' ? 'bg-red-50 text-red-700' : 
                      log.risk === 'Medium' ? 'bg-amber-50 text-amber-700' : 'bg-blue-50 text-blue-700'
                    }`}>
                      {log.risk}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{log.issue}</td>
                  <td className="px-6 py-4 text-sm text-slate-500 italic">{log.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
