import React from 'react';
import { Check, X } from 'lucide-react';

export default function RubricBadge({ criterion, status, reason }) {
  const isPass = status === 'PASS';

  return (
    <div className={`p-4 rounded-xl border transition-all ${
      isPass 
        ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-200' 
        : 'bg-rose-950/20 border-rose-500/30 text-rose-200'
    }`}>
      <div className="flex items-center justify-between font-semibold mb-1.5 text-xs sm:text-sm">
        <span className="font-bold text-slate-100">{criterion}</span>
        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-xs rounded-full uppercase tracking-wider font-bold ${
          isPass ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
        }`}>
          {isPass ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
          {status}
        </span>
      </div>
      <p className="text-xs opacity-80 leading-relaxed font-normal text-slate-300">{reason}</p>
    </div>
  );
}