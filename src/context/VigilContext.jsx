import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useWebRTC } from '../hooks/useWebRTC';
import { useWebSocket } from '../hooks/useWebSocket';
import { mockAnalysisEngine } from '../services/mockAnalysis';
import { 
  RISK_LEVELS, 
  ACTION_DECISIONS, 
  CALL_STATES, 
  VERIFICATION_STATUS,
  DEFAULT_CALLER_PROFILES,
  KILLER_DEMO_SCENARIO
} from '../utils/constants';

const VigilContext = createContext(null);

export function VigilProvider({ children }) {
  // Navigation
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'call' | 'analysis' | 'incidents' | 'settings'

  // Selected Caller Profile for Interception Simulation
  const [activeCaller, setActiveCaller] = useState(DEFAULT_CALLER_PROFILES[0]);

  // Voice & Security Risk State Model
  const [overallRisk, setOverallRisk] = useState(RISK_LEVELS.LOW);
  const [riskScore, setRiskScore] = useState(12);
  const [actionState, setActionState] = useState(ACTION_DECISIONS.ALLOW);
  const [riskReasons, setRiskReasons] = useState(['Baseline voice check initialized', 'Natural speech prosody detected']);
  
  const [voiceAuthenticity, setVoiceAuthenticity] = useState(94); // 0 - 100 (94% authentic)
  const [speakerConsistency, setSpeakerConsistency] = useState(96); // 0 - 100 (96% match)
  const [contextRisk, setContextRisk] = useState(15); // 0 - 100
  
  const [acousticMetrics, setAcousticMetrics] = useState({
    pitchJitter: '0.014',
    spectralFlatness: '0.182',
    latencyMs: 42,
    audioEnergy: '0.64'
  });

  // Secondary Verification State
  const [verificationState, setVerificationState] = useState(VERIFICATION_STATUS.IDLE);
  const [isVerificationModalOpen, setIsVerificationModalOpen] = useState(false);
  const [verificationMessage, setVerificationMessage] = useState('');

  // Incidents Dossier Collection
  const [incidents, setIncidents] = useState([
    {
      id: 'INC-2026-0812-001',
      timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
      callerName: 'Robert Lang (Vendor Rep)',
      claimedRole: 'Billing Ops',
      riskLevel: RISK_LEVELS.LOW,
      riskScore: 16,
      action: ACTION_DECISIONS.ALLOW,
      reasons: ['Natural harmonic profile verified', 'Voiceprint biometric delta within tolerance (< 3%)'],
      verificationResult: 'NOT_REQUIRED'
    },
    {
      id: 'INC-2026-0812-002',
      timestamp: new Date(Date.now() - 3600000 * 5).toISOString(),
      callerName: 'Unknown External SIP',
      claimedRole: 'IT Admin Dispatch',
      riskLevel: RISK_LEVELS.MEDIUM,
      riskScore: 62,
      action: ACTION_DECISIONS.VERIFY,
      reasons: ['Unenrolled caller voiceprint', 'Elevated credential reset intent detected'],
      verificationResult: 'PASSED'
    }
  ]);

  const [activeIncidentReport, setActiveIncidentReport] = useState(null);

  // Dev Mock Engine & Adapter State
  const [isDevMockActive, setIsDevMockActive] = useState(true);
  const [mockScenarioStep, setMockScenarioStep] = useState(null);
  const [liveTranscript, setLiveTranscript] = useState('');

  // 1. Real WebRTC Hook
  const webrtc = useWebRTC();

  // 2. Real WebSocket Hook
  const handleWebSocketMessage = useCallback((event) => {
    console.log('[VIGIL Context] Received WS event:', event);

    if (event.type === 'voice_analysis') {
      if (event.riskLevel) setOverallRisk(event.riskLevel);
      if (event.riskScore !== undefined) setRiskScore(event.riskScore);
      if (event.action) setActionState(event.action);
      if (event.reasons) setRiskReasons(event.reasons);
      if (event.voiceAuthenticityScore !== undefined) setVoiceAuthenticity(event.voiceAuthenticityScore);
      if (event.speakerConsistencyScore !== undefined) setSpeakerConsistency(event.speakerConsistencyScore);
      if (event.contextRiskScore !== undefined) setContextRisk(event.contextRiskScore);
      if (event.metrics) setAcousticMetrics(event.metrics);
    } else if (event.type === 'risk_enforcement') {
      if (event.action) setActionState(event.action);
      if (event.riskLevel) setOverallRisk(event.riskLevel);
      if (event.verificationStatus) setVerificationState(event.verificationStatus);
    }
  }, []);

  const websocket = useWebSocket(handleWebSocketMessage);

  // Subscribe to Mock Analysis Engine when in DEV mode and call is active
  useEffect(() => {
    const unsubscribe = mockAnalysisEngine.subscribe((event) => {
      handleWebSocketMessage(event);
    });
    return () => unsubscribe();
  }, [handleWebSocketMessage]);

  /**
   * Start a Live Voice Call Intercept
   */
  const handleStartCall = async (caller = activeCaller) => {
    setActiveCaller(caller);
    setLiveTranscript('');
    try {
      await webrtc.startCall();
      setActiveTab('call');

      // If mock engine is enabled and backend WS is offline, start dev simulation
      if (isDevMockActive && !websocket.isConnected) {
        mockAnalysisEngine.startNormalCallSimulation();
      }
    } catch (err) {
      console.error('[VIGIL Context] Start call failed:', err);
    }
  };

  /**
   * End Active Call
   */
  const handleEndCall = () => {
    webrtc.endCall();
    mockAnalysisEngine.stop();
    setMockScenarioStep(null);
  };

  /**
   * Trigger the Killer Demo CFO Fraud Scenario
   */
  const runKillerDemo = async () => {
    // 1. Set Caller to CFO Vikram Mehta
    setActiveCaller(KILLER_DEMO_SCENARIO.caller);
    setActiveTab('call');
    setLiveTranscript(KILLER_DEMO_SCENARIO.spokenPhrase);

    // 2. Start real WebRTC capture if possible, or start mock call intercept
    try {
      await webrtc.startCall();
    } catch (e) {
      console.warn('[VIGIL Demo] Real mic not granted; running simulation on virtual channel:', e.message);
    }

    // 3. Trigger scripted step-by-step CFO wire fraud simulation
    setMockScenarioStep('INITIALIZING_VOICE_STREAM');
    mockAnalysisEngine.startKillerDemoSimulation((step) => {
      setMockScenarioStep(step);
      if (step === 'ENFORCEMENT_LOCK') {
        setIsVerificationModalOpen(true);
        setVerificationState(VERIFICATION_STATUS.REQUIRED);
        setVerificationMessage('HIGH RISK DETECTED: Synthetic voice artifacts & CFO voiceprint delta mismatch. Secondary identity verification required.');
        
        // Auto-log incident
        const newIncident = {
          id: KILLER_DEMO_SCENARIO.id,
          timestamp: new Date().toISOString(),
          callerName: KILLER_DEMO_SCENARIO.caller.name,
          claimedRole: KILLER_DEMO_SCENARIO.caller.claimedRole,
          riskLevel: RISK_LEVELS.HIGH,
          riskScore: KILLER_DEMO_SCENARIO.simulatedRiskScore,
          action: ACTION_DECISIONS.BLOCK,
          reasons: KILLER_DEMO_SCENARIO.reasons,
          verificationResult: 'FAILED_OUT_OF_BAND',
          transcript: KILLER_DEMO_SCENARIO.spokenPhrase,
          requestedAmount: KILLER_DEMO_SCENARIO.requestedAmount,
          targetAccount: KILLER_DEMO_SCENARIO.targetAccount
        };
        setIncidents(prev => [newIncident, ...prev]);
        setActiveIncidentReport(newIncident);
      }
    });
  };

  /**
   * Reset all risk metrics back to baseline
   */
  const resetSecurityState = () => {
    setOverallRisk(RISK_LEVELS.LOW);
    setRiskScore(12);
    setActionState(ACTION_DECISIONS.ALLOW);
    setRiskReasons(['Baseline voice check initialized', 'Natural speech prosody detected']);
    setVoiceAuthenticity(94);
    setSpeakerConsistency(96);
    setContextRisk(15);
    setVerificationState(VERIFICATION_STATUS.IDLE);
    setIsVerificationModalOpen(false);
    setLiveTranscript('');
    mockAnalysisEngine.stop();
  };

  /**
   * Complete Verification Attempt
   */
  const completeVerification = (passed = false) => {
    if (passed) {
      setVerificationState(VERIFICATION_STATUS.PASSED);
      setActionState(ACTION_DECISIONS.ALLOW);
      setOverallRisk(RISK_LEVELS.LOW);
      setRiskScore(22);
      setRiskReasons(['Secondary out-of-band challenge verified successfully']);
      setIsVerificationModalOpen(false);
    } else {
      setVerificationState(VERIFICATION_STATUS.FAILED);
      setActionState(ACTION_DECISIONS.BLOCK);
      setOverallRisk(RISK_LEVELS.HIGH);
      setRiskScore(98);
      setRiskReasons(prev => ['VERIFICATION FAILED: Voice and challenge mismatch', ...prev]);
      setIsVerificationModalOpen(false);
    }
  };

  return (
    <VigilContext.Provider
      value={{
        // Navigation
        activeTab,
        setActiveTab,
        
        // Caller Profiles
        activeCaller,
        setActiveCaller,
        callerProfiles: DEFAULT_CALLER_PROFILES,

        // Real-Time WebRTC
        webrtc,

        // Real-Time WebSocket
        websocket,

        // Core Risk & Analysis State
        overallRisk,
        riskScore,
        actionState,
        riskReasons,
        voiceAuthenticity,
        speakerConsistency,
        contextRisk,
        acousticMetrics,

        // Verification
        verificationState,
        isVerificationModalOpen,
        setIsVerificationModalOpen,
        verificationMessage,
        completeVerification,

        // Incidents
        incidents,
        activeIncidentReport,
        setActiveIncidentReport,

        // Demo & Dev Tools
        isDevMockActive,
        setIsDevMockActive,
        mockScenarioStep,
        liveTranscript,
        runKillerDemo,
        resetSecurityState,
        handleStartCall,
        handleEndCall,
      }}
    >
      {children}
    </VigilContext.Provider>
  );
}

export function useVigil() {
  const context = useContext(VigilContext);
  if (!context) {
    throw new Error('useVigil must be used within a VigilProvider');
  }
  return context;
}
