/**
 * VIGIL REST API Service Layer
 * Interfaces with FastAPI backend. Centralized endpoint management using VITE_API_BASE_URL.
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      'X-Vigil-Client': 'VIGIL-WebRTC-SOC/1.0',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    if (!response.ok) {
      const errorBody = await response.json().catch(() => ({ message: response.statusText }));
      throw new Error(errorBody.message || `HTTP ${response.status}: ${response.statusText}`);
    }
    return await response.json();
  } catch (err) {
    console.warn(`[VIGIL API] Request to ${endpoint} failed:`, err.message);
    throw err;
  }
}

export const vigilApi = {
  /**
   * Start a new voice call session with backend signaling
   */
  startCall: async (callerData) => {
    return request('/call/start', {
      method: 'POST',
      body: JSON.stringify({
        callerId: callerData.id,
        callerName: callerData.name,
        claimedRole: callerData.claimedRole,
        phone: callerData.phone,
        timestamp: new Date().toISOString(),
      }),
    });
  },

  /**
   * Terminate active voice call session
   */
  endCall: async (callId, reason = 'NORMAL_HANGUP') => {
    return request('/call/end', {
      method: 'POST',
      body: JSON.stringify({ callId, reason, timestamp: new Date().toISOString() }),
    });
  },

  /**
   * Send audio chunk / metadata for offline or periodic analysis
   */
  submitAudioChunk: async (callId, audioBlob) => {
    const formData = new FormData();
    formData.append('call_id', callId);
    formData.append('audio_file', audioBlob);

    const url = `${API_BASE_URL}/analysis/audio`;
    const response = await fetch(url, {
      method: 'POST',
      body: formData,
    });
    if (!response.ok) {
      throw new Error(`Audio submission failed: ${response.statusText}`);
    }
    return await response.json();
  },

  /**
   * Retrieve risk score and anomaly metrics for a given call
   */
  getRiskAssessment: async (callId) => {
    return request(`/risk/${encodeURIComponent(callId)}`);
  },

  /**
   * Submit secondary verification challenge response
   */
  submitVerification: async (callId, method, responsePayload) => {
    return request('/verification', {
      method: 'POST',
      body: JSON.stringify({
        callId,
        method,
        responsePayload,
        timestamp: new Date().toISOString(),
      }),
    });
  },

  /**
   * Retrieve structured incident dossier
   */
  getIncidentReport: async (incidentId) => {
    return request(`/incident/${encodeURIComponent(incidentId)}`);
  },

  /**
   * Health check endpoint for backend readiness indicator
   */
  checkHealth: async () => {
    return request('/health');
  },
};
