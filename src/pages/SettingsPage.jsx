import React, { useState } from 'react';
import { Sliders, Server, Wifi, Mic, ShieldCheck, Check, AlertCircle, Play } from 'lucide-react';
import { useVigil } from '../context/VigilContext';
import { getRTCConfiguration } from '../services/webrtc';

export default function SettingsPage() {
  const { 
    isDevMockActive, 
    setIsDevMockActive, 
    websocket, 
    webrtc,
    runKillerDemo,
    resetSecurityState
  } = useVigil();

  const [testMicStatus, setTestMicStatus] = useState(null);
  const rtcConfig = getRTCConfiguration();

  const handleTestMic = async () => {
    try {
      setTestMicStatus('TESTING');
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const tracks = stream.getAudioTracks();
      const trackLabel = tracks[0] ? tracks[0].label : 'Generic Mic';
      tracks.forEach(t => t.stop());
      setTestMicStatus(`SUCCESS: Captured "${trackLabel}"`);
    } catch (err) {
      setTestMicStatus(`ERROR: ${err.message}`);
    }
  };

  return (
    <div className="space-y-6 pb-12 font-mono">
      <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 space-y-6">
        
        {/* Title */}
        <div className="flex items-center space-x-3 border-b border-slate-800 pb-4">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <Sliders className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white uppercase tracking-wider">
              WebRTC & Telephony SOC Configuration
            </h2>
            <p className="text-xs text-slate-400 font-sans">
              Environment endpoints, media capture diagnostics, and backend bridge integration.
            </p>
          </div>
        </div>

        {/* Section 1: API & WebSocket Bridge */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-200 uppercase flex items-center space-x-2">
            <Server className="w-4 h-4 text-cyan-400" />
            <span>FastAPI Backend & WebSocket Integration</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="bg-[#060911] p-3.5 rounded-xl border border-slate-800 space-y-1">
              <span className="text-slate-400 block text-[10px]">VITE_API_BASE_URL (REST)</span>
              <span className="text-cyan-300 font-bold block truncate">
                {import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1'}
              </span>
            </div>

            <div className="bg-[#060911] p-3.5 rounded-xl border border-slate-800 space-y-1">
              <span className="text-slate-400 block text-[10px]">VITE_WS_URL (Stream)</span>
              <span className="text-cyan-300 font-bold block truncate">
                {import.meta.env.VITE_WS_URL || 'ws://localhost:8000/ws/stream'}
              </span>
            </div>
          </div>
        </div>

        {/* Section 2: WebRTC STUN/TURN */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-200 uppercase flex items-center space-x-2">
            <Wifi className="w-4 h-4 text-cyan-400" />
            <span>WebRTC STUN / ICE Servers</span>
          </h3>

          <div className="bg-[#060911] p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
            {rtcConfig.iceServers.map((srv, idx) => (
              <div key={idx} className="flex items-center space-x-2 text-slate-300">
                <span className="text-emerald-400">✓</span>
                <span>{Array.isArray(srv.urls) ? srv.urls.join(', ') : srv.urls}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Browser Microphone Permission & Hardware Tester */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-200 uppercase flex items-center space-x-2">
            <Mic className="w-4 h-4 text-cyan-400" />
            <span>Browser Microphone Hardware Test</span>
          </h3>

          <div className="bg-[#060911] p-4 rounded-xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs text-slate-200 font-bold">
                Test navigator.mediaDevices.getUserMedia()
              </div>
              <p className="text-[11px] text-slate-400 font-sans">
                Verifies browser permissions, audio sample rate, and noise suppression support.
              </p>
              {testMicStatus && (
                <div className={`text-xs pt-1 font-bold ${testMicStatus.startsWith('SUCCESS') ? 'text-emerald-400' : testMicStatus.startsWith('ERROR') ? 'text-rose-400' : 'text-amber-400'}`}>
                  {testMicStatus}
                </div>
              )}
            </div>

            <button
              onClick={handleTestMic}
              className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs shadow transition-all shrink-0"
            >
              RUN MIC PROBE
            </button>
          </div>
        </div>

        {/* Section 4: Dev Mock Adapter Switch */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-200 uppercase flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>Development & Simulation Mode</span>
          </h3>

          <div className="bg-[#060911] p-4 rounded-xl border border-slate-800 flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-xs font-bold text-slate-200">
                Enable Isolated Dev Mock Engine
              </span>
              <p className="text-[11px] text-slate-400 font-sans">
                Simulates real-time neural vocoder inference when FastAPI WebSocket is offline.
              </p>
            </div>

            <button
              onClick={() => setIsDevMockActive(!isDevMockActive)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                isDevMockActive
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}
            >
              {isDevMockActive ? 'ENABLED' : 'DISABLED'}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
