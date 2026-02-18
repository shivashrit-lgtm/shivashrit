
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AssessmentResult } from '../types';
import { 
  CheckCircle2, 
  Circle, 
  GraduationCap, 
  ExternalLink, 
  Sparkles, 
  Clock,
  ArrowRight
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface RoadmapProps {
  result: AssessmentResult | null;
  progress: string[];
  onUpdateProgress: (id: string) => void;
}

const Roadmap: React.FC<RoadmapProps> = ({ result, progress, onUpdateProgress }) => {
  const navigate = useNavigate();

  if (!result || !result.roadmap) {
    return (
      <div className="text-center py-20 bg-white rounded-3xl border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900">Please complete an assessment first.</h2>
        <button onClick={() => navigate('/select')} className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-xl font-bold">
          Start Assessment
        </button>
      </div>
    );
  }

  const roadmap = result.roadmap || [];
  const completedCount = roadmap.filter(step => progress.includes(step.id)).length;
  const progressPercent = roadmap.length > 0 ? Math.round((completedCount / roadmap.length) * 100) : 0;

  const chartData = [
    { name: 'Completed', value: progressPercent, color: '#4f46e5' },
    { name: 'Remaining', value: 100 - progressPercent, color: '#f1f5f9' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in slide-in-from-right-8 duration-500 pb-20">
      {/* Progress Section */}
      <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="space-y-4 flex-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 text-indigo-600 font-bold uppercase tracking-wider text-xs">
            <Sparkles size={16} />
            Career Progression
          </div>
          <h2 className="text-4xl font-black text-slate-900 leading-none">Your Personalized Path</h2>
          <p className="text-slate-500 text-lg max-w-md">
            Following your {result.subject} analysis, complete these phases to close your identified skill gaps.
          </p>
        </div>
        
        <div className="relative w-44 h-44 flex items-center justify-center shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={85}
                paddingAngle={4}
                dataKey="value"
                startAngle={90}
                endAngle={450}
                animationDuration={1500}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-black text-slate-900 tracking-tighter">{progressPercent}%</span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Mastery</span>
          </div>
        </div>
      </div>

      {/* Roadmap Phase List */}
      <div className="space-y-6 relative">
        {roadmap.map((step, idx) => {
          const isCompleted = progress.includes(step.id);
          const resources = step.resources || [];

          return (
            <div key={step.id || idx} className="group">
              <div className={`relative bg-white rounded-[2.5rem] border transition-all duration-300 overflow-hidden ${
                isCompleted 
                  ? 'border-indigo-100 bg-indigo-50/20' 
                  : 'border-slate-200 shadow-md hover:shadow-xl hover:border-indigo-300'
              }`}>
                {/* Status Bar */}
                <div className={`absolute top-0 left-0 bottom-0 w-2 transition-colors ${
                  isCompleted ? 'bg-emerald-500' : 'bg-slate-200'
                }`} />

                <div className="p-8 sm:p-10 ml-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3">
                      <div className={`flex items-center justify-center w-12 h-12 rounded-2xl transition-colors ${
                        isCompleted ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400'
                      }`}>
                        {isCompleted ? <CheckCircle2 size={24} /> : <span className="text-lg font-black">{idx + 1}</span>}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">Phase {idx + 1}</span>
                          <span className="w-1 h-1 bg-slate-300 rounded-full" />
                          <div className="flex items-center gap-1 text-[10px] font-bold text-slate-500 uppercase">
                            <Clock size={12} className="text-slate-400" /> {step.timeline}
                          </div>
                        </div>
                        <h4 className="text-2xl font-bold text-slate-900 tracking-tight">{step.title}</h4>
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => onUpdateProgress(step.id)}
                      className={`px-6 py-3 text-sm font-black rounded-2xl transition-all ${
                        isCompleted 
                          ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200' 
                          : 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 hover:scale-105 active:scale-95'
                      }`}
                    >
                      {isCompleted ? 'Completed' : 'Complete Phase'}
                    </button>
                  </div>

                  <p className="text-slate-600 text-lg leading-relaxed mb-8 max-w-2xl">
                    {step.description}
                  </p>
                  
                  {resources.length > 0 && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest">
                        <GraduationCap size={14} />
                        Recommended Courses & Resources
                      </div>
                      <div className="flex flex-wrap gap-3">
                        {resources.map((res, ridx) => (
                          <a 
                            key={ridx} 
                            href={`https://www.google.com/search?q=${encodeURIComponent(res + " course")}`} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-5 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold text-slate-700 hover:bg-white hover:border-indigo-200 hover:text-indigo-600 transition-all group/link"
                          >
                            <span className="truncate max-w-[150px] sm:max-w-xs">{res}</span>
                            <ExternalLink size={14} className="text-slate-300 group-hover/link:text-indigo-400" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {progressPercent === 100 && (
        <div className="bg-indigo-900 p-12 rounded-[3rem] text-center text-white shadow-2xl space-y-8 animate-in zoom-in-95 duration-700">
          <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto backdrop-blur-md">
            <CheckCircle2 size={48} className="text-white" />
          </div>
          <div className="space-y-4">
            <h3 className="text-4xl font-black tracking-tight">Certification Ready</h3>
            <p className="text-indigo-100 max-w-xl mx-auto text-xl opacity-80 leading-relaxed">
              You've successfully completed every phase of your {result.subject} roadmap. You have closed the gap between your current skills and industry requirements.
            </p>
          </div>
          <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate('/select')}
              className="bg-white text-indigo-900 px-10 py-4 rounded-2xl font-black text-lg hover:scale-105 transition-all flex items-center justify-center gap-3 shadow-xl"
            >
              Analyze New Skill <ArrowRight size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Roadmap;
