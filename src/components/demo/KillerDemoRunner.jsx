import React from 'react';
import { 
  Sparkles, 
  Play, 
  CheckCircle2, 
  Lock, 
  ShieldAlert, 
  AlertTriangle, 
  ArrowRight,
  PhoneCall,
  Cpu,
  Fingerprint,
  RotateCcw
} from 'lucide-react';
import { useVigil } from '../../context/VigilContext';
import { KILLER_DEMO_SCENARIO } from '../../utils/constants';

export default function KillerDemoRunner() {
  const { 
    runKillerDemo, 
    resetSecurityState, 
    mockScenarioStep, 
    actionState, 
    overallRisk, 
    riskScore,
    setActiveTab
  } = useVigil();

  const isDemoRunning = Boolean(mockScenarioStep);

  const demoSteps = [
    { key: 'AUDIO_INIT', label: '1. Inbound Voice Stream', desc: 'Claimed CFO caller connected on SIP channel' },
    { key: 'VOICE_ANALYSIS_TRIGGER', label: '2. Neural Vocoder Scan', desc: 'Phase glitches & speech prosody anomaly detected' },
    { key: 'ANOMALY_ESCALATION', label: '3. Biometric Delta Mismatch', desc: 'Vocal tract mismatch with enrolled CFO model (Δ=43.8%)' },
    { key: 'ENFORCEMENT_LOCK', label: '4. Block & 2FA Enforcement', desc: '₹50 Lakh wire transfer blocked & step-up 2FA triggered' },
  ];

  return (
    <div className="bg-gradient-to-br from-slate-900 via-[#0a0f1d] to-slate-900 rounded-2xl p-6 border border-cyan-500/30 shadow-xl space-y-5 font-mono relative overflow-hidden">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-rose-500 to-amber-500 text-white shadow-md shadow-rose-950/60">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Interactive Attack Scenario: CFO Wire Fraud
              </h3>
              <span className="text-[10px] px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold">
                HIGH THREAT
              </span>
            </div>
            <p className="text-xs text-slate-400 font-sans">
              Experience the end-to-end prevention pipeline: from live voice intercept to financial execution blockage.
            </p>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex items-center space-x-2">
          <button
            onClick={runKillerDemo}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-white font-bold text-xs shadow-lg shadow-rose-950/60 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>LAUNCH CFO ATTACK DEMO</span>
          </button>
        </div>
      </div>

      {/* Spoken phrase quote banner */}
      <div className="bg-[#060911] p-3.5 rounded-xl border border-slate-800 text-xs text-slate-300 flex items-start space-x-3">
        <span className="text-rose-400 font-bold shrink-0">[SIMULATED CALLER]:</span>
        <span className="italic font-sans">"{KILLER_DEMO_SCENARIO.spokenPhrase}"</span>
      </div>

      {/* 4-Step Pipeline Progression */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {demoSteps.map((step, idx) => {
          const isPassed = isDemoRunning && (
            mockScenarioStep === 'ENFORCEMENT_LOCK' ||
            (mockScenarioStep === 'ANOMALY_ESCALATION' && idx <= 2) ||
            (mockScenarioStep === 'VOICE_ANALYSIS_TRIGGER' && idx <= 1) ||
            (mockScenarioStep === 'AUDIO_INIT' && idx === 0)
          );

          const isCurrent = mockScenarioStep === step.key;

          return (
            <div
              key={step.key}
              className={`p-3.5 rounded-xl border transition-all ${
                isCurrent
                  ? 'bg-rose-500/15 border-rose-500/60 shadow-[0_0_15px_rgba(244,63,94,0.2)]'
                  : isPassed
                  ? 'bg-slate-900 border-emerald-500/40 text-slate-200'
                  : 'bg-slate-950/60 border-slate-800/80 text-slate-400'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className={`text-[11px] font-bold ${isCurrent ? 'text-rose-400' : isPassed ? 'text-emerald-400' : 'text-slate-400'}`}>
                  {step.label}
                </span>

                {isCurrent ? (
                  <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping" />
                ) : isPassed ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
                )}
              </div>

              <p className="text-[11px] text-slate-300 font-sans leading-tight">
                {step.desc}
              </p>
            </div>
          );
        })}
      </div>

      {/* Enforcement Outcome Footer */}
      {mockScenarioStep === 'ENFORCEMENT_LOCK' && (
        <div className="bg-rose-500/15 border border-rose-500/40 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-in fade-in">
          <div className="flex items-center space-x-3">
            <Lock className="w-6 h-6 text-rose-400 shrink-0" />
            <div>
              <div className="text-sm font-bold text-white uppercase">
                CRITICAL THREAT PREVENTED: ₹50 LAKH WIRE BLOCKED
              </div>
              <div className="text-xs text-rose-200 font-sans">
                Voice deepfake flagged, out-of-band verification rejected, and SOC Dossier INC-DEMO-2026-089 generated.
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('incidents')}
            className="flex items-center space-x-1.5 px-3.5 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs transition-colors shrink-0"
          >
            <span>VIEW SOC DOSSIER</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
