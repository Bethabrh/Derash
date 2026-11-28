/**
 * Development mock speech recognition provider.
 *
 * This does NOT perform speech recognition. It returns a sample transcript after
 * a short delay so the confirmation flow can be tested before an open speech
 * API is connected through the backend.
 */

export const MOCK_TRANSCRIPT_PRESETS = [
  {
    id: 'severe-bleeding',
    label: { en: 'Sample: severe bleeding', am: 'ናሙና፡ ከባድ ደም መፍሰስ' },
    transcript: {
      en: 'There is heavy bleeding from the leg and it will not stop.',
      am: 'እግሩ በስለት ተቆርጦ ከባድ ደም መፍሰስ አለ፣ ደሙ አላቆምም።',
    },
  },
  {
    id: 'burns',
    label: { en: 'Sample: burn', am: 'ናሙና፡ ቃጠሎ' },
    transcript: {
      en: 'Boiling water burned his hand and it is very painful.',
      am: 'በፈላ ውሃ እጁ በጣም ተቃጥሏል እና እያመመው ነው።',
    },
  },
  {
    id: 'choking',
    label: { en: 'Sample: choking', am: 'ናሙና፡ መታነቅ' },
    transcript: {
      en: 'Food is stuck and he is choking. He cannot breathe.',
      am: 'ምግብ ጉሮሮው ላይ ቆሞ ታንቋል፣ መተንፈስ አቅቶታል።',
    },
  },
  {
    id: 'seizures',
    label: { en: 'Sample: seizure', am: 'ናሙና፡ መንቀጥቀጥ' },
    transcript: {
      en: 'She is having a seizure and her body is shaking.',
      am: 'ሰውነቷ በድንገት እየተንቀጠቀጠ ነው እና ራሷን ሳተች።',
    },
  },
  {
    id: 'unmatched',
    label: { en: 'Sample: no category match', am: 'ናሙና፡ ያልተዛመደ ሁኔታ' },
    transcript: {
      en: 'I have a mild headache and a stomachache.',
      am: 'ትንሽ ራስ ምታት እና የሆድ ህመም ይሰማኛል።',
    },
  },
];

function wait(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export async function transcribeWithMock(audioBlob, options = {}) {
  const { presetId = 'severe-bleeding', language = 'en', simulatedDelayMs = 900 } = options;

  if (!audioBlob || audioBlob.size === 0) {
    const error = new Error('The recording was empty.');
    error.code = 'EMPTY_RECORDING';
    throw error;
  }

  await wait(simulatedDelayMs);

  const selectedPreset =
    MOCK_TRANSCRIPT_PRESETS.find((item) => item.id === presetId) ||
    MOCK_TRANSCRIPT_PRESETS[0];

  const transcript =
    selectedPreset.transcript[language] || selectedPreset.transcript.en;

  return {
    transcript,
    provider: 'mock',
    isMock: true,
    language,
    audioSizeBytes: audioBlob.size,
    noticeKey: 'mockNotice',
  };
}
