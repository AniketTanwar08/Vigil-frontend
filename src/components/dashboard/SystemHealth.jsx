import React from 'react';
import { Server, Wifi, Cpu, Shield, Globe } from 'lucide-react';
import { useVigil } from '../../context/VigilContext';

export default function SystemHealth() {
  const { websocket, webrtc, isDevMockActive } = useVigil();

  const services = [
    {
      name: 'WebRTC Media Gateway',
      status: webrtc.connectionState === 'connected' ? 'ACTIVE PEER' : 'STANDBY',
      ok: webrtc.connectionState !== 'failed',
      detail: `ICE: ${webrtc.iceState}`
    },
    {
      name: 'FastAPI WebSocket Engine',
      status: websocket.isConnected ? 'STREAMING' : (isDevMockActive ? 'DEV ADAPTER' : 'DISCONNECTED'),
      ok: websocket.isConnected || isDevMockActive,
      detail: websocket.isConnected ? 'ws://localhost:8000' : 'Mock Adapter Emulating'
    },
    {
      name: 'Voiceprint Biometrics DB',
      status: 'SYNCHRONIZED',
      ok: true,
      detail: 'Vector Store (Cosine Similarity)'
    },
    {
      name: 'Neural Vocoder Analyzer',
      status: 'OPERATIONAL',
      ok: true,
      detail: 'Model v3.2 (Mel-Spectrogram)'
    }
  ];

  return (
    <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 space-y-4 font-mono">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <Server className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
            System Subsystems & Integration Health
          </h3>
        </div>

        <span className="text-[10px] text-slate-400">
          SOC Architecture
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {services.map((svc, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-xl bg-[#060911] border border-slate-800/80 space-y-1"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-200">{svc.name}</span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded flex items-center space-x-1 ${
                svc.ok ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${svc.ok ? 'bg-emerald-400 animate-pulse' : 'bg-rose-400'} mr-1`} />
                {svc.status}
              </span>
            </div>

            <p className="text-[11px] text-slate-400">
              {svc.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
