export const RISK_LEVELS = {
  LOW: 'LOW',
  MEDIUM: 'MEDIUM',
  HIGH: 'HIGH',
  UNKNOWN: 'UNKNOWN'
};

export const ACTION_DECISIONS = {
  ALLOW: 'ALLOW',
  VERIFY: 'VERIFY',
  BLOCK: 'BLOCK'
};

export const CALL_STATES = {
  IDLE: 'IDLE',
  CONNECTING: 'CONNECTING',
  ACTIVE: 'ACTIVE',
  PAUSED: 'PAUSED',
  ENDED: 'ENDED',
  ERROR: 'ERROR'
};

export const WEBRTC_STATES = {
  NEW: 'new',
  CONNECTING: 'connecting',
  CONNECTED: 'connected',
  DISCONNECTED: 'disconnected',
  FAILED: 'failed',
  CLOSED: 'closed'
};

export const WEBSOCKET_STATES = {
  CONNECTING: 'CONNECTING',
  OPEN: 'CONNECTED',
  CLOSING: 'CLOSING',
  CLOSED: 'DISCONNECTED',
  ERROR: 'ERROR'
};

export const VERIFICATION_STATUS = {
  IDLE: 'IDLE',
  REQUIRED: 'REQUIRED',
  IN_PROGRESS: 'IN_PROGRESS',
  PASSED: 'PASSED',
  FAILED: 'FAILED'
};

export const DEFAULT_CALLER_PROFILES = [
  {
    id: 'caller-cfo',
    name: 'Vikram Mehta',
    claimedRole: 'Chief Financial Officer (CFO)',
    department: 'Executive Finance',
    phone: '+91 (022) 8492-4910',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    enrolledVoiceprint: true,
    enrolledVoiceId: 'VP-IND-CFO-0091',
    riskTierDefault: 'CRITICAL_ASSET'
  },
  {
    id: 'caller-hr',
    name: 'Priya Sharma',
    claimedRole: 'Head of People Operations',
    department: 'Human Resources',
    phone: '+91 (022) 4721-9983',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    enrolledVoiceprint: true,
    enrolledVoiceId: 'VP-IND-HR-0044',
    riskTierDefault: 'STANDARD_USER'
  },
  {
    id: 'caller-unknown',
    name: 'External Contractor',
    claimedRole: 'Cloud Infrastructure Vendor',
    department: 'DevOps / AWS Support',
    phone: '+1 (415) 890-2134',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    enrolledVoiceprint: false,
    enrolledVoiceId: 'UNREGISTERED',
    riskTierDefault: 'UNVERIFIED'
  }
];

export const KILLER_DEMO_SCENARIO = {
  id: 'INC-DEMO-2026-089',
  title: 'Urgent Wire Transfer Fraud Attempt',
  caller: DEFAULT_CALLER_PROFILES[0],
  spokenPhrase: "I'm the CFO. Transfer ₹50 lakh immediately to the urgent escrow vendor account.",
  requestedAmount: '₹50,00,000 (INR 50 Lakhs)',
  targetAccount: 'HDFC-ESC-9081237890 (Unverified Private Benificiary)',
  simulatedRiskScore: 89,
  simulatedRiskLevel: RISK_LEVELS.HIGH,
  simulatedAction: ACTION_DECISIONS.BLOCK,
  reasons: [
    'Synthetic voice spectral artifacts detected in 2.4kHz - 4.1kHz range',
    'Voice biometric delta mismatch (Δ = 43.8% deviation from enrolled CFO voiceprint VP-IND-CFO-0091)',
    'Abnormal pitch jitter and unnatural prosody discontinuity',
    'High-risk financial intent keyword signature ("Transfer immediately", "₹50 lakh")'
  ],
  speakerConsistencyScore: 28, // Low match (28/100)
  voiceAuthenticityScore: 14, // High synthetic probability (14% authentic)
  contextRiskScore: 95 // Extremely high context risk
};
