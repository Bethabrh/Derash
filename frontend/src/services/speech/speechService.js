import { apiClient } from '../api/apiClient';
import { transcribeWithMock } from './mockSpeechProvider';

export const SPEECH_PROVIDERS = {
  MOCK: 'mock',
  BACKEND: 'backend',
};

const ACTIVE_PROVIDER = (
  import.meta.env.VITE_SPEECH_PROVIDER || SPEECH_PROVIDERS.MOCK
).toLowerCase();

export function getSpeechServiceConfig() {
  return {
    provider: ACTIVE_PROVIDER,
    isMockMode: ACTIVE_PROVIDER === SPEECH_PROVIDERS.MOCK,
    apiBaseUrl: apiClient.baseUrl,
  };
}

async function transcribeWithBackend(audioBlob) {
  if (!audioBlob || audioBlob.size === 0) {
    const error = new Error('The recording was empty.');
    error.code = 'EMPTY_RECORDING';
    throw error;
  }

  const extension = audioBlob.type.includes('mp4')
    ? 'm4a'
    : audioBlob.type.includes('ogg')
      ? 'ogg'
      : 'webm';

  const formData = new FormData();
  formData.append('file', audioBlob, `derash-recording.${extension}`);

  const response = await apiClient.postFormData('/speech/transcribe', formData, {
    timeoutMs: 90000,
  });

  return {
    transcript: response.transcript || '',
    provider: response.provider || SPEECH_PROVIDERS.BACKEND,
    isMock: Boolean(response.is_mock),
    language: response.language || 'am',
    audioSizeBytes: audioBlob.size,
    noticeKey: response.is_mock ? 'mockNotice' : '',
  };
}

/**
 * Modular speech transcription entry point.
 * Switch between mock and future FastAPI-backed Amharic ASR via VITE_SPEECH_PROVIDER.
 */
export async function transcribeAudio(audioBlob, options = {}) {
  if (ACTIVE_PROVIDER === SPEECH_PROVIDERS.BACKEND) {
    return transcribeWithBackend(audioBlob);
  }

  return transcribeWithMock(audioBlob, options);
}
