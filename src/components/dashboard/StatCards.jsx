import React from 'react';
import { ShieldCheck, PhoneCall, AlertTriangle, ShieldX, Zap } from 'lucide-react';
import { useVigil } from '../../context/VigilContext';

export default function StatCards() {
  const { incidents, webrtc } = useVigil();

  const stats = [
    {
      title: 'TELEPHONY POSTURE',
      value: '99.4%',
      subtext: 'Zero-Trust Telephony Shield',
      icon: ShieldCheck,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10 border-emerald-500/30'
    },
    {
      title: 'TOTAL INTERCEPTS (24H)',
      value: '1,842',
      subtext: '+12% from previous shift',
      icon: PhoneCall,
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10 border-cyan-500/30'
    },
    {
      title: 'FRAUD ATTEMPTS BLOCKED',
      value: '38',
      subtext: '₹4.82 Cr Protected Capital',
      icon: ShieldX,
      color: 'text-rose-400',
      bg: 'bg-rose-500/10 border-rose-500/30'
    },
    {
      title: 'MEAN DETECTION LATENCY',
      value: '42 ms',
      subtext: 'Sub-frame edge inference',
      icon: Zap,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10 border-amber-500/30'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono">
      {stats.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <div
            key={idx}
            className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 space-y-2 relative overflow-hidden"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                {stat.title}
              </span>
              <div className={`p-2 rounded-xl border ${stat.bg}`}>
                <Icon className={`w-4 h-4 ${stat.color}`} />
              </div>
            </div>

            <div className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {stat.value}
            </div>

            <p className="text-xs text-slate-400 font-sans">
              {stat.subtext}
            </p>
          </div>
        );
      })}
    </div>
  );
}
