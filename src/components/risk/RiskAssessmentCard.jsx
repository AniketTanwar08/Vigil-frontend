import React from 'react';
import { Shield, Cpu, Fingerprint, FileText, AlertTriangle } from 'lucide-react';
import { useVigil } from '../../context/VigilContext';
import { getScoreColorClass } from '../../utils/formatters';

export default function RiskAssessmentCard() {
  const { overallRisk, riskScore, voiceAuthenticity, speakerConsistency, contextRisk } = useVigil();

  return (
    <div className="bg-slate-900/90 rounded-xl p-5 border border-slate-800 space-y-5">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <Shield className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-semibold text-white font-mono uppercase tracking-wider">
            Risk Analysis Matrix & Vector Scores
          </h3>
        </div>

        <span className="text-[10px] font-mono text-slate-400">
          Aggregated Risk Model
        </span>
      </div>

      {/* Composite Score Progress */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-slate-400">COMPOSITE FRAUD RISK SCORE:</span>
          <span className={`text-base font-bold ${getScoreColorClass(riskScore)}`}>
            {riskScore} / 100 ({overallRisk} RISK)
          </span>
        </div>

        <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700">
          <div
            className={`h-full rounded-full transition-all duration-700 ${
              riskScore > 70
                ? 'bg-gradient-to-r from-amber-500 to-rose-600 shadow-[0_0_12px_#f43f5e]'
                : riskScore > 35
                ? 'bg-gradient-to-r from-emerald-500 to-amber-500'
                : 'bg-emerald-400'
            }`}
            style={{ width: `${riskScore}%` }}
          />
        </div>
      </div>

      {/* 3 Core Vector Drivers */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
        {/* Vector 1: Voice Authenticity Risk */}
        <div className="bg-[#060911] p-3.5 rounded-lg border border-slate-800 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span className="flex items-center space-x-1">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              <span>Voice Risk</span>
            </span>
            <span className={voiceAuthenticity < 50 ? 'text-rose-400 font-bold' : 'text-emerald-400 font-bold'}>
              {100 - voiceAuthenticity}%
            </span>
          </div>
          <div className="text-[11px] font-mono text-slate-300">
            {voiceAuthenticity < 50 ? 'Synthetic Artifacts' : 'Natural Harmonics'}
          </div>
        </div>

        {/* Vector 2: Speaker Consistency Match */}
        <div className="bg-[#060911] p-3.5 rounded-lg border border-slate-800 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span className="flex items-center space-x-1">
              <Fingerprint className="w-3.5 h-3.5 text-indigo-400" />
              <span>Voiceprint Delta</span>
            </span>
            <span className={speakerConsistency < 50 ? 'text-rose-400 font-bold' : 'text-emerald-400 font-bold'}>
              {speakerConsistency < 50 ? 'Mismatch' : 'Valid'}
            </span>
          </div>
          <div className="text-[11px] font-mono text-slate-300">
            {speakerConsistency}% Biometric Match
          </div>
        </div>

        {/* Vector 3: Context & Transaction Risk */}
        <div className="bg-[#060911] p-3.5 rounded-lg border border-slate-800 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span className="flex items-center space-x-1">
              <FileText className="w-3.5 h-3.5 text-amber-400" />
              <span>Context Risk</span>
            </span>
            <span className={contextRisk > 60 ? 'text-rose-400 font-bold' : 'text-slate-300 font-bold'}>
              {contextRisk}/100
            </span>
          </div>
          <div className="text-[11px] font-mono text-slate-300">
            {contextRisk > 60 ? 'High Financial Urgency' : 'Normal Operation'}
          </div>
        </div>
      </div>
    </div>
  );
}
