import React from 'react';
import { ShieldAlert, Radio, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useVigil } from '../../context/VigilContext';
import { RISK_LEVELS } from '../../utils/constants';

export default function ThreatTicker() {
  const { overallRisk, actionState, webrtc, websocket, isDevMockActive } = useVigil();

  return (
    <div className="w-full bg-[#05080f] border-b border-slate-800/80 px-4 py-1.5 flex items-center justify-between text-xs font-mono select-none">
      <div className="flex items-center space-x-3 overflow-hidden">
        <div className="flex items-center space-x-1.5 text-cyan-400 font-semibold uppercase tracking-wider">
          <Radio className="w-3.5 h-3.5 animate-pulse" />
          <span>VIGIL SOC RADAR</span>
        </div>

        <div className="h-3 w-[1px] bg-slate-800 hidden sm:block" />

        <div className="flex items-center space-x-2 text-slate-400 truncate">
          {webrtc.callState === 'ACTIVE' ? (
            <span className="flex items-center text-cyan-300">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping mr-1.5" />
              LIVE AUDIO INTERCEPT IN PROGRESS
            </span>
          ) : (
            <span className="text-slate-500">VOICE GUARD STANDBY — LISTENING ON ENROLLED SIP CHANNELS</span>
          )}

          <span className="text-slate-600 hidden md:inline">|</span>

          <span className="hidden md:inline text-slate-400">
            CURRENT ENFORCEMENT: 
            <strong className={`ml-1 ${overallRisk === RISK_LEVELS.HIGH ? 'text-rose-400' : overallRisk === RISK_LEVELS.MEDIUM ? 'text-amber-400' : 'text-emerald-400'}`}>
              {actionState}
            </strong>
          </span>
        </div>
      </div>

      <div className="flex items-center space-x-3 pl-2">
        {isDevMockActive && (
          <span className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-cyan-950/60 text-cyan-400 border border-cyan-800 text-[10px] uppercase font-mono">
            DEV ADAPTER ON
          </span>
        )}

        <div className="flex items-center space-x-1.5">
          <span className={`w-2 h-2 rounded-full ${websocket.isConnected ? 'bg-emerald-400 shadow-[0_0_8px_#10b981]' : 'bg-slate-500'}`} />
          <span className="text-[11px] text-slate-400">WS: {websocket.isConnected ? 'LIVE' : 'STANDBY'}</span>
        </div>
      </div>
    </div>
  );
}
