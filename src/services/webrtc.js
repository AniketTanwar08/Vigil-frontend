/**
 * WebRTC Configuration and Peer Connection Helpers
 * Interacts with browser standard RTCPeerConnection and MediaStream APIs.
 */

const DEFAULT_STUN_SERVERS = [
  'stun:stun.l.google.com:19302',
  'stun:stun1.l.google.com:19302'
];

export function getRTCConfiguration() {
  const envStun = import.meta.env.VITE_STUN_SERVERS;
  const stunUrls = envStun ? envStun.split(',').map(s => s.trim()) : DEFAULT_STUN_SERVERS;

  return {
    iceServers: [
      {
        urls: stunUrls
      }
    ],
    iceCandidatePoolSize: 10
  };
}

export function createPeerConnection(callbacks = {}) {
  const config = getRTCConfiguration();
  const pc = new RTCPeerConnection(config);

  if (callbacks.onIceCandidate) {
    pc.onicecandidate = (event) => {
      callbacks.onIceCandidate(event.candidate);
    };
  }

  if (callbacks.onConnectionStateChange) {
    pc.onconnectionstatechange = () => {
      callbacks.onConnectionStateChange(pc.connectionState);
    };
  }

  if (callbacks.onIceConnectionStateChange) {
    pc.oniceconnectionstatechange = () => {
      callbacks.onIceConnectionStateChange(pc.iceConnectionState);
    };
  }

  if (callbacks.onTrack) {
    pc.ontrack = (event) => {
      callbacks.onTrack(event.streams[0], event.track);
    };
  }

  return pc;
}

export async function captureMicrophoneStream(constraints = { audio: true, video: false }) {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    throw new Error('getUserMedia is not supported by your browser.');
  }

  return await navigator.mediaDevices.getUserMedia(constraints);
}

export function stopMediaStream(stream) {
  if (!stream) return;
  stream.getTracks().forEach(track => {
    track.stop();
  });
}
