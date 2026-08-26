import React from 'react';
import { AlertOctagon, CornerDownRight } from 'lucide-react';

export default function RejectionLogViewer({ logs }) {
  if (!logs || logs.length === 0) return null;

  return (
    <div className="bg-slate-900/90 border border-amber-500/30 rounded-2xl p-6 shadow-xl space-y-4">
      <div className="flex items-center gap-2 text-amber-400">
        <AlertOctagon className="w-5 h-5" />
        <h3 className="text-lg font-bold">Rejection History & Feedback Loop</h3>
      </div>
      
      <div className="space-y-4">
        {logs.map((log, index) => (
          <div key={index} className="bg-slate-950/90 border border-slate-800 rounded-xl p-4 text-sm space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
              <span className="font-bold text-amber-300">Attempt {log.attempt} Rejection</span>
              <span className="bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded text-xs uppercase font-bold border border-rose-500/30">
                {log.status}
              </span>
            </div>

            <div>
              <p className="text-xs text-slate-400 font-semibold mb-1.5">Failing Criteria Identified:</p>
              <div className="space-y-1.5">
                {log.failures?.map((f, i) => (
                  <div key={i} className="text-xs bg-rose-950/20 border border-rose-500/20 p-2.5 rounded-lg text-rose-200">
                    <strong className="text-rose-400">{f.criterion}:</strong> {f.reason}
                  </div>
                ))}
              </div>
            </div>

            {log.changesRequested && log.changesRequested.length > 0 && (
              <div className="bg-amber-950/20 p-3 rounded-lg border border-amber-500/20 text-xs">
                <p className="text-amber-400 font-semibold mb-1 flex items-center gap-1">
                  <CornerDownRight className="w-3.5 h-3.5" /> Prompt Feedback Passed to Next Attempt:
                </p>
                <ul className="list-disc list-inside space-y-1 text-amber-200/90 pl-1">
                  {log.changesRequested.map((req, i) => (
                    <li key={i}>{req}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}