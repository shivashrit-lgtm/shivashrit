
import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Home from './views/Home';
import SubjectSelector from './views/SubjectSelector';
import SubjectInfo from './views/SubjectInfo';
import MockTest from './views/MockTest';
import Results from './views/Results';
import Roadmap from './views/Roadmap';
import { AssessmentResult } from './types';
import { ArrowLeft, BrainCircuit } from 'lucide-react';

const App: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [assessmentResult, setAssessmentResult] = useState<AssessmentResult | null>(null);

  // Persistent progress tracking (simple simulation)
  const [progress, setProgress] = useState<string[]>(() => {
    const saved = localStorage.getItem('skillPathProgress');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('skillPathProgress', JSON.stringify(progress));
  }, [progress]);

  const handleBack = () => {
    navigate(-1);
  };

  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 px-4 py-3 sm:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          <div className="bg-indigo-600 p-2 rounded-lg">
            <BrainCircuit className="text-white w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">SkillPath <span className="text-indigo-600">AI</span></h1>
        </div>

        <div className="flex items-center gap-4">
          {!isHome && (
            <button 
              onClick={handleBack}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors rounded-full hover:bg-slate-100"
            >
              <ArrowLeft size={18} />
              <span>Back</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow container mx-auto px-4 py-8 max-w-5xl">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/select" element={<SubjectSelector />} />
          <Route path="/subject-info/:subject" element={<SubjectInfo />} />
          <Route path="/test/:subject" element={<MockTest onComplete={(res) => {
            setAssessmentResult(res);
            navigate('/results');
          }} />} />
          <Route path="/results" element={<Results result={assessmentResult} />} />
          <Route path="/roadmap" element={<Roadmap 
            result={assessmentResult} 
            progress={progress} 
            onUpdateProgress={(id) => setProgress(prev => prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id])} 
          />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} SkillPath AI. Bridging the gap between learning and industry.</p>
      </footer>
    </div>
  );
};

export default App;
