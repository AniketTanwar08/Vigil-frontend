import React from 'react';
import { ShieldAlert, X, Lock } from 'lucide-react';
import { useVigil } from '../../context/VigilContext';
import ChallengeStep from './ChallengeStep';

export default function VerificationModal() {
  const { 
    isVerificationModalOpen, 
    setIsVerificationModalOpen, 
    verificationMessage,
    completeVerification,
    activeCaller,
    overallRisk
  } = useVigil();

  if (!isVerificationModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl relative">
        
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-mono uppercase">
                Step-Up Identity Verification Required
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                Caller: {activeCaller.name} ({activeCaller.claimedRole})
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsVerificationModalOpen(false)}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic Security Notice */}
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3.5 text-xs text-amber-200 font-mono leading-relaxed">
          {verificationMessage || 'A secondary out-of-band identity challenge is mandated before authorizing sensitive transaction execution.'}
        </div>

        {/* Challenge Interactive Workflow */}
        <ChallengeStep
          activeCaller={activeCaller}
          onComplete={(passed) => completeVerification(passed)}
        />

        {/* Footer info */}
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-2 border-t border-slate-800">
          <span className="flex items-center space-x-1">
            <Lock className="w-3 h-3 text-slate-400" />
            <span>Zero-Trust Telephony Gateway</span>
          </span>

          <button
            onClick={() => setIsVerificationModalOpen(false)}
            className="text-slate-400 hover:text-slate-200"
          >
            Dismiss Console
          </button>
        </div>

      </div>
    </div>
  );
}
