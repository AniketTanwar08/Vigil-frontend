import React from 'react';
import { MessageSquare, AlertOctagon, DollarSign, Bot } from 'lucide-react';
import { useVigil } from '../../context/VigilContext';

export default function LiveTranscript() {
  const { liveTranscript, webrtc, overallRisk } = useVigil();

  return (
    <div className="bg-slate-900/90 rounded-xl p-4 border border-slate-800 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <MessageSquare className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-semibold text-slate-300 font-mono uppercase tracking-wider">
            Live Natural Language & Intent Analysis
          </span>
        </div>

        {liveTranscript && (
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40 animate-pulse">
            HIGH-RISK INTENT FLAGGED
          </span>
        )}
      </div>

      <div className="bg-[#060911] rounded-lg p-3.5 border border-slate-800/80 min-h-[90px] flex flex-col justify-between">
        {liveTranscript ? (
          <div className="space-y-2">
            <div className="flex items-start space-x-2">
              <span className="text-xs font-mono font-bold text-rose-400 shrink-0 mt-0.5">[CALLER]:</span>
              <p className="text-sm text-slate-100 font-sans leading-relaxed">
                "{liveTranscript}"
              </p>
            </div>

            {/* Entity extraction badges */}
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center space-x-1 text-[10px] font-mono px-2 py-0.5 rounded bg-rose-950/80 text-rose-300 border border-rose-800">
                <DollarSign className="w-3 h-3 text-rose-400" />
                <span>Financial Entity: ₹50,00,000 INR</span>
              </span>

              <span className="inline-flex items-center space-x-1 text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950/80 text-amber-300 border border-amber-800">
                <AlertOctagon className="w-3 h-3 text-amber-400" />
                <span>Social Engineering Urgency: "immediately"</span>
              </span>

              <span className="inline-flex items-center space-x-1 text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-800">
                <Bot className="w-3 h-3 text-cyan-400" />
                <span>Claimed Role: "CFO"</span>
              </span>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-slate-400 text-xs font-mono py-4">
            {webrtc.callState === 'ACTIVE'
              ? '[Listening for real-time speech packets & semantic wire transfer triggers...]'
              : '[Transcript stream idle. Start intercept to observe live acoustic semantic parsing.]'}
          </div>
        )}
      </div>
    </div>
  );
}
