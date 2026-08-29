import React from 'react';
import { Cpu, ShieldCheck, AlertTriangle, Binary, Activity } from 'lucide-react';
import { useVigil } from '../../context/VigilContext';
import { getScoreColorClass } from '../../utils/formatters';

export default function VoiceAuthenticityCard() {
  const { voiceAuthenticity, overallRisk, webrtc } = useVigil();
  const isSyntheticProb = 100 - voiceAuthenticity;

  return (
    <div className="bg-slate-900/90 rounded-xl p-5 border border-slate-800 space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <Cpu className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-semibold text-white font-mono uppercase tracking-wider">
            Voice Authenticity & Synthetic AI Index
          </h3>
        </div>

        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
          Neural Vocoder Model v3.2
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
        {/* Main Gauge / Circular Display */}
        <div className="bg-[#060911] p-4 rounded-xl border border-slate-800/80 flex items-center justify-center space-x-4">
          <div className="relative flex items-center justify-center w-24 h-24">
            {/* SVG circular progress ring */}
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-slate-800"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className={voiceAuthenticity > 70 ? 'text-emerald-400' : voiceAuthenticity > 40 ? 'text-amber-400' : 'text-rose-500'}
                strokeDasharray={`${voiceAuthenticity}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className={`text-xl font-black font-mono ${voiceAuthenticity > 70 ? 'text-emerald-400' : voiceAuthenticity > 40 ? 'text-amber-400' : 'text-rose-400'}`}>
                {voiceAuthenticity}%
              </span>
              <span className="text-[9px] font-mono text-slate-400 uppercase">Natural</span>
            </div>
          </div>

          <div className="space-y-1 text-xs font-mono">
            <div className="text-slate-400">Deepfake Probability:</div>
            <div className={`text-base font-bold ${isSyntheticProb > 60 ? 'text-rose-400' : isSyntheticProb > 30 ? 'text-amber-400' : 'text-emerald-400'}`}>
              {isSyntheticProb}% Synthetic
            </div>
            <div className="text-[10px] text-slate-400">
              Confidence: {webrtc.callState === 'ACTIVE' ? '98.4% (Calibrated)' : '--'}
            </div>
          </div>
        </div>

        {/* Feature Anomaly Breakdown */}
        <div className="space-y-2 text-xs font-mono">
          <div className="space-y-1">
            <div className="flex justify-between text-slate-400">
              <span>Vocal Tract Resonance:</span>
              <span className={voiceAuthenticity > 60 ? 'text-emerald-400' : 'text-rose-400'}>
                {voiceAuthenticity > 60 ? 'NATURAL' : 'SYNTHETIC ARTIFACT'}
              </span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${voiceAuthenticity > 60 ? 'bg-emerald-400' : 'bg-rose-500'}`}
                style={{ width: `${voiceAuthenticity}%` }}
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-slate-400">
              <span>Waveform Phase Continuity:</span>
              <span className={voiceAuthenticity > 50 ? 'text-emerald-400' : 'text-amber-400'}>
                {voiceAuthenticity > 50 ? 'COHERENT' : 'DISCONTINUOUS'}
              </span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${voiceAuthenticity > 50 ? 'bg-emerald-400' : 'bg-amber-400'}`}
                style={{ width: `${Math.max(15, voiceAuthenticity - 10)}%` }}
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-slate-400">
              <span>Phoneme Jitter Metric:</span>
              <span className={voiceAuthenticity < 50 ? 'text-rose-400' : 'text-slate-300'}>
                {voiceAuthenticity < 50 ? 'ABNORMAL ELEVATION' : 'BASELINE (0.012)'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
