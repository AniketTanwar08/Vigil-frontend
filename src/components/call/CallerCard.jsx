import React from 'react';
import { UserCheck, Shield, Phone, Building2, Fingerprint, AlertCircle } from 'lucide-react';
import { useVigil } from '../../context/VigilContext';

export default function CallerCard() {
  const { activeCaller, setActiveCaller, callerProfiles, webrtc } = useVigil();

  return (
    <div className="bg-slate-900/80 rounded-xl p-5 border border-slate-800 backdrop-blur-md shadow-lg space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
        <div className="flex items-center space-x-2">
          <Fingerprint className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-semibold text-white tracking-wide uppercase font-mono">
            Caller Telephony Identity
          </h3>
        </div>

        {/* Profile Switcher when idle */}
        {webrtc.callState === 'IDLE' && (
          <select
            value={activeCaller.id}
            onChange={(e) => {
              const selected = callerProfiles.find(p => p.id === e.target.value);
              if (selected) setActiveCaller(selected);
            }}
            className="bg-slate-800 text-xs text-cyan-300 px-2.5 py-1 rounded border border-slate-700 focus:outline-none focus:border-cyan-500 font-mono"
          >
            {callerProfiles.map(p => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.claimedRole})
              </option>
            ))}
          </select>
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
        {/* Caller Avatar with biometric ring */}
        <div className="relative">
          <img
            src={activeCaller.avatar}
            alt={activeCaller.name}
            className="w-16 h-16 rounded-xl object-cover border-2 border-slate-700 shadow-md"
          />
          {activeCaller.enrolledVoiceprint ? (
            <span
              title="Enrolled Voice Biometric Profile Available"
              className="absolute -bottom-1 -right-1 p-1 bg-emerald-500 text-slate-950 rounded-full shadow-lg"
            >
              <UserCheck className="w-3 h-3" />
            </span>
          ) : (
            <span
              title="Unenrolled Caller"
              className="absolute -bottom-1 -right-1 p-1 bg-amber-500 text-slate-950 rounded-full shadow-lg"
            >
              <AlertCircle className="w-3 h-3" />
            </span>
          )}
        </div>

        {/* Details */}
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <h2 className="text-lg font-bold text-white">{activeCaller.name}</h2>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
              {activeCaller.riskTierDefault}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400 font-mono">
            <span className="flex items-center space-x-1 text-cyan-300">
              <Building2 className="w-3.5 h-3.5 text-slate-400" />
              <span>{activeCaller.claimedRole}</span>
            </span>

            <span className="flex items-center space-x-1">
              <Phone className="w-3.5 h-3.5 text-slate-400" />
              <span>{activeCaller.phone}</span>
            </span>
          </div>

          <div className="pt-1 flex items-center space-x-2 text-[11px] font-mono text-slate-400">
            <span>Voiceprint ID:</span>
            <span className="text-slate-300 bg-slate-800/80 px-1.5 py-0.5 rounded border border-slate-700">
              {activeCaller.enrolledVoiceId}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
