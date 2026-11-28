/**
 * Development mock speech recognition provider.
 *
 * IMPORTANT:
 * This does NOT perform real speech recognition. It simulates an ASR response
 * with a short delay so the full Derash user journey can be developed and tested
 * before an open-source Amharic ASR API is connected via FastAPI.
 */

export const MOCK_TRANSCRIPT_PRESETS = [
  {
    id: 'severe-bleeding',
    labelAm: 'ናሙና 1፡ ከባድ ደም መፍሰስ',
    transcript: 'እግሩ በስለት ተቆርጦ ከባድ ደም መፍሰስ አለ፣ ደሙ አላቆምም አለ።',
  },
  {
    id: 'burns',
    labelAm: 'ናሙና 2፡ ቃጠሎ',
    transcript: 'በፈላ ውሃ እጁ በጣም ተቃጥሏል እና እያመመው ነው።',
  },
  {
    id: 'choking',
    labelAm: 'ናሙና 3፡ መታነቅ',
    transcript: 'ምግብ ጉሮሮው ላይ ቆሞ ታንቋል፣ መተንፈስ አቅቶታል።',
  },
  {
    id: 'seizures',
    labelAm: 'ናሙና 4፡ የሚጥል ህመም / መንቀጥቀጥ',
    transcript: 'ሰውነቱ በድንገት እየተንቀጠቀጠ ነው እና ራሱን ሳተ።',
  },
  {
    id: 'unmatched',
    labelAm: 'ናሙና 5፡ ያልተለየ ሁኔታ (ለሙከራ)',
    transcript: 'ትንሽ ራስ ምታት እና የሆድ ህመም ይሰማኛል።',
  },
];

function wait(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export async function transcribeWithMock(audioBlob, options = {}) {
  const { presetId = 'severe-bleeding', simulatedDelayMs = 950 } = options;

  if (!audioBlob || audioBlob.size === 0) {
    throw new Error('የተቀዳው ድምጽ ባዶ ስለሆነ መተርጎም አልተቻለም። እባክዎ እንደገና ይቅዱ።');
  }

  await wait(simulatedDelayMs);

  const selectedPreset =
    MOCK_TRANSCRIPT_PRESETS.find((item) => item.id === presetId) ||
    MOCK_TRANSCRIPT_PRESETS[0];

  return {
    transcript: selectedPreset.transcript,
    provider: 'mock',
    isMock: true,
    language: 'am',
    audioSizeBytes: audioBlob.size,
    noticeAm:
      'ይህ ጽሑፍ የሙከራ ማስመሰያ (Mock Mode) ውጤት ነው እንጂ እውነተኛ የአማርኛ የድምጽ መለያ API አይደለም። ጽሑፉን ከታች ማስተካከል ይችላሉ።',
  };
}
