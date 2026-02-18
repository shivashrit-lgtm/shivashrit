
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Rocket, Target, Map, CheckCircle2 } from 'lucide-react';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      <section className="text-center space-y-6 max-w-3xl mx-auto py-10">
        <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight">
          Master Your Career Path with <span className="text-indigo-600">AI-Driven Insights</span>
        </h1>
        <p className="text-xl text-slate-600 leading-relaxed">
          Analyze your skills, identify gaps, and get a personalized roadmap for CSE and Machine Learning success.
        </p>
        <div className="pt-6">
          <button 
            onClick={() => navigate('/select')}
            className="px-8 py-4 bg-indigo-600 text-white font-semibold rounded-2xl hover:bg-indigo-700 transition-all transform hover:scale-105 shadow-xl shadow-indigo-200 flex items-center gap-2 mx-auto"
          >
            Start Skill Analysis <Rocket size={20} />
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            icon: <Target className="text-blue-600" />,
            title: "Smart Gap Analysis",
            description: "Take targeted mock tests evaluated by Gemini AI to pinpoint exactly where you stand."
          },
          {
            icon: <Map className="text-indigo-600" />,
            title: "Dynamic Roadmap",
            description: "Receive a step-by-step career plan tailored to your specific technical deficiencies."
          },
          {
            icon: <CheckCircle2 className="text-emerald-600" />,
            title: "Progress Tracking",
            description: "Monitor your growth as you complete each milestone in your personalized journey."
          }
        ].map((feature, idx) => (
          <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow space-y-4">
            <div className="bg-slate-50 w-12 h-12 rounded-xl flex items-center justify-center">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900">{feature.title}</h3>
            <p className="text-slate-600 leading-relaxed">{feature.description}</p>
          </div>
        ))}
      </section>

      <section className="bg-indigo-900 rounded-3xl p-10 text-white flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1 space-y-4">
          <h2 className="text-3xl font-bold">Ready to level up?</h2>
          <p className="text-indigo-100 text-lg opacity-90">
            Our AI models are trained to understand the current industry standards for CSE and ML roles. Get the same guidance as top tech mentors.
          </p>
        </div>
        <div className="flex gap-4">
          <img src="https://picsum.photos/400/300?grayscale" alt="Team working" className="rounded-2xl shadow-2xl w-full max-w-sm" />
        </div>
      </section>
    </div>
  );
};

export default Home;
