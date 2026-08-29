import React from 'react';
import StatCards from '../components/dashboard/StatCards';
import ActiveCallsList from '../components/dashboard/ActiveCallsList';
import ThreatFeed from '../components/dashboard/ThreatFeed';
import SystemHealth from '../components/dashboard/SystemHealth';
import KillerDemoRunner from '../components/demo/KillerDemoRunner';
import ActionDecisionBanner from '../components/risk/ActionDecisionBanner';
import { useVigil } from '../context/VigilContext';

export default function DashboardPage() {
  const { webrtc } = useVigil();

  return (
    <div className="space-y-6 pb-12">
      {/* High-Level Enforcement Status Banner */}
      <ActionDecisionBanner />

      {/* Interactive Killer Demo Callout */}
      <KillerDemoRunner />

      {/* SOC KPI Cards */}
      <StatCards />

      {/* Main Grid: Telephony Endpoints & Threat Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ActiveCallsList />
        <ThreatFeed />
      </div>

      {/* System Subsystems & Backend Health */}
      <SystemHealth />
    </div>
  );
}
