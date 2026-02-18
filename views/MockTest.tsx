
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Question, Subject, AssessmentResult } from '../types';
import { generateMockTest, analyzeSkillGap } from '../services/geminiService';
import { Loader2, ChevronRight, CheckCircle, AlertCircle } from 'lucide-react';

interface MockTestProps {
  onComplete: (result: AssessmentResult) => void;
}

const MockTest: React.FC<MockTestProps> = ({ onComplete }) => {
  const { subject } = useParams<{ subject: string }>();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        if (subject) {
          const qs = await generateMockTest(subject as Subject);
          if (!qs || qs.length === 0) {
            setError("Could not generate questions. Please try again.");
          } else {
            setQuestions(qs);
          }
        }
      } catch (err) {
        setError("An unexpected error occurred.");
      } finally {
        setLoading(false);
      }
    };
    fetchQuestions();
  }, [subject]);

  const handleSelect = (idx: number) => {
    if (questions[currentIndex]) {
      setAnswers(prev => ({ ...prev, [questions[currentIndex].id]: idx }));
    }
  };

  const handleNext = async () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setAnalyzing(true);
      try {
        const answerData = questions.map(q => ({
          category: q.category,
          isCorrect: answers[q.id] === q.correctAnswer
        }));
        const result = await analyzeSkillGap(subject as Subject, answerData);
        onComplete(result);
      } catch (err) {
        setError("Failed to analyze results.");
        setAnalyzing(false);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
        <Loader2 className="w-10 h-10 animate-spin text-indigo-600" />
        <p className="text-slate-600 font-medium">Generating your custom {subject} assessment...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4 text-center">
        <AlertCircle className="w-12 h-12 text-red-500" />
        <div className="space-y-2">
          <p className="text-slate-900 font-bold text-xl">Oops! Something went wrong</p>
          <p className="text-slate-600 max-w-md">{error}</p>
        </div>
        <button 
          onClick={() => navigate('/select')}
          className="px-6 py-2 bg-indigo-600 text-white rounded-xl font-medium"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (analyzing) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
        <Loader2 className="w-10 h-10 animate-spin text-indigo-600" />
        <div className="text-center space-y-2">
          <p className="text-slate-900 font-bold text-xl">Analyzing your performance...</p>
          <p className="text-slate-600">Gemini is identifying your skill gaps and crafting a roadmap.</p>
        </div>
      </div>
    );
  }

  if (questions.length === 0) return null;

  const q = questions[currentIndex];
  const progressPercent = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-300">
      <div className="bg-slate-50 border-b border-slate-200 px-8 py-4 flex items-center justify-between">
        <span className="text-sm font-semibold text-indigo-600 uppercase tracking-wider">{subject} Assessment</span>
        <span className="text-sm text-slate-500">Question {currentIndex + 1} of {questions.length}</span>
      </div>

      <div className="w-full h-1.5 bg-slate-100">
        <div 
          className="h-full bg-indigo-600 transition-all duration-500 ease-out" 
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="p-8 md:p-12 space-y-8">
        <div className="space-y-4">
          <div className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-full uppercase tracking-tighter">
            {q?.category || 'General'}
          </div>
          <h3 className="text-2xl font-bold text-slate-900 leading-tight">
            {q?.text}
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {q?.options?.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              className={`flex items-center justify-between p-5 rounded-2xl border-2 text-left transition-all ${
                answers[q.id] === idx 
                  ? 'border-indigo-600 bg-indigo-50/50 shadow-inner' 
                  : 'border-slate-100 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <span className="font-medium text-slate-700">{opt}</span>
              {answers[q.id] === idx && <CheckCircle className="text-indigo-600" size={20} />}
            </button>
          ))}
        </div>

        <div className="flex justify-end pt-4">
          <button
            onClick={handleNext}
            disabled={answers[q.id] === undefined}
            className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-indigo-700 transition-colors flex items-center gap-2 shadow-lg shadow-indigo-100"
          >
            {currentIndex === questions.length - 1 ? 'Finish Assessment' : 'Next Question'}
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MockTest;
