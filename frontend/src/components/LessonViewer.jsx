import React, { useState } from 'react';
import { BookOpen, Copy, Check, Lightbulb, GitBranch, Key, Sparkles } from 'lucide-react';

export default function LessonViewer({ lesson }) {
  const [copied, setCopied] = useState(false);

  if (!lesson || !lesson.sections) return null;
  const { title, sections } = lesson;

  const handleCopy = () => {
    const fullText = `# ${title}\n\n1. What is it?\n${sections.whatIsIt}\n\n2. Why it matters?\n${sections.whyItMatters}\n\n3. Real-World Example:\n${sections.realWorldExample}\n\n4. How it works:\n${sections.howItWorks}\n\n5. Pipeline:\n${sections.basicPipeline}\n\n6. Summary:\n${sections.shortRecap}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-900/70 backdrop-blur-2xl border border-slate-800 rounded-2xl p-6 sm:p-10 shadow-2xl space-y-8">
      {/* Title & Copy Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-indigo-400 flex items-center gap-1.5 mb-1.5">
            <BookOpen className="w-3.5 h-3.5" /> Structured Educational Output
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">{title}</h2>
        </div>

        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-xs font-semibold text-slate-300 hover:text-white border border-slate-700/60 transition cursor-pointer self-start sm:self-center"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied Lesson' : 'Copy Lesson'}</span>
        </button>
      </div>

      {/* Sections */}
      <div className="space-y-6 text-sm">
        <div className="space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">1. What is it?</h4>
          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/60 text-slate-200 leading-relaxed">
            {sections.whatIsIt}
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">2. Why does it matter?</h4>
          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/60 text-slate-200 leading-relaxed">
            {sections.whyItMatters}
          </div>
        </div>

        {/* Real World Example Accent Box */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
            <Lightbulb className="w-3.5 h-3.5" /> 3. Real-World Relatable Analogy
          </h4>
          <div className="bg-emerald-950/20 border border-emerald-500/30 p-4 rounded-xl text-emerald-200 font-medium leading-relaxed">
            {sections.realWorldExample}
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">4. How it works</h4>
          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/60 text-slate-200 leading-relaxed">
            {sections.howItWorks}
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
            <GitBranch className="w-3.5 h-3.5" /> 5. Basic Step-by-Step Pipeline
          </h4>
          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/60 text-slate-200 leading-relaxed">
            {sections.basicPipeline}
          </div>
        </div>

        {/* Key Terms Grid */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Key className="w-3.5 h-3.5 text-indigo-400" /> 6. Key Terms Simplified
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {sections.keyTerms?.map((item, idx) => (
              <div key={idx} className="bg-slate-950/80 border border-slate-800/80 p-3.5 rounded-xl hover:border-slate-700 transition">
                <span className="text-indigo-400 font-bold block text-xs uppercase mb-1 tracking-wide">{item.term}</span>
                <span className="text-xs text-slate-300 leading-normal">{item.simpleMeaning}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Recap Accent Box */}
        <div className="space-y-2 pt-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> 7. Quick Summary Recap
          </h4>
          <div className="bg-gradient-to-r from-indigo-950/30 to-purple-950/30 border border-indigo-500/30 p-4 rounded-xl text-indigo-200 font-medium leading-relaxed">
            {sections.shortRecap}
          </div>
        </div>
      </div>
    </div>
  );
}