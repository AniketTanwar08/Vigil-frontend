import React from 'react';
import { Fingerprint, UserCheck, AlertOctagon, GitCompare, ShieldCheck } from 'lucide-react';
import { useVigil } from '../../context/VigilContext';

export default function SpeakerConsistencyCard() {
  const { speakerConsistency, activeCaller, overallRisk } = useVigil();
  const isMismatch = speakerConsistency < 50;

  return (
    <div className="bg-slate-900/90 rounded-xl p-5 border border-slate-800 space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <Fingerprint className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-semibold text-white font-mono uppercase tracking-wider">
            Biometric Speaker Consistency Check
          </h3>
        </div>

        <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
          activeCaller.enrolledVoiceprint ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30' : 'bg-slate-800 text-slate-400'
        }`}>
          {activeCaller.enrolledVoiceprint ? `Enrolled: ${activeCaller.enrolledVoiceId}` : 'Unregistered Caller'}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Match Metric Display */}
        <div className="bg-[#060911] p-4 rounded-xl border border-slate-800/80 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400">Target Voice Match:</span>
            <span className={`text-base font-bold font-mono ${speakerConsistency > 70 ? 'text-emerald-400' : speakerConsistency > 40 ? 'text-amber-400' : 'text-rose-400'}`}>
              {speakerConsistency}% Match
            </span>
          </div>

          {/* Progress bar */}
          <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                speakerConsistency > 70 ? 'bg-emerald-400' : speakerConsistency > 40 ? 'bg-amber-400' : 'bg-rose-500'
              }`}
              style={{ width: `${speakerConsistency}%` }}
            />
          </div>

          <div className="text-[11px] font-mono text-slate-400 pt-1">
            Claimed Identity: <strong className="text-slate-200">{activeCaller.name}</strong>
          </div>
        </div>

        {/* Biometric Delta Diagnostics */}
        <div className="bg-[#060911] p-4 rounded-xl border border-slate-800/80 space-y-2 text-xs font-mono">
          <div className="flex items-center justify-between text-slate-400">
            <span>Biometric Delta (Δ):</span>
            <span className={isMismatch ? 'text-rose-400 font-bold' : 'text-emerald-400 font-bold'}>
              {isMismatch ? '+43.8% (CRITICAL MISMATCH)' : '2.1% (TOLERABLE)'}
            </span>
          </div>

          <div className="flex items-center justify-between text-slate-400">
            <span>Formant Frequency Match:</span>
            <span className={isMismatch ? 'text-rose-400' : 'text-slate-300'}>
              {isMismatch ? 'DEVIANT' : 'CONVERGENT'}
            </span>
          </div>

          <div className="flex items-center justify-between text-slate-400">
            <span>Enrolled Voice Model:</span>
            <span className="text-cyan-400 font-semibold">{activeCaller.enrolledVoiceId}</span>
          </div>
        </div>
      </div>

      {isMismatch && (
        <div className="bg-rose-500/10 border border-rose-500/30 rounded-lg p-3 flex items-start space-x-2 text-rose-300 text-xs font-mono">
          <AlertOctagon className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
          <div>
            <strong>BIOMETRIC SPOOF ALERT:</strong> The live speaker's acoustic vocal profile does not match the enrolled biometric voice model of {activeCaller.name}.
          </div>
        </div>
      )}
    </div>
  );
}
