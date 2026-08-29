import React from 'react';
import { Phone, PhoneCall, ShieldCheck, ShieldAlert, ArrowRight, UserCheck } from 'lucide-react';
import { useVigil } from '../../context/VigilContext';
import { getRiskBadgeClasses } from '../../utils/formatters';

export default function ActiveCallsList() {
  const { callerProfiles, handleStartCall, setActiveTab, webrtc } = useVigil();

  return (
    <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 space-y-4 font-mono">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <PhoneCall className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
            Telephony Endpoints & High-Value Targets
          </h3>
        </div>

        <span className="text-xs text-slate-400">
          Enrolled Profiles: {callerProfiles.length}
        </span>
      </div>

      <div className="space-y-2.5">
        {callerProfiles.map((caller) => (
          <div
            key={caller.id}
            className="p-3.5 rounded-xl bg-[#060911] border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-slate-700 transition-all"
          >
            <div className="flex items-center space-x-3">
              <img
                src={caller.avatar}
                alt={caller.name}
                className="w-10 h-10 rounded-lg object-cover border border-slate-700"
              />
              <div className="space-y-0.5">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-bold text-white">{caller.name}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                    {caller.riskTierDefault}
                  </span>
                </div>
                <div className="text-xs text-slate-400 font-sans">
                  {caller.claimedRole} • {caller.phone}
                </div>
              </div>
            </div>

            <button
              onClick={() => handleStartCall(caller)}
              className="flex items-center justify-center space-x-1.5 px-3 py-1.5 rounded-lg bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 border border-cyan-500/40 text-xs font-semibold transition-all shrink-0"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Intercept & Protect</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
