import React from 'react';
import { 
  ShieldCheck, 
  ShieldAlert, 
  ShieldX, 
  Lock, 
  CheckCircle, 
  AlertTriangle,
  ArrowRight
} from 'lucide-react';
import { useVigil } from '../../context/VigilContext';
import { ACTION_DECISIONS, RISK_LEVELS } from '../../utils/constants';

export default function ActionDecisionBanner() {
  const { actionState, overallRisk, riskScore, setIsVerificationModalOpen } = useVigil();

  const isBlock = actionState === ACTION_DECISIONS.BLOCK;
  const isVerify = actionState === ACTION_DECISIONS.VERIFY;
  const isAllow = actionState === ACTION_DECISIONS.ALLOW;

  return (
    <div
      className={`rounded-2xl p-6 border transition-all duration-500 shadow-2xl relative overflow-hidden ${
        isBlock
          ? 'bg-gradient-to-r from-rose-950/80 via-slate-900 to-rose-950/60 border-rose-500/50 shadow-rose-950/40 glow-rose'
          : isVerify
          ? 'bg-gradient-to-r from-amber-950/80 via-slate-900 to-amber-950/60 border-amber-500/50 shadow-amber-950/40 glow-amber'
          : 'bg-gradient-to-r from-emerald-950/80 via-slate-900 to-emerald-950/60 border-emerald-500/50 shadow-emerald-950/40 glow-emerald'
      }`}
    >
      {/* Background cyber accent badge */}
      <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
        {isBlock ? (
          <ShieldX className="w-48 h-48 text-rose-400" />
        ) : isVerify ? (
          <ShieldAlert className="w-48 h-48 text-amber-400" />
        ) : (
          <ShieldCheck className="w-48 h-48 text-emerald-400" />
        )}
      </div>

      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        
        {/* Action Title & Icon */}
        <div className="flex items-center space-x-5">
          <div
            className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 shadow-lg border ${
              isBlock
                ? 'bg-rose-600 text-white border-rose-400 animate-pulse'
                : isVerify
                ? 'bg-amber-500 text-slate-950 border-amber-300'
                : 'bg-emerald-500 text-slate-950 border-emerald-300'
            }`}
          >
            {isBlock ? (
              <Lock className="w-8 h-8" />
            ) : isVerify ? (
              <AlertTriangle className="w-8 h-8" />
            ) : (
              <CheckCircle className="w-8 h-8" />
            )}
          </div>

          <div className="space-y-1">
            <div className="flex items-center space-x-3">
              <span className="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase">
                VIGIL ENFORCEMENT ENGINE
              </span>
              <span
                className={`text-xs font-mono font-bold px-2 py-0.5 rounded uppercase ${
                  isBlock
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                    : isVerify
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                }`}
              >
                RISK LEVEL: {overallRisk} ({riskScore}/100)
              </span>
            </div>

            <div className="flex items-baseline space-x-3">
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white uppercase font-mono">
                {isBlock ? '🚨 SENSITIVE ACTION BLOCKED' : isVerify ? '⚠️ STEP-UP VERIFICATION REQUIRED' : '✅ LOW RISK — ACTION ALLOWED'}
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              {isBlock
                ? 'Critical synthetic voice signature & identity spoof detected. Wire transfer / financial execution blocked at telephony edge.'
                : isVerify
                ? 'Medium acoustic anomaly or elevated transaction value. Triggering out-of-band secondary identity verification challenge.'
                : 'Natural voice biometric verified. No synthetic artifacts detected. Standard telephony policy applied.'}
            </p>
          </div>
        </div>

        {/* Action Button */}
        <div className="shrink-0 flex items-center space-x-3 w-full md:w-auto">
          {isVerify && (
            <button
              onClick={() => setIsVerificationModalOpen(true)}
              className="w-full md:w-auto flex items-center justify-center space-x-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-lg shadow-amber-950/60 transition-all hover:scale-[1.02]"
            >
              <span>EXECUTE 2FA CHALLENGE</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          {isBlock && (
            <button
              onClick={() => setIsVerificationModalOpen(true)}
              className="w-full md:w-auto flex items-center justify-center space-x-2 px-5 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm shadow-lg shadow-rose-950/60 transition-all hover:scale-[1.02]"
            >
              <Lock className="w-4 h-4" />
              <span>OVERRIDE WITH HARDWARE KEY</span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
