import React, { useRef, useEffect } from 'react';
import { Volume2, VolumeX, Mic, Activity } from 'lucide-react';
import { useAudioAnalyzer } from '../../hooks/useAudioAnalyzer';

export default function AudioVisualizer({ mediaStream, isMuted, isCallActive }) {
  const { audioLevel, frequencyData } = useAudioAnalyzer(mediaStream, isMuted);
  const canvasRef = useRef(null);

  // Render dynamic frequency bar graph
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    if (!isCallActive || isMuted) {
      // Draw idle flatline
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 2;
      ctx.stroke();
      return;
    }

    const numBars = 32;
    const barWidth = (width / numBars) - 2;

    for (let i = 0; i < numBars; i++) {
      const val = frequencyData[i] || 0;
      const barHeight = Math.max(3, (val / 255) * height * 0.9);
      const x = i * (barWidth + 2);
      const y = (height - barHeight) / 2;

      // Color gradient from cyan to electric emerald
      const gradient = ctx.createLinearGradient(0, y, 0, y + barHeight);
      gradient.addColorStop(0, '#06b6d4');
      gradient.addColorStop(0.5, '#3b82f6');
      gradient.addColorStop(1, '#10b981');

      ctx.fillStyle = gradient;
      ctx.fillRect(x, y, barWidth, barHeight);
    }
  }, [frequencyData, isCallActive, isMuted]);

  return (
    <div className="bg-slate-900/90 rounded-xl p-4 border border-slate-800 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Activity className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-semibold text-slate-300 font-mono uppercase tracking-wider">
            Real-Time Audio Waveform & Spectrum
          </span>
        </div>

        <div className="flex items-center space-x-2">
          {isMuted ? (
            <span className="flex items-center space-x-1 text-xs text-rose-400 font-mono bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
              <VolumeX className="w-3.5 h-3.5" />
              <span>MUTED</span>
            </span>
          ) : isCallActive ? (
            <span className="flex items-center space-x-1 text-xs text-emerald-400 font-mono bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              <Volume2 className="w-3.5 h-3.5 animate-pulse" />
              <span>MIC ACTIVE ({audioLevel}%)</span>
            </span>
          ) : (
            <span className="text-xs text-slate-400 font-mono">STANDBY</span>
          )}
        </div>
      </div>

      {/* Canvas Spectrum Display */}
      <div className="relative w-full h-24 bg-[#060911] rounded-lg border border-slate-800/80 overflow-hidden flex items-center justify-center">
        <canvas
          ref={canvasRef}
          width={400}
          height={96}
          className="w-full h-full object-cover"
        />

        {/* Center Grid overlay lines */}
        <div className="absolute inset-0 pointer-events-none border-t border-b border-cyan-500/5" />

        {!isCallActive && (
          <div className="absolute inset-0 flex items-center justify-center text-slate-400 text-xs font-mono">
            <span>[Audio Stream Inactive - Click Start Call to Begin]</span>
          </div>
        )}
      </div>

      {/* Audio Capture Telemetry */}
      <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-mono text-slate-400 pt-1">
        <div className="bg-slate-800/40 p-1.5 rounded border border-slate-800">
          <span className="text-slate-400 block text-[10px]">SAMPLE RATE</span>
          <span className="text-slate-200 font-semibold">{isCallActive ? '48.0 kHz' : '--'}</span>
        </div>
        <div className="bg-slate-800/40 p-1.5 rounded border border-slate-800">
          <span className="text-slate-400 block text-[10px]">CHANNELS</span>
          <span className="text-slate-200 font-semibold">{isCallActive ? '1 (Mono PCM)' : '--'}</span>
        </div>
        <div className="bg-slate-800/40 p-1.5 rounded border border-slate-800">
          <span className="text-slate-400 block text-[10px]">ENERGY LEVEL</span>
          <span className="text-cyan-400 font-semibold">{isCallActive ? `${audioLevel}%` : '0%'}</span>
        </div>
      </div>
    </div>
  );
}
