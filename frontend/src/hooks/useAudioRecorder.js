import { useCallback, useEffect, useRef, useState } from 'react';
import {
  createAudioRecorder,
  isAudioRecordingSupported,
} from '../services/speech/audioRecorder';

export const RECORDING_STATUS = {
  IDLE: 'idle',
  REQUESTING: 'requesting',
  RECORDING: 'recording',
  RECORDED: 'recorded',
  ERROR: 'error',
};

export function useAudioRecorder() {
  const [status, setStatus] = useState(RECORDING_STATUS.IDLE);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [recordingData, setRecordingData] = useState(null);
  const [audioUrl, setAudioUrl] = useState('');
  const [error, setError] = useState(null);

  const recorderRef = useRef(null);
  const timerRef = useRef(null);
  const audioUrlRef = useRef('');

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const revokeCurrentAudioUrl = useCallback(() => {
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = '';
      setAudioUrl('');
    }
  }, []);

  useEffect(() => {
    return () => {
      clearTimer();
      revokeCurrentAudioUrl();
      if (recorderRef.current) {
        recorderRef.current.cancel();
      }
    };
  }, [clearTimer, revokeCurrentAudioUrl]);

  const startRecording = useCallback(async () => {
    clearTimer();
    revokeCurrentAudioUrl();
    setRecordingData(null);
    setError(null);
    setElapsedSeconds(0);
    setStatus(RECORDING_STATUS.REQUESTING);

    const recorder = createAudioRecorder();
    recorderRef.current = recorder;

    try {
      await recorder.start();
      setStatus(RECORDING_STATUS.RECORDING);
      timerRef.current = window.setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    } catch (err) {
      setStatus(RECORDING_STATUS.ERROR);
      setError(err);
    }
  }, [clearTimer, revokeCurrentAudioUrl]);

  const stopRecording = useCallback(async () => {
    clearTimer();
    if (!recorderRef.current) {
      return;
    }

    try {
      const result = await recorderRef.current.stop();
      const url = URL.createObjectURL(result.blob);
      audioUrlRef.current = url;
      setAudioUrl(url);
      setRecordingData(result);
      setStatus(RECORDING_STATUS.RECORDED);
    } catch (err) {
      setStatus(RECORDING_STATUS.ERROR);
      setError(err);
    }
  }, [clearTimer]);

  const resetRecording = useCallback(() => {
    clearTimer();
    revokeCurrentAudioUrl();
    if (recorderRef.current) {
      recorderRef.current.cancel();
      recorderRef.current = null;
    }
    setRecordingData(null);
    setElapsedSeconds(0);
    setError(null);
    setStatus(RECORDING_STATUS.IDLE);
  }, [clearTimer, revokeCurrentAudioUrl]);

  return {
    isSupported: isAudioRecordingSupported(),
    status,
    elapsedSeconds,
    recordingData,
    audioUrl,
    error,
    startRecording,
    stopRecording,
    resetRecording,
  };
}
