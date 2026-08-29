import React from 'react';
import { 
  Phone, 
  PhoneOff, 
  Mic, 
  MicOff, 
  ShieldAlert, 
  AlertTriangle,
  RotateCcw,
  Loader2
} from 'lucide-react';
import { useVigil } from '../../context/VigilContext';
import { formatDuration } from '../../utils/formatters';

export default function CallControls() {
  const { 
    webrtc, 
    handleStartCall, 
    handleEndCall, 
    activeCaller,
    setIsVerificationModalOpen,
    resetSecurityState
  } = useVigil();

  const isCallActive = webrtc.callState === 'ACTIVE';
  const isConnecting = webrtc.callState === 'CONNECTING';

  return (
    <div className="bg-slate-900/90 rounded-xl p-5 border border-slate-800 space-y-4">
      {/* Call Status & Duration Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full ${
            isCallActive ? 'bg-emerald-400 animate-ping' :
            isConnecting ? 'bg-amber-400 animate-pulse' :
            webrtc.callState === 'ERROR' ? 'bg-rose-500' : 'bg-slate-600'
          }`} />

          <div>
            <div className="text-xs font-semibold text-slate-200 font-mono uppercase">
              {webrtc.callState === 'ACTIVE' ? 'LIVE SECURED AUDIO INTERCEPT' :
               webrtc.callState === 'CONNECTING' ? 'ESTABLISHING WEBRTC PEER...' :
               webrtc.callState === 'ERROR' ? 'WEBRTC ERROR' : 'CALL STANDBY'}
            </div>
            <div className="text-[11px] text-slate-400 font-mono">
              WebRTC Peer: <span className="text-cyan-400 font-semibold">{webrtc.connectionState}</span> | ICE: {webrtc.iceState}
            </div>
          </div>
        </div>

        {/* Live Timer */}
        <div className="bg-slate-950 px-3.5 py-1.5 rounded-lg border border-slate-800 font-mono text-base font-bold text-cyan-400">
          {formatDuration(webrtc.callDuration)}
        </div>
      </div>

      {/* Error Banner if mic denied or failed */}
      {webrtc.errorMessage && (
        <div className="bg-rose-500/10 border border-rose-500/30 rounded-lg p-3 flex items-start space-x-2 text-rose-300 text-xs">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <strong>WebRTC / Microphone Error:</strong> {webrtc.errorMessage}
          </div>
        </div>
      )}

      {/* Control Buttons Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
        {/* Main Call Start / Hangup Button */}
        {!isCallActive ? (
          <button
            onClick={() => handleStartCall(activeCaller)}
            disabled={isConnecting}
            className="flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-950/50 hover:scale-[1.01] active:scale-[0.98] transition-all disabled:opacity-50"
          >
            {isConnecting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Phone className="w-4 h-4 text-slate-950" />
            )}
            <span>{isConnecting ? 'CONNECTING...' : 'START VOICE INTERCEPT'}</span>
          </button>
        ) : (
          <button
            onClick={handleEndCall}
            className="flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm shadow-lg shadow-rose-950/50 hover:scale-[1.01] active:scale-[0.98] transition-all"
          >
            <PhoneOff className="w-4 h-4" />
            <span>TERMINATE CALL</span>
          </button>
        )}

        {/* Microphone Mute / Unmute */}
        <button
          onClick={webrtc.toggleMute}
          disabled={!isCallActive}
          className={`flex items-center justify-center space-x-2 py-3 px-4 rounded-xl font-semibold text-sm border transition-all ${
            webrtc.isMuted
              ? 'bg-amber-500/15 text-amber-300 border-amber-500/40 hover:bg-amber-500/25'
              : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700 disabled:opacity-40'
          }`}
        >
          {webrtc.isMuted ? (
            <>
              <MicOff className="w-4 h-4 text-amber-400" />
              <span>UNMUTE MIC</span>
            </>
          ) : (
            <>
              <Mic className="w-4 h-4 text-emerald-400" />
              <span>MUTE MIC</span>
            </>
          )}
        </button>

        {/* Step-Up Identity Verification Trigger */}
        <button
          onClick={() => setIsVerificationModalOpen(true)}
          className="flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 font-semibold text-sm border border-cyan-500/30 hover:border-cyan-500/60 shadow-sm transition-all"
        >
          <ShieldAlert className="w-4 h-4 text-cyan-400" />
          <span>TRIGGER 2FA CHALLENGE</span>
        </button>
      </div>
    </div>
  );
}
