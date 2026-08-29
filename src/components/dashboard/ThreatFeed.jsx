import React from 'react';
import { Activity, ShieldAlert, CheckCircle2, Lock, Radio } from 'lucide-react';
import { useVigil } from '../../context/VigilContext';
import { formatTimestamp } from '../../utils/formatters';

export default function ThreatFeed() {
  const { incidents, overallRisk } = useVigil();

  const auditEvents = [
    {
      time: '11:42:10',
      type: 'VOICEPRINT_MATCH',
      caller: 'Priya Sharma (HR)',
      message: 'Natural voice verified with enrolled biometrics (Δ < 2%)',
      severity: 'LOW'
    },
    {
      time: '11:38:04',
      type: 'SYNTHETIC_INTERCEPT',
      caller: 'Spoofed VP-IND-CFO-0091',
      message: 'Phase discontinuity in 3.2kHz band. Action BLOCKED.',
      severity: 'HIGH'
    },
    {
      time: '11:15:22',
      type: 'CHALLENGE_ISSUED',
      caller: 'External Vendor Support',
      message: 'Out-of-band push 2FA passed for server maintenance authorization.',
      severity: 'MEDIUM'
    },
    {
      time: '10:55:40',
      type: 'CALL_TERMINATION',
      caller: 'Routine Accounts Clearing',
      message: 'Session cleared with 0 anomalies.',
      severity: 'LOW'
    }
  ];

  return (
    <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 space-y-4 font-mono">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
            Live Threat Radar & Audit Stream
          </h3>
        </div>

        <span className="flex items-center space-x-1.5 text-[10px] text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          <span>STREAMING</span>
        </span>
      </div>

      <div className="space-y-2">
        {auditEvents.map((evt, idx) => (
          <div
            key={idx}
            className="p-3 rounded-xl bg-[#060911] border border-slate-800/80 space-y-1"
          >
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2">
                <span className="text-slate-400">{evt.time}</span>
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                  evt.severity === 'HIGH' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' :
                  evt.severity === 'MEDIUM' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                  'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                }`}>
                  {evt.type}
                </span>
              </div>

              <span className="text-xs text-slate-300 font-semibold">{evt.caller}</span>
            </div>

            <p className="text-xs text-slate-400 font-sans">
              {evt.message}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
