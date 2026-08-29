import React from 'react';
import CallerCard from './CallerCard';
import AudioVisualizer from './AudioVisualizer';
import CallControls from './CallControls';
import LiveTranscript from './LiveTranscript';
import { useVigil } from '../../context/VigilContext';

export default function CallInterface() {
  const { webrtc } = useVigil();

  return (
    <div className="space-y-5">
      {/* Top Grid: Caller Identity & Audio Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <CallerCard />
        <AudioVisualizer
          mediaStream={webrtc.mediaStream}
          isMuted={webrtc.isMuted}
          isCallActive={webrtc.callState === 'ACTIVE'}
        />
      </div>

      {/* Live Semantic Intent Transcript */}
      <LiveTranscript />

      {/* Bottom: Real WebRTC Call Controls & Duration */}
      <CallControls />
    </div>
  );
}
