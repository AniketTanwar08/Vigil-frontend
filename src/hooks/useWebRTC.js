import { useState, useRef, useCallback, useEffect } from 'react';
import { createPeerConnection, captureMicrophoneStream, stopMediaStream } from '../services/webrtc';
import { WEBRTC_STATES, CALL_STATES } from '../utils/constants';

export function useWebRTC() {
  const [callState, setCallState] = useState(CALL_STATES.IDLE);
  const [connectionState, setConnectionState] = useState(WEBRTC_STATES.NEW);
  const [iceState, setIceState] = useState('new');
  const [isMuted, setIsMuted] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [mediaStream, setMediaStream] = useState(null);
  const [callDuration, setCallDuration] = useState(0);

  const pcRef = useRef(null);
  const streamRef = useRef(null);
  const durationTimerRef = useRef(null);

  // Call duration counter
  useEffect(() => {
    if (callState === CALL_STATES.ACTIVE) {
      durationTimerRef.current = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    } else {
      if (durationTimerRef.current) {
        clearInterval(durationTimerRef.current);
        durationTimerRef.current = null;
      }
      if (callState === CALL_STATES.IDLE) {
        setCallDuration(0);
      }
    }
    return () => {
      if (durationTimerRef.current) {
        clearInterval(durationTimerRef.current);
      }
    };
  }, [callState]);

  /**
   * Start a voice call session with real getUserMedia and RTCPeerConnection
   */
  const startCall = useCallback(async (options = {}) => {
    try {
      setErrorMessage(null);
      setCallState(CALL_STATES.CONNECTING);
      setConnectionState(WEBRTC_STATES.CONNECTING);

      // 1. Capture user microphone
      const stream = await captureMicrophoneStream({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
        video: false,
      });

      streamRef.current = stream;
      setMediaStream(stream);

      // 2. Initialize RTCPeerConnection
      const pc = createPeerConnection({
        onConnectionStateChange: (state) => {
          setConnectionState(state);
          if (state === 'failed') {
            setErrorMessage('WebRTC peer connection failed. Check network or STUN availability.');
          }
        },
        onIceConnectionStateChange: (state) => {
          setIceState(state);
        },
        onIceCandidate: (candidate) => {
          if (candidate && options.onIceCandidate) {
            options.onIceCandidate(candidate);
          }
        },
        onTrack: (remoteStream) => {
          if (options.onRemoteStream) {
            options.onRemoteStream(remoteStream);
          }
        },
      });

      pcRef.current = pc;

      // 3. Attach local audio tracks to peer connection
      stream.getAudioTracks().forEach((track) => {
        pc.addTrack(track, stream);
      });

      // 4. Create standard SDP Offer for local signaling preparation
      const offer = await pc.createOffer({
        offerToReceiveAudio: true,
        offerToReceiveVideo: false,
      });
      await pc.setLocalDescription(offer);

      setCallState(CALL_STATES.ACTIVE);
      setConnectionState(WEBRTC_STATES.CONNECTED);
      setIsMuted(false);

      return {
        stream,
        peerConnection: pc,
        localDescription: offer,
      };
    } catch (err) {
      console.error('[VIGIL WebRTC] Error initializing call:', err);
      let userFriendlyErr = 'Microphone capture or WebRTC initialization failed.';
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        userFriendlyErr = 'Microphone permission was denied. Please allow microphone access in your browser.';
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        userFriendlyErr = 'No microphone device found on your system.';
      } else if (err.message) {
        userFriendlyErr = err.message;
      }

      setErrorMessage(userFriendlyErr);
      setCallState(CALL_STATES.ERROR);
      setConnectionState(WEBRTC_STATES.FAILED);
      cleanup();
      throw new Error(userFriendlyErr);
    }
  }, []);

  /**
   * Toggle microphone mute / unmute on the active audio track
   */
  const toggleMute = useCallback(() => {
    if (streamRef.current) {
      const audioTracks = streamRef.current.getAudioTracks();
      if (audioTracks.length > 0) {
        const nextMuted = !isMuted;
        audioTracks.forEach((track) => {
          track.enabled = !nextMuted;
        });
        setIsMuted(nextMuted);
      }
    }
  }, [isMuted]);

  /**
   * Terminate active call and release all media devices
   */
  const endCall = useCallback(() => {
    cleanup();
    setCallState(CALL_STATES.ENDED);
    setConnectionState(WEBRTC_STATES.CLOSED);
  }, []);

  /**
   * Reset call state to idle
   */
  const resetCall = useCallback(() => {
    cleanup();
    setCallState(CALL_STATES.IDLE);
    setConnectionState(WEBRTC_STATES.NEW);
    setErrorMessage(null);
    setCallDuration(0);
  }, []);

  const cleanup = () => {
    if (streamRef.current) {
      stopMediaStream(streamRef.current);
      streamRef.current = null;
    }
    if (pcRef.current) {
      pcRef.current.close();
      pcRef.current = null;
    }
    setMediaStream(null);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      cleanup();
      if (durationTimerRef.current) {
        clearInterval(durationTimerRef.current);
      }
    };
  }, []);

  return {
    callState,
    connectionState,
    iceState,
    isMuted,
    errorMessage,
    mediaStream,
    callDuration,
    startCall,
    endCall,
    toggleMute,
    resetCall,
  };
}
