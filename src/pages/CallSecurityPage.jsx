import React from 'react';
import CallInterface from '../components/call/CallInterface';
import ActionDecisionBanner from '../components/risk/ActionDecisionBanner';
import RiskAssessmentCard from '../components/risk/RiskAssessmentCard';
import RiskFactorsList from '../components/risk/RiskFactorsList';
import VoiceAuthenticityCard from '../components/voice-analysis/VoiceAuthenticityCard';
import SpeakerConsistencyCard from '../components/voice-analysis/SpeakerConsistencyCard';

export default function CallSecurityPage() {
  return (
    <div className="space-y-6 pb-12">
      {/* Prominent Enforcement Banner */}
      <ActionDecisionBanner />

      {/* Main Call Intercept Console */}
      <CallInterface />

      {/* Synchronized Real-Time Analysis & Biometrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <VoiceAuthenticityCard />
        <SpeakerConsistencyCard />
      </div>

      {/* Risk Factors Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RiskAssessmentCard />
        <RiskFactorsList />
      </div>
    </div>
  );
}
