import React from 'react';
import VoiceAuthenticityCard from '../components/voice-analysis/VoiceAuthenticityCard';
import SpeakerConsistencyCard from '../components/voice-analysis/SpeakerConsistencyCard';
import DeepfakeSpectrum from '../components/voice-analysis/DeepfakeSpectrum';
import AcousticMetrics from '../components/voice-analysis/AcousticMetrics';
import RiskAssessmentCard from '../components/risk/RiskAssessmentCard';
import RiskFactorsList from '../components/risk/RiskFactorsList';
import ActionDecisionBanner from '../components/risk/ActionDecisionBanner';

export default function AnalysisPage() {
  return (
    <div className="space-y-6 pb-12">
      <ActionDecisionBanner />

      {/* Acoustic Real-Time Telemetry Bar */}
      <AcousticMetrics />

      {/* Voice Authenticity & Speaker Consistency */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <VoiceAuthenticityCard />
        <SpeakerConsistencyCard />
      </div>

      {/* Spectral Anomaly Visualizer */}
      <DeepfakeSpectrum />

      {/* Risk Engine Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RiskAssessmentCard />
        <RiskFactorsList />
      </div>
    </div>
  );
}
