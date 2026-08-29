/**
 * ============================================================================
 * [DEV MOCK SIMULATION ENGINE - NOT PRODUCTION AI DETECTION]
 * ============================================================================
 * This module provides isolated mock streams and simulation scenarios for
 * frontend development and demonstration when the live FastAPI/AI voice
 * backend is offline or during testing.
 *
 * DO NOT mix this with production API services.
 * All data produced here is marked with `isMock: true` and `adapter: "DEV_SIMULATION"`.
 * ============================================================================
 */

import { RISK_LEVELS, ACTION_DECISIONS, KILLER_DEMO_SCENARIO } from '../utils/constants';

export class MockAnalysisEngine {
  constructor() {
    this.interval = null;
    this.currentStep = 0;
    this.subscribers = new Set();
    this.activeScenario = null;
  }

  subscribe(callback) {
    this.subscribers.add(callback);
    return () => this.subscribers.delete(callback);
  }

  _emit(event) {
    const payload = {
      ...event,
      isMock: true,
      engine: 'VIGIL_DEV_SIMULATOR',
      timestamp: new Date().toISOString(),
    };
    this.subscribers.forEach((cb) => cb(payload));
  }

  /**
   * Start normal baseline mock stream (Low Risk)
   */
  startNormalCallSimulation() {
    this.stop();
    this.activeScenario = 'NORMAL';
    this.currentStep = 0;

    this.interval = setInterval(() => {
      this.currentStep++;
      const voiceScore = Math.floor(88 + Math.random() * 8); // 88-96% authentic
      const speakerMatch = Math.floor(91 + Math.random() * 7); // 91-98% match
      const riskScore = Math.floor(8 + Math.random() * 12); // Low risk 8-20

      this._emit({
        type: 'voice_analysis',
        riskLevel: RISK_LEVELS.LOW,
        riskScore: riskScore,
        action: ACTION_DECISIONS.ALLOW,
        voiceAuthenticityScore: voiceScore,
        speakerConsistencyScore: speakerMatch,
        contextRiskScore: 10,
        reasons: ['Natural acoustic timbre verified', 'Voice biometric matches enrolled profile (Δ < 4%)'],
        metrics: {
          pitchJitter: (0.012 + Math.random() * 0.005).toFixed(3),
          spectralFlatness: (0.15 + Math.random() * 0.04).toFixed(3),
          latencyMs: Math.floor(45 + Math.random() * 15),
          audioEnergy: (0.6 + Math.random() * 0.3).toFixed(2),
        },
      });
    }, 1500);
  }

  /**
   * Start Killer Demo Simulation (CFO Urgency Wire Transfer Fraud)
   */
  startKillerDemoSimulation(onProgress = () => {}) {
    this.stop();
    this.activeScenario = 'KILLER_DEMO_CFO';
    this.currentStep = 0;

    const timeline = [
      {
        delay: 500,
        stepName: 'AUDIO_INIT',
        payload: {
          type: 'call_status',
          status: 'ACTIVE_INTERCEPT',
          claimedCaller: KILLER_DEMO_SCENARIO.caller.name,
          claimedRole: KILLER_DEMO_SCENARIO.caller.claimedRole,
          intent: 'Wire Transfer Initiation Request',
          riskLevel: RISK_LEVELS.LOW,
          riskScore: 24,
          action: ACTION_DECISIONS.ALLOW,
          reasons: ['Call stream established. Awaiting initial voice packets.'],
        },
      },
      {
        delay: 2000,
        stepName: 'VOICE_ANALYSIS_TRIGGER',
        payload: {
          type: 'voice_analysis',
          riskLevel: RISK_LEVELS.MEDIUM,
          riskScore: 58,
          action: ACTION_DECISIONS.VERIFY,
          voiceAuthenticityScore: 42,
          speakerConsistencyScore: 48,
          contextRiskScore: 72,
          reasons: [
            'Phonetic transition irregularities detected in synthetic vocal tract modeling',
            'Context Keyword Trigger: "Transfer ₹50 lakh immediately"',
          ],
          metrics: {
            pitchJitter: '0.089',
            spectralFlatness: '0.412',
            latencyMs: 62,
            audioEnergy: '0.78',
          },
        },
      },
      {
        delay: 4000,
        stepName: 'ANOMALY_ESCALATION',
        payload: {
          type: 'voice_analysis',
          riskLevel: RISK_LEVELS.HIGH,
          riskScore: KILLER_DEMO_SCENARIO.simulatedRiskScore,
          action: ACTION_DECISIONS.BLOCK,
          voiceAuthenticityScore: KILLER_DEMO_SCENARIO.voiceAuthenticityScore,
          speakerConsistencyScore: KILLER_DEMO_SCENARIO.speakerConsistencyScore,
          contextRiskScore: KILLER_DEMO_SCENARIO.contextRiskScore,
          reasons: KILLER_DEMO_SCENARIO.reasons,
          metrics: {
            pitchJitter: '0.142',
            spectralFlatness: '0.784',
            latencyMs: 78,
            audioEnergy: '0.85',
          },
        },
      },
      {
        delay: 6000,
        stepName: 'ENFORCEMENT_LOCK',
        payload: {
          type: 'risk_enforcement',
          riskLevel: RISK_LEVELS.HIGH,
          riskScore: 94,
          action: ACTION_DECISIONS.BLOCK,
          verificationStatus: 'REQUIRED',
          incidentCreated: true,
          incidentId: KILLER_DEMO_SCENARIO.id,
          reasons: [
            'CRITICAL: Deepfake voice synthesis confirmed with high neural confidence',
            'CRITICAL: Target wire transfer of ₹50,00,000 intercepted and locked',
            'Enforcing immediate protocol: BLOCK & REQUIRE SECONDARY OUT-OF-BAND VERIFICATION',
          ],
        },
      },
    ];

    let cumulativeDelay = 0;
    timeline.forEach((step) => {
      cumulativeDelay += step.delay;
      setTimeout(() => {
        if (this.activeScenario === 'KILLER_DEMO_CFO') {
          this._emit(step.payload);
          onProgress(step.stepName);
        }
      }, cumulativeDelay);
    });
  }

  stop() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
    this.activeScenario = null;
  }
}

export const mockAnalysisEngine = new MockAnalysisEngine();
