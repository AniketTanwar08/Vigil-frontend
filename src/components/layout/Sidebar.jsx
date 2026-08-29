import React from 'react';
import { 
  LayoutDashboard, 
  PhoneCall, 
  Cpu, 
  ShieldAlert, 
  Sliders, 
  FileText,
  Radio,
  ExternalLink
} from 'lucide-react';
import { useVigil } from '../../context/VigilContext';

export default function Sidebar() {
  const { activeTab, setActiveTab, webrtc, overallRisk } = useVigil();

  const navigationItems = [
    {
      id: 'dashboard',
      label: 'SOC Dashboard',
      icon: LayoutDashboard,
      badge: null
    },
    {
      id: 'call',
      label: 'Live Voice Intercept',
      icon: PhoneCall,
      badge: webrtc.callState === 'ACTIVE' ? 'LIVE' : null,
      badgeColor: 'bg-rose-500 text-white animate-pulse'
    },
    {
      id: 'analysis',
      label: 'Voice & Deepfake Hub',
      icon: Cpu,
      badge: overallRisk !== 'LOW' ? overallRisk : null,
      badgeColor: overallRisk === 'HIGH' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : 'bg-amber-500/20 text-amber-300'
    },
    {
      id: 'incidents',
      label: 'Incident Dossiers',
      icon: ShieldAlert,
      badge: '2',
      badgeColor: 'bg-slate-800 text-slate-300'
    },
    {
      id: 'settings',
      label: 'WebRTC / SOC Config',
      icon: Sliders,
      badge: null
    }
  ];

  return (
    <aside className="w-64 bg-[#090e1a] border-r border-slate-800/80 flex flex-col justify-between p-4 select-none shrink-0">
      <div className="space-y-6">
        
        {/* Navigation List */}
        <div className="space-y-1">
          <p className="px-3 text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-400 mb-2">
            Operations Console
          </p>

          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 shadow-[0_0_12px_rgba(6,182,212,0.15)] font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>

                {item.badge && (
                  <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono font-bold ${item.badgeColor}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Real-Time Intercept Status Box */}
        <div className="bg-slate-900/90 rounded-xl p-3.5 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-semibold text-slate-400 uppercase">Engine Status</span>
            <span className="flex items-center text-[10px] font-mono text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5 animate-pulse" />
              ONLINE
            </span>
          </div>

          <div className="space-y-1.5 text-xs text-slate-400 font-mono">
            <div className="flex justify-between">
              <span className="text-slate-400">WebRTC Peer:</span>
              <span className="text-slate-300 font-semibold">{webrtc.connectionState}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Mic Channel:</span>
              <span className={webrtc.mediaStream ? 'text-emerald-400' : 'text-slate-400'}>
                {webrtc.mediaStream ? (webrtc.isMuted ? 'MUTED' : 'CAPTURING') : 'OFFLINE'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Voiceprint DB:</span>
              <span className="text-cyan-400 font-semibold">1,420 Enrolled</span>
            </div>
          </div>
        </div>

      </div>

      {/* Footer System Info */}
      <div className="pt-4 border-t border-slate-800/80 space-y-2 text-[11px] text-slate-400 font-mono">
        <div className="flex items-center justify-between">
          <span>VIGIL Core v1.0.4</span>
          <span className="text-cyan-400">FastAPI Ready</span>
        </div>
        <p className="text-[10px] text-slate-400">
          SOC Node: Mumbai-DC-01
        </p>
      </div>
    </aside>
  );
}
