import { useState, useEffect, useRef } from 'react';

/**
 * Hook to analyze live audio stream using Web Audio API AnalyserNode
 * Produces frequency bin array and root-mean-square (RMS) energy for visualization
 */
export function useAudioAnalyzer(mediaStream, isMuted = false) {
  const [audioLevel, setAudioLevel] = useState(0);
  const [frequencyData, setFrequencyData] = useState(() => new Uint8Array(32));
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const sourceRef = useRef(null);
  const animationFrameRef = useRef(null);

  useEffect(() => {
    if (!mediaStream || isMuted) {
      setAudioLevel(0);
      setFrequencyData(new Uint8Array(32));
      return;
    }

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      const audioCtx = new AudioCtx();
      audioContextRef.current = audioCtx;

      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64; // Produces 32 frequency bins
      analyser.smoothingTimeConstant = 0.8;
      analyserRef.current = analyser;

      const source = audioCtx.createMediaStreamSource(mediaStream);
      source.connect(analyser);
      sourceRef.current = source;

      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      const updateAnalysis = () => {
        if (!analyserRef.current) return;
        analyserRef.current.getByteFrequencyData(dataArray);

        // Calculate average energy
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
          sum += dataArray[i];
        }
        const avg = sum / dataArray.length;
        const normalizedLevel = Math.min(100, Math.round((avg / 255) * 100));

        setAudioLevel(normalizedLevel);
        setFrequencyData(new Uint8Array(dataArray));

        animationFrameRef.current = requestAnimationFrame(updateAnalysis);
      };

      updateAnalysis();
    } catch (err) {
      console.warn('[VIGIL AudioAnalyzer] Failed to initialize Web Audio analyzer:', err);
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (sourceRef.current) {
        try {
          sourceRef.current.disconnect();
        } catch (e) {}
      }
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        try {
          audioContextRef.current.close();
        } catch (e) {}
      }
    };
  }, [mediaStream, isMuted]);

  return {
    audioLevel,
    frequencyData,
  };
}
