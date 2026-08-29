import React from 'react';
import { Gauge, Clock, Waves, Zap } from 'lucide-react';
import { useVigil } from '../../context/VigilContext';

export default function AcousticMetrics() {
  const { acousticMetrics, webrtc } = useVigil();

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {/* Metric 1: Pitch Jitter */}
      <div className="bg-slate-900/90 rounded-xl p-4 border border-slate-800 space-y-1">
        <div className="flex items-center space-x-1.5 text-slate-400 text-xs font-mono">
          <Waves className="w-3.5 h-3.5 text-cyan-400" />
          <span>PITCH JITTER</span>
        </div>
        <div className="text-xl font-bold font-mono text-white">
          {acousticMetrics.pitchJitter || '0.012'}
        </div>
        <div className="text-[10px] font-mono text-slate-400">
          Threshold: &lt; 0.040
        </div>
      </div>

      {/* Metric 2: Spectral Flatness */}
      <div className="bg-slate-900/90 rounded-xl p-4 border border-slate-800 space-y-1">
        <div className="flex items-center space-x-1.5 text-slate-400 text-xs font-mono">
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          <span>SPECTRAL FLATNESS</span>
        </div>
        <div className="text-xl font-bold font-mono text-white">
          {acousticMetrics.spectralFlatness || '0.175'}
        </div>
        <div className="text-[10px] font-mono text-slate-400">
          Normalized Wiener Entropy
        </div>
      </div>

      {/* Metric 3: Real-time Latency */}
      <div className="bg-slate-900/90 rounded-xl p-4 border border-slate-800 space-y-1">
        <div className="flex items-center space-x-1.5 text-slate-400 text-xs font-mono">
          <Clock className="w-3.5 h-3.5 text-emerald-400" />
          <span>INFERENCE LATENCY</span>
        </div>
        <div className="text-xl font-bold font-mono text-emerald-400">
          {webrtc.callState === 'ACTIVE' ? `${acousticMetrics.latencyMs || 48} ms` : '--'}
        </div>
        <div className="text-[10px] font-mono text-slate-400">
          Real-Time Streaming Edge
        </div>
      </div>

      {/* Metric 4: Audio Energy */}
      <div className="bg-slate-900/90 rounded-xl p-4 border border-slate-800 space-y-1">
        <div className="flex items-center space-x-1.5 text-slate-400 text-xs font-mono">
          <Gauge className="w-3.5 h-3.5 text-indigo-400" />
          <span>AUDIO RMS ENERGY</span>
        </div>
        <div className="text-xl font-bold font-mono text-white">
          {acousticMetrics.audioEnergy || '0.64'}
        </div>
        <div className="text-[10px] font-mono text-slate-400">
          Dynamic Gain Normalizer
        </div>
      </div>
    </div>
  );
}
