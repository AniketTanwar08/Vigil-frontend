import React, { useState } from 'react';
import { 
  Smartphone, 
  KeyRound, 
  ShieldCheck, 
  XCircle, 
  CheckCircle, 
  Loader2,
  Lock
} from 'lucide-react';

export default function ChallengeStep({ onComplete, activeCaller }) {
  const [selectedMethod, setSelectedMethod] = useState('PUSH_2FA'); // 'PUSH_2FA' | 'VOICE_PHRASE' | 'SECURITY_KEY'
  const [status, setStatus] = useState('IDLE'); // 'IDLE' | 'SENDING' | 'PENDING_USER' | 'SUCCESS' | 'FAILED'

  const handleSendChallenge = () => {
    setStatus('SENDING');
    setTimeout(() => {
      setStatus('PENDING_USER');
    }, 1000);
  };

  const handleSimulateUserResponse = (passed = true) => {
    setStatus(passed ? 'SUCCESS' : 'FAILED');
    setTimeout(() => {
      onComplete(passed);
    }, 1200);
  };

  return (
    <div className="space-y-4 font-mono">
      {/* Method Selection Tabs */}
      <div className="grid grid-cols-3 gap-2 text-xs">
        <button
          onClick={() => { setSelectedMethod('PUSH_2FA'); setStatus('IDLE'); }}
          className={`p-2.5 rounded-lg border flex flex-col items-center space-y-1 transition-all ${
            selectedMethod === 'PUSH_2FA'
              ? 'bg-cyan-500/15 border-cyan-500/50 text-cyan-300'
              : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700'
          }`}
        >
          <Smartphone className="w-4 h-4" />
          <span>Out-of-Band Push</span>
        </button>

        <button
          onClick={() => { setSelectedMethod('VOICE_PHRASE'); setStatus('IDLE'); }}
          className={`p-2.5 rounded-lg border flex flex-col items-center space-y-1 transition-all ${
            selectedMethod === 'VOICE_PHRASE'
              ? 'bg-cyan-500/15 border-cyan-500/50 text-cyan-300'
              : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700'
          }`}
        >
          <KeyRound className="w-4 h-4" />
          <span>Random Challenge</span>
        </button>

        <button
          onClick={() => { setSelectedMethod('SECURITY_KEY'); setStatus('IDLE'); }}
          className={`p-2.5 rounded-lg border flex flex-col items-center space-y-1 transition-all ${
            selectedMethod === 'SECURITY_KEY'
              ? 'bg-cyan-500/15 border-cyan-500/50 text-cyan-300'
              : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700'
          }`}
        >
          <Lock className="w-4 h-4" />
          <span>FIDO2 / Hardware</span>
        </button>
      </div>

      {/* Challenge Stage Display */}
      <div className="bg-[#060911] p-4 rounded-xl border border-slate-800 space-y-3">
        {selectedMethod === 'PUSH_2FA' && (
          <div className="space-y-2 text-xs text-slate-300">
            <p>
              Sending a cryptographic authorization push to <strong className="text-white">{activeCaller.name}'s</strong> registered enterprise device ({activeCaller.phone.slice(0, 8)}****).
            </p>
            <p className="text-[11px] text-slate-400">
              * Attackers holding a deepfake voice stream cannot approve out-of-band mobile device pushes.
            </p>
          </div>
        )}

        {selectedMethod === 'VOICE_PHRASE' && (
          <div className="space-y-2 text-xs text-slate-300">
            <p>Prompt caller to speak dynamic entropy passphrase:</p>
            <div className="bg-slate-900 p-2.5 rounded border border-cyan-500/30 text-cyan-300 font-bold text-center">
              "Echo Delta 94 — Falcon Glacier"
            </div>
            <p className="text-[11px] text-slate-400">
              * Tests phoneme prosody and latency under zero-shot text prompting.
            </p>
          </div>
        )}

        {selectedMethod === 'SECURITY_KEY' && (
          <div className="space-y-2 text-xs text-slate-300">
            <p>Requires FIDO2 WebAuthn touch confirmation from enrolled hardware token.</p>
          </div>
        )}

        {/* Action Controls based on status */}
        <div className="pt-2">
          {status === 'IDLE' && (
            <button
              onClick={handleSendChallenge}
              className="w-full py-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-950/50 transition-all"
            >
              DISPATCH SECONDARY 2FA CHALLENGE
            </button>
          )}

          {status === 'SENDING' && (
            <div className="flex items-center justify-center space-x-2 py-2.5 text-xs text-cyan-400">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Contacting Identity Provider Gateway...</span>
            </div>
          )}

          {status === 'PENDING_USER' && (
            <div className="space-y-3">
              <div className="flex items-center justify-center space-x-2 text-xs text-amber-400 py-1">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Awaiting Out-of-Band User Approval...</span>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => handleSimulateUserResponse(true)}
                  className="py-2 px-3 rounded bg-emerald-600/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-600/30 text-xs font-bold transition-all"
                >
                  Simulate: User Approved (Pass)
                </button>

                <button
                  onClick={() => handleSimulateUserResponse(false)}
                  className="py-2 px-3 rounded bg-rose-600/20 text-rose-300 border border-rose-500/40 hover:bg-rose-600/30 text-xs font-bold transition-all"
                >
                  Simulate: Impersonator Failed (Reject)
                </button>
              </div>
            </div>
          )}

          {status === 'SUCCESS' && (
            <div className="flex items-center justify-center space-x-2 py-2.5 text-xs text-emerald-400 font-bold bg-emerald-500/10 rounded border border-emerald-500/30">
              <CheckCircle className="w-4 h-4" />
              <span>Identity Authenticated Successfully</span>
            </div>
          )}

          {status === 'FAILED' && (
            <div className="flex items-center justify-center space-x-2 py-2.5 text-xs text-rose-400 font-bold bg-rose-500/10 rounded border border-rose-500/30">
              <XCircle className="w-4 h-4" />
              <span>Identity Verification Rejected / Timed Out</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
