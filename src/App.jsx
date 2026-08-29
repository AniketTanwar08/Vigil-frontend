import React from 'react';
import { VigilProvider, useVigil } from './context/VigilContext';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import ThreatTicker from './components/layout/ThreatTicker';
import VerificationModal from './components/verification/VerificationModal';
import DashboardPage from './pages/DashboardPage';
import CallSecurityPage from './pages/CallSecurityPage';
import AnalysisPage from './pages/AnalysisPage';
import IncidentsPage from './pages/IncidentsPage';
import SettingsPage from './pages/SettingsPage';

function AppContent() {
  const { activeTab } = useVigil();

  return (
    <div className="min-h-screen bg-[#070b12] text-slate-100 flex flex-col font-sans">
      {/* Top Threat Radar Ticker */}
      <ThreatTicker />

      {/* Main Brand Navbar */}
      <Navbar />

      {/* Main Workspace Body: Sidebar + Active Page */}
      <div className="flex-1 flex overflow-hidden">
        {/* Navigation Sidebar */}
        <Sidebar />

        {/* Dynamic Page Container */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 cyber-grid">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'dashboard' && <DashboardPage />}
            {activeTab === 'call' && <CallSecurityPage />}
            {activeTab === 'analysis' && <AnalysisPage />}
            {activeTab === 'incidents' && <IncidentsPage />}
            {activeTab === 'settings' && <SettingsPage />}
          </div>
        </main>
      </div>

      {/* Secondary 2FA Identity Verification Modal */}
      <VerificationModal />
    </div>
  );
}

export default function App() {
  return (
    <VigilProvider>
      <AppContent />
    </VigilProvider>
  );
}
