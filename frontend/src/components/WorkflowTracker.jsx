import React from 'react';
import { CheckCircle2, Clock, AlertTriangle } from 'lucide-react';

export default function WorkflowTracker({ loading, result }) {
  if (!loading && !result) return null;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-indigo-400" /> Workflow State Tracker
        </h3>
        {result && (
          <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
            result.passed ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
          }`}>
            {result.status}
          </span>
        )}
      </div>

      {loading ? (
        <div className="flex items-center gap-3 text-sm text-indigo-300 animate-pulse py-2">
          <div className="w-4 h-4 rounded-full border-2 border-indigo-400 border-t-transparent animate-spin" />
          <span>Generator and Evaluator Loop is active (Processing attempts)...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-slate-950/70 border border-slate-800 p-3 rounded-xl">
            <span className="text-xs text-slate-400 block font-medium">Workflow Outcome</span>
            <span className={`text-base font-bold flex items-center gap-1.5 mt-0.5 ${result.passed ? 'text-emerald-400' : 'text-rose-400'}`}>
              <CheckCircle2 className="w-4 h-4" /> {result.passed ? 'PASSED & STORED' : 'FAILED'}
            </span>
          </div>
          <div className="bg-slate-950/70 border border-slate-800 p-3 rounded-xl">
            <span className="text-xs text-slate-400 block font-medium">Total Generation Loops</span>
            <span className="text-base font-bold text-white mt-0.5 block">{result.totalAttempts} Attempt(s)</span>
          </div>
          <div className="bg-slate-950/70 border border-slate-800 p-3 rounded-xl">
            <span className="text-xs text-slate-400 block font-medium">Rejections Overcome</span>
            <span className="text-base font-bold text-amber-400 mt-0.5 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" /> {result.rejectionLog?.length || 0} Resolved
            </span>
          </div>
        </div>
      )}
    </div>
  );
}