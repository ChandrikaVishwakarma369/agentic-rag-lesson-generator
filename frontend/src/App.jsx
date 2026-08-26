import React, { useState } from 'react';
import { generateLessonApi } from './services/api';
import Header from './components/Header';
import WorkflowTracker from './components/WorkflowTracker';
import RubricBadge from './components/RubricBadge';
import RejectionLogViewer from './components/RejectionLogViewer';
import LessonViewer from './components/LessonViewer';
import { Sparkles, Zap, ShieldCheck, Layers, BookOpen, AlertCircle } from 'lucide-react';

export default function App() {
  const [topic, setTopic] = useState('Introduction to RAG');
  const [demoInjectFailure, setDemoInjectFailure] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const [activeTab, setActiveTab] = useState('lesson'); // 'lesson' | 'evaluation'

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await generateLessonApi(topic, demoInjectFailure);
      if (res.success) {
        setResult(res.data);
      } else {
        setError(res.message || 'Workflow execution failed');
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Server connection failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      {/* Header */}
      <Header />

      {/* Input Control Card */}
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500/30 to-purple-500/30 rounded-3xl blur-xl opacity-60 group-hover:opacity-90 transition duration-700" />
        
        <div className="relative bg-slate-900/80 backdrop-blur-2xl border border-slate-800/80 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
          <form onSubmit={handleGenerate} className="space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                Target Topic / Lesson Title
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g. Introduction to RAG, How DNS Works, Quantum Computing basics..."
                  className="w-full bg-slate-950/90 border border-slate-800 rounded-xl px-4 py-3.5 pl-4 text-slate-100 text-sm placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all shadow-inner"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-slate-800/60">
              <label className="flex items-center gap-3 cursor-pointer select-none group/toggle">
                <input
                  type="checkbox"
                  checked={demoInjectFailure}
                  onChange={(e) => setDemoInjectFailure(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-700 bg-slate-950 text-indigo-600 focus:ring-indigo-500/40 focus:ring-offset-0 transition cursor-pointer"
                />
                <span className="text-xs text-amber-300/90 font-medium group-hover/toggle:text-amber-200 transition flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400/20" />
                  Demo Mode: Inject deliberate failure on Attempt 1 (Test Evaluator)
                </span>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 disabled:opacity-60 text-white text-sm font-semibold rounded-xl shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 active:scale-[0.98] transition-all cursor-pointer"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                    <span>Agent Loop Active...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Start Agentic Generation</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {error && (
            <div className="p-4 bg-rose-950/30 border border-rose-500/30 rounded-xl text-rose-300 text-xs flex items-center gap-3 animate-fadeIn">
              <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}
        </div>
      </div>

      {/* Progress & Live Tracker */}
      <WorkflowTracker loading={loading} result={result} />

      {/* Output Tabs & Content */}
      {result && (
        <div className="space-y-6 animate-fadeIn">
          {/* Rejection Log (If any rejections occurred) */}
          <RejectionLogViewer logs={result.rejectionLog} />

          {/* Navigation Bar / Tabs */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2 bg-slate-900/60 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setActiveTab('lesson')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                  activeTab === 'lesson'
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                Lesson Preview
              </button>
              <button
                onClick={() => setActiveTab('evaluation')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                  activeTab === 'evaluation'
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Evaluator Rubric ({result.evaluation?.checks?.length || 7} Checks)
              </button>
            </div>

            <span className="text-xs text-slate-500 hidden sm:inline-block font-medium">
              Attempt {result.totalAttempts} • Self-Corrected
            </span>
          </div>

          {/* Tab View 1: Formatted Lesson */}
          {activeTab === 'lesson' && <LessonViewer lesson={result.lesson} />}

          {/* Tab View 2: Evaluator Matrix */}
          {activeTab === 'evaluation' && result.evaluation && (
            <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-emerald-400" /> 7-Point Evaluator Rubric Matrix
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Strict pedagogical validation for non-technical 12th-grade comprehension.
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  {result.evaluation.status}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {result.evaluation.checks?.map((check, idx) => (
                  <RubricBadge
                    key={idx}
                    criterion={check.criterion}
                    status={check.status}
                    reason={check.reason}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}