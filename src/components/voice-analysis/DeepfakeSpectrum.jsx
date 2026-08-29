import React from 'react';
import { Activity, Zap, Radio, BarChart3 } from 'lucide-react';
import { useVigil } from '../../context/VigilContext';

export default function DeepfakeSpectrum() {
  const { voiceAuthenticity, overallRisk } = useVigil();
  const isHighRisk = overallRisk === 'HIGH';

  // Sample frequency bands (200Hz - 8kHz)
  const frequencyBands = [
    { label: '250Hz', natural: 85, synthetic: isHighRisk ? 92 : 80 },
    { label: '500Hz', natural: 78, synthetic: isHighRisk ? 85 : 75 },
    { label: '1kHz', natural: 90, synthetic: isHighRisk ? 72 : 88 },
    { label: '2.4kHz', natural: 92, synthetic: isHighRisk ? 24 : 90, anomaly: isHighRisk },
    { label: '3.2kHz', natural: 88, synthetic: isHighRisk ? 18 : 86, anomaly: isHighRisk },
    { label: '4.1kHz', natural: 84, synthetic: isHighRisk ? 22 : 82, anomaly: isHighRisk },
    { label: '6kHz', natural: 70, synthetic: isHighRisk ? 65 : 68 },
    { label: '8kHz', natural: 60, synthetic: isHighRisk ? 58 : 59 },
  ];

  return (
    <div className="bg-slate-900/90 rounded-xl p-5 border border-slate-800 space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <BarChart3 className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-semibold text-white font-mono uppercase tracking-wider">
            Acoustic Spectrum & Vocoder Anomaly Heatmap
          </h3>
        </div>

        {isHighRisk && (
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 border border-rose-500/40 animate-pulse">
            HIGH-FREQUENCY ARTIFACTS DETECTED
          </span>
        )}
      </div>

      {/* Spectral Band Chart */}
      <div className="space-y-3">
        <div className="grid grid-cols-8 gap-2 h-32 items-end bg-[#060911] p-3 rounded-xl border border-slate-800/80">
          {frequencyBands.map((band, idx) => (
            <div key={idx} className="flex flex-col items-center h-full justify-end space-y-1">
              <div className="w-full flex justify-center items-end h-20">
                <div
                  className={`w-full max-w-[20px] rounded-t transition-all duration-500 ${
                    band.anomaly
                      ? 'bg-rose-500 shadow-[0_0_12px_#f43f5e] animate-pulse'
                      : 'bg-cyan-500/80'
                  }`}
                  style={{ height: `${band.synthetic}%` }}
                />
              </div>
              <span className={`text-[10px] font-mono ${band.anomaly ? 'text-rose-400 font-bold' : 'text-slate-400'}`}>
                {band.label}
              </span>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-between text-xs font-mono text-slate-400 px-1">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-cyan-500" />
              <span>Harmonic Spectrum</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-rose-500" />
              <span>Synthetic Phase Glitch</span>
            </span>
          </div>

          <span className="text-slate-400 text-[11px]">
            FFT Resolution: 1024 Bins
          </span>
        </div>
      </div>
    </div>
  );
}
