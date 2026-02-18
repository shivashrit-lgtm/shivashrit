
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AssessmentResult } from '../types';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, Cell
} from 'recharts';
import { TrendingUp, AlertTriangle, Map, Zap, CheckCircle, XCircle } from 'lucide-react';

interface ResultsProps {
  result: AssessmentResult | null;
}

const Results: React.FC<ResultsProps> = ({ result }) => {
  const navigate = useNavigate();

  if (!result || !result.scores) {
    return (
      <div className="text-center py-20 bg-white rounded-3xl border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900">No assessment data found.</h2>
        <p className="text-slate-600 mt-2">Complete an assessment to see your results.</p>
        <button onClick={() => navigate('/select')} className="mt-6 px-6 py-2 bg-indigo-600 text-white rounded-xl font-bold">
          Start an Assessment
        </button>
      </div>
    );
  }

  const scores = result.scores || [];
  const chartData = scores.map(s => ({
    category: s.category || 'Skill',
    "Current Level": s.current || 0,
    "Target Level": s.required || 90,
    gap: (s.required || 90) - (s.current || 0)
  }));

  const totalCurrent = scores.length > 0 
    ? scores.reduce((acc, curr) => acc + (curr.current || 0), 0) / scores.length 
    : 0;

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">Analysis <span className="text-indigo-600">Report</span></h2>
          <p className="text-slate-600 text-lg">Subject: <span className="font-bold text-slate-900">{result.subject}</span></p>
        </div>
        <div className="bg-indigo-600 p-1 rounded-3xl shadow-xl shadow-indigo-100">
          <div className="bg-white/10 px-6 py-4 rounded-[1.4rem] text-white flex items-center gap-4 backdrop-blur-md">
            <div className="text-sm font-bold opacity-80 uppercase tracking-widest">Skill Index</div>
            <div className="text-4xl font-black">{Math.round(totalCurrent)}%</div>
          </div>
        </div>
      </div>

      {/* Quick Analysis Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="bg-emerald-100 p-3 rounded-2xl">
            <CheckCircle className="text-emerald-600" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase">Strengths</div>
            <div className="text-lg font-bold text-slate-900">{scores.filter(s => s.current >= 80).length} Categories</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="bg-rose-100 p-3 rounded-2xl">
            <XCircle className="text-rose-600" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase">Gaps Detected</div>
            <div className="text-lg font-bold text-slate-900">{scores.filter(s => s.current < 60).length} Focus Areas</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="bg-indigo-100 p-3 rounded-2xl">
            <Zap className="text-indigo-600" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase">Status</div>
            <div className="text-lg font-bold text-slate-900">{totalCurrent > 70 ? 'Industry Ready' : 'Training Needed'}</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Radar Chart for Overview */}
        <div className="bg-white p-8 rounded-4xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2 font-bold text-slate-800">
            <TrendingUp className="text-indigo-500" />
            Skill Gap Visualization
          </div>
          <div className="h-[350px] w-full">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="category" tick={{ fill: '#64748b', fontSize: 11 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} />
                  <Radar
                    name="Current"
                    dataKey="Current Level"
                    stroke="#4f46e5"
                    fill="#4f46e5"
                    fillOpacity={0.6}
                  />
                  <Radar
                    name="Required"
                    dataKey="Target Level"
                    stroke="#cbd5e1"
                    fill="#cbd5e1"
                    fillOpacity={0.1}
                  />
                  <Tooltip />
                  <Legend />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400">No chart data available</div>
            )}
          </div>
        </div>

        {/* Bar Chart for Details */}
        <div className="bg-white p-8 rounded-4xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2 font-bold text-slate-800">
            <AlertTriangle className="text-orange-500" />
            Gap Breakdown
          </div>
          <div className="h-[350px] w-full">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical" margin={{ left: 20, right: 20 }}>
                  <XAxis type="number" domain={[0, 100]} hide />
                  <YAxis dataKey="category" type="category" tick={{ fontSize: 11 }} width={100} />
                  <Tooltip 
                    cursor={{fill: '#f8fafc'}}
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="Current Level" radius={[0, 8, 8, 0]} barSize={24}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry["Current Level"] >= 80 ? '#10b981' : entry["Current Level"] < 50 ? '#ef4444' : '#4f46e5'} />
                    ))}
                  </Bar>
                  <Bar dataKey="Target Level" fill="#e2e8f0" radius={[0, 8, 8, 0]} barSize={12} opacity={0.4} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400">No comparison data available</div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-indigo-900 text-white p-12 rounded-4xl shadow-2xl shadow-indigo-200 space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Zap size={200} />
        </div>
        <div className="relative z-10 space-y-4">
          <h3 className="text-3xl font-black">Quick AI Summary</h3>
          <p className="text-indigo-100 leading-relaxed text-xl max-w-2xl font-medium">
            {result.summary || "Generating personalized insights..."}
          </p>
        </div>
        <div className="relative z-10 pt-4">
          <button 
            onClick={() => navigate('/roadmap')}
            className="bg-white text-indigo-900 px-10 py-5 rounded-2xl font-black text-lg flex items-center gap-4 hover:scale-105 transition-all shadow-xl"
          >
            <Map size={28} />
            View Full Action Roadmap
          </button>
        </div>
      </div>
    </div>
  );
};

export default Results;
