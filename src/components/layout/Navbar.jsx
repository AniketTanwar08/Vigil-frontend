import React from 'react';
import { 
  ShieldCheck, 
  Activity, 
  PhoneCall, 
  PlayCircle, 
  RotateCcw, 
  Sparkles,
  Zap
} from 'lucide-react';
import { useVigil } from '../../context/VigilContext';
import { getRiskBadgeClasses } from '../../utils/formatters';

export default function Navbar() {
  const { 
    overallRisk, 
    riskScore, 
    actionState, 
    webrtc, 
    runKillerDemo, 
    resetSecurityState,
    activeTab,
    setActiveTab
  } = useVigil();

  return (
    <header className="bg-[#090e1a]/95 border-b border-slate-800/80 sticky top-0 z-40 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo & Tagline */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="relative">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <span className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full border-2 border-[#090e1a] animate-pulse" />
            </div>

            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xl font-black tracking-wider text-white">VIGIL</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded font-mono font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 uppercase">
                  SOC v1.0
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono tracking-tight hidden sm:block">
                Real-Time Voice Security & Deepfake Intercept
              </p>
            </div>
          </div>

          {/* Center SOC Status Badges */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-800">
              <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span className="text-xs text-slate-400">Risk Assessment:</span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded ${getRiskBadgeClasses(overallRisk)}`}>
                {overallRisk} ({riskScore}/100)
              </span>
            </div>

            <div className="flex items-center space-x-2 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-800">
              <span className="text-xs text-slate-400">Enforcement:</span>
              <span className={`text-xs font-black px-2 py-0.5 rounded uppercase tracking-wide ${
                actionState === 'BLOCK' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' :
                actionState === 'VERIFY' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' :
                'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
              }`}>
                {actionState}
              </span>
            </div>
          </div>

          {/* Right Action Buttons & Killer Demo Trigger */}
          <div className="flex items-center space-x-2.5">
            {/* Quick reset button */}
            <button
              onClick={resetSecurityState}
              title="Reset metrics to baseline"
              className="p-2 rounded-lg bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            {/* Killer Demo CTA Button */}
            <button
              onClick={runKillerDemo}
              className="group relative inline-flex items-center space-x-2 px-3.5 py-2 rounded-lg bg-gradient-to-r from-rose-600 via-rose-500 to-amber-600 text-white font-semibold text-xs shadow-lg shadow-rose-950/50 hover:shadow-rose-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <Sparkles className="w-4 h-4 text-amber-200 animate-pulse" />
              <span>KILLER DEMO: CFO FRAUD</span>
              <span className="text-[10px] bg-rose-900/60 px-1.5 py-0.5 rounded text-rose-200 font-mono hidden md:inline">
                ₹50L WIRE
              </span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
