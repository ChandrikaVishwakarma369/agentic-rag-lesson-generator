import React from 'react';
import { Sparkles, Bot, ShieldCheck } from 'lucide-react';

export default function Header() {
  return (
    <header className="text-center space-y-3 pt-6 pb-2">
      <div className="inline-flex items-center gap-2 bg-indigo-950/80 border border-indigo-500/30 px-3.5 py-1.5 rounded-full text-indigo-300 text-xs font-semibold tracking-wide shadow-inner">
        <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
        <span>Agentic Self-Correction Loop</span>
      </div>
      
      <h1 className="text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-indigo-300 tracking-tight">
        RAG Lesson Generator
      </h1>
      
      <p className="text-slate-400 text-sm max-w-xl mx-auto leading-relaxed">
        Autonomous Generator & Evaluator agentic system tailored for 12th-grade learners. Real-time feedback, rubric inspection, and self-correction.
      </p>

      <div className="flex justify-center items-center gap-4 text-xs text-slate-400 pt-1">
        <span className="flex items-center gap-1.5"><Bot className="w-3.5 h-3.5 text-indigo-400" /> Generator Agent</span>
        <span className="text-slate-600">•</span>
        <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> 7-Point Evaluator</span>
      </div>
    </header>
  );
}