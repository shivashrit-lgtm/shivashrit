
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getRequiredSkills } from '../services/geminiService';
import { Subject } from '../types';
import { Loader2, BookOpen, Target, ArrowRight, ShieldCheck } from 'lucide-react';

const SubjectInfo: React.FC = () => {
  const { subject } = useParams<{ subject: string }>();
  const navigate = useNavigate();
  const [skillGroups, setSkillGroups] = useState<{ category: string; skills: string[] }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSkills = async () => {
      if (subject) {
        const skills = await getRequiredSkills(subject as Subject);
        setSkillGroups(skills);
        setLoading(false);
      }
    };
    fetchSkills();
  }, [subject]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
        <Loader2 className="w-10 h-10 animate-spin text-indigo-600" />
        <p className="text-slate-600 font-medium">Fetching industry standards for {subject}...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-500">
      <div className="bg-white p-8 sm:p-12 rounded-[2.5rem] border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5">
           <BookOpen size={120} className="text-indigo-600" />
        </div>
        
        <div className="relative z-10 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-indigo-600 font-bold uppercase tracking-widest text-xs">
              <ShieldCheck size={16} /> Industry Standard Requirements
            </div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Required Skills for <span className="text-indigo-600">{subject}</span></h2>
            <p className="text-slate-500 text-lg max-w-2xl">
              To excel in this field, modern professionals are expected to master the following competencies. How many do you already know?
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            {skillGroups.map((group, idx) => (
              <div key={idx} className="bg-slate-50 p-6 rounded-3xl border border-slate-100 space-y-4">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Target size={18} className="text-indigo-500" />
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill, sIdx) => (
                    <span key={sIdx} className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 shadow-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-slate-100">
            <div className="text-slate-500 text-sm italic">
              Ready to see where you stand? Take our 5-question quick assessment.
            </div>
            <button 
              onClick={() => navigate(`/test/${subject}`)}
              className="w-full sm:w-auto px-10 py-4 bg-indigo-600 text-white font-black rounded-2xl shadow-xl shadow-indigo-100 hover:scale-105 transition-all flex items-center justify-center gap-3"
            >
              Start Skill Assessment <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubjectInfo;
