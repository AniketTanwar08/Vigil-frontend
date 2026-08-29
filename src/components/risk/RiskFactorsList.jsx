import React from 'react';
import { AlertCircle, CheckCircle2, ShieldAlert, AlertTriangle } from 'lucide-react';
import { useVigil } from '../../context/VigilContext';
import { RISK_LEVELS } from '../../utils/constants';

export default function RiskFactorsList() {
  const { riskReasons, overallRisk } = useVigil();

  return (
    <div className="bg-slate-900/90 rounded-xl p-5 border border-slate-800 space-y-3">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <ShieldAlert className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-semibold text-white font-mono uppercase tracking-wider">
            Risk Factors & Detection Reasons
          </h3>
        </div>

        <span className="text-[10px] font-mono text-slate-400">
          Rule & ML Triggers: {riskReasons.length}
        </span>
      </div>

      <div className="space-y-2">
        {riskReasons.length === 0 ? (
          <div className="text-slate-400 text-xs font-mono py-2">
            No anomalous risk factors triggered.
          </div>
        ) : (
          riskReasons.map((reason, idx) => {
            const isHigh = overallRisk === RISK_LEVELS.HIGH;
            const isMed = overallRisk === RISK_LEVELS.MEDIUM;
            return (
              <div
                key={idx}
                className={`flex items-start space-x-2.5 p-3 rounded-lg border text-xs font-mono transition-all ${
                  isHigh
                    ? 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                    : isMed
                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                    : 'bg-slate-800/60 border-slate-700/80 text-slate-300'
                }`}
              >
                {isHigh ? (
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                ) : isMed ? (
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                )}
                <span className="leading-relaxed">{reason}</span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
