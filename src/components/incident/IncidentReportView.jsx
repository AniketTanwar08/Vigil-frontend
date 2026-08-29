import React from 'react';
import { 
  FileText, 
  Download, 
  Printer, 
  ShieldAlert, 
  CheckCircle2, 
  XCircle, 
  Fingerprint, 
  AlertTriangle,
  Lock,
  ArrowLeft
} from 'lucide-react';
import { formatFullDateTime, getRiskBadgeClasses, getActionBadgeClasses } from '../../utils/formatters';

export default function IncidentReportView({ incident, onBack }) {
  if (!incident) return null;

  const handleDownloadJSON = () => {
    const jsonStr = JSON.stringify(incident, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${incident.id}-dossier.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 space-y-6 font-mono">
      {/* Header with Dossier Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center space-x-3">
          {onBack && (
            <button
              onClick={onBack}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}

          <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400">
            <ShieldAlert className="w-6 h-6" />
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-lg font-bold text-white uppercase tracking-wider">
                SOC Incident Dossier
              </h2>
              <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-cyan-400 border border-slate-700">
                {incident.id}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Timestamp: {formatFullDateTime(incident.timestamp)}
            </p>
          </div>
        </div>

        {/* Export Buttons */}
        <div className="flex items-center space-x-2">
          <button
            onClick={handleDownloadJSON}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs border border-slate-700 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export JSON</span>
          </button>

          <button
            onClick={() => window.print()}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs border border-slate-700 transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Dossier</span>
          </button>
        </div>
      </div>

      {/* Summary Stat Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-[#060911] p-3.5 rounded-xl border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-400 block uppercase">Risk Classification</span>
          <span className={`text-xs font-bold px-2 py-0.5 rounded inline-block ${getRiskBadgeClasses(incident.riskLevel)}`}>
            {incident.riskLevel} ({incident.riskScore}/100)
          </span>
        </div>

        <div className="bg-[#060911] p-3.5 rounded-xl border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-400 block uppercase">Enforcement Action</span>
          <span className={`text-xs font-bold px-2 py-0.5 rounded inline-block ${
            incident.action === 'BLOCK' ? 'bg-rose-600 text-white' : 'bg-emerald-600 text-slate-950'
          }`}>
            {incident.action}
          </span>
        </div>

        <div className="bg-[#060911] p-3.5 rounded-xl border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-400 block uppercase">Claimed Caller</span>
          <span className="text-xs font-bold text-white block truncate">
            {incident.callerName}
          </span>
          <span className="text-[10px] text-slate-400 block truncate">
            {incident.claimedRole}
          </span>
        </div>

        <div className="bg-[#060911] p-3.5 rounded-xl border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-400 block uppercase">2FA Challenge Result</span>
          <span className="text-xs font-bold text-rose-400 block truncate">
            {incident.verificationResult || 'FAILED_OR_REJECTED'}
          </span>
        </div>
      </div>

      {/* Intercepted Context & Transcript */}
      {incident.transcript && (
        <div className="bg-[#060911] p-4 rounded-xl border border-slate-800 space-y-2">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block">
            Intercepted Audio Transcript & Fraudulent Directive
          </span>
          <p className="text-sm text-slate-200 italic font-sans bg-slate-900/60 p-3 rounded border border-slate-800">
            "{incident.transcript}"
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
            <div className="bg-slate-900 p-2 rounded border border-slate-800">
              <span className="text-slate-400">Target Value: </span>
              <strong className="text-rose-400">{incident.requestedAmount || '₹50,00,000 INR'}</strong>
            </div>
            <div className="bg-slate-900 p-2 rounded border border-slate-800">
              <span className="text-slate-400">Destination Account: </span>
              <strong className="text-slate-200">{incident.targetAccount || 'Unverified Private Escrow'}</strong>
            </div>
          </div>
        </div>
      )}

      {/* Forensic Detection Rationales */}
      <div className="space-y-2">
        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
          Forensic Detection Evidence & Neural Signatures
        </h4>

        <div className="space-y-1.5">
          {(incident.reasons || []).map((reason, idx) => (
            <div
              key={idx}
              className="flex items-start space-x-2 p-2.5 rounded bg-[#060911] border border-slate-800 text-xs text-slate-300"
            >
              <span className="text-rose-400 font-bold shrink-0">[{idx + 1}]</span>
              <span>{reason}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Signoff Footer */}
      <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-[11px] text-slate-400 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
        <span>VIGIL SOC Autonomous Telephony Enforcer</span>
        <span className="text-cyan-400">Compliance Audit Signature: SHA256:7f89ab...c01</span>
      </div>
    </div>
  );
}
