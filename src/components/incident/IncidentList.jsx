import React from 'react';
import { ShieldAlert, FileText, ChevronRight, Download } from 'lucide-react';
import { useVigil } from '../../context/VigilContext';
import { formatTimestamp, getRiskBadgeClasses } from '../../utils/formatters';

export default function IncidentList({ onSelectIncident }) {
  const { incidents } = useVigil();

  return (
    <div className="bg-slate-900/90 rounded-xl p-5 border border-slate-800 space-y-4 font-mono">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <FileText className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
            Incident Archive & Intercept Audit Log
          </h3>
        </div>

        <span className="text-xs text-slate-400">
          Total Logged: {incidents.length}
        </span>
      </div>

      <div className="space-y-2">
        {incidents.map((inc) => (
          <div
            key={inc.id}
            onClick={() => onSelectIncident(inc)}
            className="p-3.5 rounded-xl bg-[#060911] border border-slate-800 hover:border-cyan-500/50 cursor-pointer transition-all flex items-center justify-between group"
          >
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {inc.id}
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${getRiskBadgeClasses(inc.riskLevel)}`}>
                  {inc.riskLevel} ({inc.riskScore}/100)
                </span>
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                  inc.action === 'BLOCK' ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/20 text-emerald-300'
                }`}>
                  {inc.action}
                </span>
              </div>

              <div className="flex items-center space-x-3 text-xs text-slate-400">
                <span>Caller: <strong className="text-slate-300">{inc.callerName}</strong></span>
                <span>•</span>
                <span>Time: {formatTimestamp(inc.timestamp)}</span>
              </div>
            </div>

            <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
          </div>
        ))}
      </div>
    </div>
  );
}
