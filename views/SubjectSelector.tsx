
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Code2, Microscope, Cpu, Database, Layout } from 'lucide-react';
import { Subject } from '../types';

interface SubjectCardProps {
  id: Subject;
  icon: React.ReactNode;
  color: string;
  title: string;
  desc: string;
}

const SubjectSelector: React.FC = () => {
  const navigate = useNavigate();

  const subjects: SubjectCardProps[] = [
    { 
      id: 'CSE', 
      icon: <Code2 size={32} />, 
      color: 'blue', 
      title: 'CSE', 
      desc: 'Data Structures, Algos, OS, Networking.' 
    },
    { 
      id: 'ML', 
      icon: <Microscope size={32} />, 
      color: 'purple', 
      title: 'Machine Learning', 
      desc: 'Neural Networks, AI, Stats.' 
    },
    { 
      id: 'IoT', 
      icon: <Cpu size={32} />, 
      color: 'emerald', 
      title: 'IoT', 
      desc: 'Sensors, Edge Computing, Protocols.' 
    },
    { 
      id: 'Data Science', 
      icon: <Database size={32} />, 
      color: 'amber', 
      title: 'Data Science', 
      desc: 'Data Wrangling, Analysis, SQL.' 
    },
    { 
      id: 'Web Development', 
      icon: <Layout size={32} />, 
      color: 'rose', 
      title: 'Web Development', 
      desc: 'Fullstack, Security, Responsive UI.' 
    },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-10 animate-in slide-in-from-bottom-4 duration-500">
      <div className="text-center space-y-3">
        <h2 className="text-3xl font-bold text-slate-900">Choose Your Domain</h2>
        <p className="text-slate-600">Select an area to measure your current industry readiness.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subjects.map((s) => (
          <button 
            key={s.id}
            onClick={() => navigate(`/subject-info/${s.id}`)}
            className="group relative bg-white p-8 rounded-3xl border border-slate-200 hover:border-indigo-500 hover:shadow-2xl transition-all text-left overflow-hidden flex flex-col h-full"
          >
            <div className={`bg-${s.color}-100 text-${s.color}-600 p-3 rounded-2xl w-fit mb-4`}>
              {s.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">{s.title}</h3>
            <p className="text-slate-600 text-sm flex-grow">{s.desc}</p>
            <div className="pt-4 flex items-center gap-2 text-indigo-600 font-semibold text-sm">
              View Requirements <span className="group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SubjectSelector;
