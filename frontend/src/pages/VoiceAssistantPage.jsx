import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle,
  Clock,
  Edit2,
  Loader2,
  Mic,
  MicOff,
  RotateCcw,
  Send,
  Sliders,
  Square,
} from 'lucide-react';
import { CategoryIcon } from '../components/CategoryIcon';
import { SafetyNoticeBanner } from '../components/SafetyNoticeBanner';
import { WaveformIndicator } from '../components/WaveformIndicator';
import {
  EMERGENCY_CATEGORIES,
  EMERGENCY_CATEGORY_MAP,
} from '../data/emergencyCategories';
import {
  RECORDING_STATUS,
  useAudioRecorder,
} from '../hooks/useAudioRecorder';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { matchEmergencyCategory } from '../services/emergencyMatcher';
import { MOCK_TRANSCRIPT_PRESETS } from '../services/speech/mockSpeechProvider';
import {
  getSpeechServiceConfig,
  transcribeAudio,
} from '../services/speech/speechService';

function formatElapsedTime(totalSeconds) {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
}

export function VoiceAssistantPage() {
  useDocumentTitle('የድምጽ እርዳታ');
  const navigate = useNavigate();
  const speechConfig = getSpeechServiceConfig();

  const {
    isSupported,
    status,
    elapsedSeconds,
    recordingData,
    audioUrl,
    error: recorderError,
    startRecording,
    stopRecording,
    resetRecording,
  } = useAudioRecorder();

  const [mockPresetId, setMockPresetId] = useState(MOCK_TRANSCRIPT_PRESETS[0].id);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [transcriptionError, setTranscriptionError] = useState('');
  const [transcriptionMeta, setTranscriptionMeta] = useState(null);
  const [transcriptText, setTranscriptText] = useState('');
  const [hasSubmittedTranscript, setHasSubmittedTranscript] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState('');

  const matchResult = useMemo(() => {
    if (!hasSubmittedTranscript) {
      return null;
    }
    return matchEmergencyCategory(transcriptText);
  }, [hasSubmittedTranscript, transcriptText]);

  const effectiveSelectedCategoryId =
    selectedCategoryId || matchResult?.suggestedCategoryId || '';

  const handleRetake = () => {
    resetRecording();
    setTranscriptionError('');
    setTranscriptionMeta(null);
    setTranscriptText('');
    setHasSubmittedTranscript(false);
    setSelectedCategoryId('');
  };

  const handleSubmitRecording = async () => {
    if (!recordingData?.blob || recordingData.blob.size === 0) {
      setTranscriptionError('የተቀዳው ድምጽ ባዶ ነው። እባክዎ እንደገና ይቅዱ።');
      return;
    }

    setIsTranscribing(true);
    setTranscriptionError('');

    try {
      const result = await transcribeAudio(recordingData.blob, {
        presetId: mockPresetId,
      });
      setTranscriptionMeta(result);
      setTranscriptText(result.transcript);
      setHasSubmittedTranscript(true);

      const initialMatch = matchEmergencyCategory(result.transcript);
      setSelectedCategoryId(initialMatch.suggestedCategoryId || '');
    } catch (err) {
      setTranscriptionError(
        err?.message || 'ድምጹን ወደ ጽሑፍ በመቀየር ላይ ችግር ተፈጥሯል። እባክዎ እንደገና ይሞክሩ።'
      );
    } finally {
      setIsTranscribing(false);
    }
  };

  const handleTranscriptChange = (event) => {
    const updatedText = event.target.value;
    setTranscriptText(updatedText);
    if (hasSubmittedTranscript) {
      const updatedMatch = matchEmergencyCategory(updatedText);
      setSelectedCategoryId(updatedMatch.suggestedCategoryId || '');
    }
  };

  const handleEnableManualTextMode = () => {
    setHasSubmittedTranscript(true);
    setTranscriptionMeta({
      isMock: false,
      provider: 'manual',
      noticeAm: 'የድምጽ ግብዓት ሳይጠቀሙ ሁኔታውን በቀጥታ በጽሑፍ መግለጽ ይችላሉ።',
    });
  };

  const handleConfirmCategory = () => {
    if (!effectiveSelectedCategoryId) {
      return;
    }
    navigate(`/guides/${effectiveSelectedCategoryId}`);
  };

  const isRecording = status === RECORDING_STATUS.RECORDING;
  const isRequesting = status === RECORDING_STATUS.REQUESTING;
  const isRecorded = status === RECORDING_STATUS.RECORDED;

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      {/* Header */}
      <header className="space-y-3 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-derash-green-soft px-4 py-1.5 text-xs font-semibold text-derash-green sm:text-sm">
          <Mic className="h-4 w-4" aria-hidden="true" />
          <span>የአማርኛ የድምጽ እርዳታ ረዳት</span>
        </span>
        <h1 className="text-2xl font-extrabold text-derash-ink sm:text-4xl">
          ሁኔታውን በድምጽዎ ይግለጹ
        </h1>
        <p className="mx-auto max-w-2xl text-sm leading-relaxed text-derash-muted sm:text-base">
          ማይክሮፎኑን ተጭነው የተፈጠረውን ድንገተኛ ሁኔታ በአማርኛ ይናገሩ። ከዚያም ድምጹን አዳምጠው ማስገባት እና
          የተጠቆመውን ምድብ ማረጋገጥ ይችላሉ።
        </p>
      </header>

      {/* Mock Mode Simulator Notice & Preset Selector */}
      {speechConfig.isMockMode && (
        <section
          aria-label="የልማት ሙከራ ሁኔታ"
          className="rounded-2xl border border-amber-300 bg-derash-amber-soft p-4 sm:p-5"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-bold text-derash-amber">
                <Sliders className="h-4 w-4" aria-hidden="true" />
                <span>የሙከራ ሞድ (Mock Speech Mode)</span>
              </div>
              <p className="text-xs leading-relaxed text-derash-charcoal sm:text-sm">
                እውነተኛ ክፍት የአማርኛ የድምጽ መለያ API ገና ስላልተገናኘ ድምጹን ሲልኩ የናሙና ጽሑፍ ይመለሳል።
                ለሙከራ ከታች የሚመለሰውን የናሙና ሁኔታ መምረጥ ይችላሉ፦
              </p>
            </div>
            <div className="sm:w-64 shrink-0">
              <label htmlFor="mock-preset-select" className="sr-only">
                የሙከራ ናሙና ምረጥ
              </label>
              <select
                id="mock-preset-select"
                value={mockPresetId}
                onChange={(event) => setMockPresetId(event.target.value)}
                className="w-full rounded-xl border border-amber-300 bg-white px-3 py-2 text-xs font-semibold text-derash-ink sm:text-sm"
              >
                {MOCK_TRANSCRIPT_PRESETS.map((preset) => (
                  <option key={preset.id} value={preset.id}>
                    {preset.labelAm}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>
      )}

      {/* Step 1: Recording Card */}
      <section
        aria-labelledby="recorder-section-title"
        className="rounded-3xl border border-derash-border bg-white p-6 shadow-card sm:p-8"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-derash-border pb-4">
          <h2 id="recorder-section-title" className="text-lg font-bold text-derash-ink">
            ደረጃ 1፡ ድምጽ ይቅዱ
          </h2>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-derash-muted">
            <Clock className="h-4 w-4 text-derash-green" aria-hidden="true" />
            <span>የተቀዳ ጊዜ፡ {formatElapsedTime(elapsedSeconds)}</span>
          </span>
        </div>

        {!isSupported && (
          <div className="mb-6 rounded-2xl border border-derash-emergency-border bg-derash-emergency-soft p-4 text-sm text-derash-emergency">
            <p className="font-semibold">
              ይህ አሳሽ (Browser) የድምጽ መቅረጽን (MediaRecorder) አይደግፍም።
            </p>
            <p className="mt-1 text-derash-charcoal">
              ሁኔታውን በጽሑፍ መግለጽ ወይም መመሪያዎቹን በቀጥታ ከመመሪያዎች ገጽ መክፈት ይችላሉ።
            </p>
          </div>
        )}

        {recorderError && (
          <div
            role="alert"
            className="mb-6 rounded-2xl border border-derash-emergency-border bg-derash-emergency-soft p-4"
          >
            <div className="flex items-start gap-3">
              <MicOff
                className="mt-0.5 h-5 w-5 shrink-0 text-derash-emergency"
                aria-hidden="true"
              />
              <div className="space-y-2 text-sm">
                <p className="font-bold text-derash-emergency">
                  የማይክሮፎን ችግር ተፈጥሯል
                </p>
                <p className="text-derash-charcoal">{recorderError.message}</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleEnableManualTextMode}
                    className="rounded-xl border border-derash-border bg-white px-3.5 py-2 text-xs font-semibold text-derash-ink hover:bg-derash-bg"
                  >
                    በጽሑፍ መግለጫ ቀጥል
                  </button>
                  <Link
                    to="/guides"
                    className="rounded-xl bg-derash-green px-3.5 py-2 text-xs font-semibold text-white hover:bg-derash-green-dark"
                  >
                    መመሪያዎችን በእጅ ክፈት
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col items-center py-4 text-center">
          {/* Idle or Error state: Start Recording Button */}
          {!isRecording && !isRecorded && (
            <>
              <button
                type="button"
                onClick={startRecording}
                disabled={!isSupported || isRequesting}
                aria-label="ድምጽ መቅረጽ ጀምር"
                className="group relative flex h-28 w-28 items-center justify-center rounded-full bg-derash-green text-white shadow-card-hover transition-all hover:scale-105 hover:bg-derash-green-dark disabled:cursor-not-allowed disabled:opacity-60 sm:h-32 sm:w-32"
              >
                <Mic className="h-12 w-12" aria-hidden="true" />
              </button>
              <p className="mt-4 text-sm font-semibold text-derash-ink">
                {isRequesting
                  ? 'የማይክሮፎን ፈቃድ በመጠየቅ ላይ...'
                  : 'መቅረጽ ለመጀመር ማይክሮፎኑን ይጫኑ'}
              </p>
              <p className="mt-1 text-xs text-derash-muted">
                ማይክሮፎን የሚከፈተው እርስዎ ሲጫኑ ብቻ ነው፤ ድምጹ በቋሚነት አይቀመጥም።
              </p>
            </>
          )}

          {/* Active Recording State */}
          {isRecording && (
            <div className="w-full max-w-md space-y-5">
              <div className="relative mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-derash-emergency text-white shadow-card-hover sm:h-32 sm:w-32">
                <span
                  className="animate-gentle-pulse absolute inset-0 rounded-full bg-derash-emergency/35"
                  aria-hidden="true"
                />
                <Mic className="relative h-11 w-11" aria-hidden="true" />
              </div>

              <div className="space-y-2">
                <p className="inline-flex items-center gap-2 rounded-full bg-derash-emergency-soft px-4 py-1 text-sm font-bold text-derash-emergency">
                  <span className="h-2.5 w-2.5 rounded-full bg-derash-emergency" />
                  <span>በመቅረጽ ላይ... ({formatElapsedTime(elapsedSeconds)})</span>
                </p>
                <WaveformIndicator active />
              </div>

              <button
                type="button"
                onClick={stopRecording}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-derash-ink px-6 py-3.5 text-base font-bold text-white transition-colors hover:bg-black sm:w-auto"
              >
                <Square className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>ቀረጻውን አቁም</span>
              </button>
            </div>
          )}

          {/* Recorded Playback & Submit Controls */}
          {isRecorded && audioUrl && (
            <div className="w-full max-w-xl space-y-5 text-left">
              <div className="rounded-2xl border border-derash-green/20 bg-derash-green-soft/45 p-4 sm:p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-derash-green">
                    <CheckCircle className="h-4 w-4" aria-hidden="true" />
                    <span>ድምጽ ተቀድቷል — ከመላክዎ በፊት ያዳምጡ</span>
                  </span>
                  <span className="text-xs font-medium text-derash-muted">
                    ቆይታ፡ {formatElapsedTime(elapsedSeconds)}
                  </span>
                </div>
                <audio
                  controls
                  src={audioUrl}
                  className="w-full"
                  aria-label="የተቀዳው ድምጽ ማጫወቻ"
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                <button
                  type="button"
                  onClick={handleRetake}
                  disabled={isTranscribing}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-derash-border bg-white px-5 py-3.5 text-sm font-semibold text-derash-ink transition-colors hover:bg-derash-bg disabled:opacity-60"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>እንደገና ይቅዱ</span>
                </button>

                <button
                  type="button"
                  onClick={handleSubmitRecording}
                  disabled={isTranscribing}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-derash-green px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-derash-green-dark disabled:opacity-70"
                >
                  {isTranscribing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>ድምጹን በመተርጎም ላይ...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>ድምጹን አስገባ (ወደ ጽሑፍ ቀይር)</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        {transcriptionError && (
          <div
            role="alert"
            className="mt-4 rounded-2xl border border-derash-emergency-border bg-derash-emergency-soft p-4 text-sm text-derash-emergency"
          >
            <p className="font-bold">ትርጉም አልተሳካም</p>
            <p className="mt-1 text-derash-charcoal">{transcriptionError}</p>
          </div>
        )}

        {!hasSubmittedTranscript && (
          <div className="mt-6 border-t border-derash-border pt-4 text-center">
            <button
              type="button"
              onClick={handleEnableManualTextMode}
              className="text-xs font-semibold text-derash-green hover:underline sm:text-sm"
            >
              ማይክሮፎን መጠቀም ካልቻሉ ሁኔታውን በጽሑፍ ለመግለጽ እዚህ ይጫኑ
            </button>
          </div>
        )}
      </section>

      {/* Step 2: Editable Transcript Review */}
      {hasSubmittedTranscript && (
        <section
          aria-labelledby="transcript-section-title"
          className="rounded-3xl border border-derash-border bg-white p-6 shadow-card sm:p-8"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2
              id="transcript-section-title"
              className="flex items-center gap-2 text-lg font-bold text-derash-ink"
            >
              <Edit2 className="h-5 w-5 text-derash-green" aria-hidden="true" />
              <span>ደረጃ 2፡ የተገኘውን ጽሑፍ ያረጋግጡ ወይም ያስተካክሉ</span>
            </h2>
            {transcriptionMeta?.isMock && (
              <span className="rounded-full bg-derash-amber-soft px-3 py-1 text-xs font-semibold text-derash-amber">
                የልማት ናሙና (Mock)
              </span>
            )}
          </div>

          {transcriptionMeta?.noticeAm && (
            <p className="mb-4 rounded-xl border border-amber-200 bg-derash-amber-soft p-3 text-xs leading-relaxed text-derash-charcoal sm:text-sm">
              {transcriptionMeta.noticeAm}
            </p>
          )}

          <label
            htmlFor="transcript-textarea"
            className="mb-2 block text-sm font-semibold text-derash-charcoal"
          >
            የአደጋው መግለጫ (በአማርኛ)
          </label>
          <textarea
            id="transcript-textarea"
            rows={3}
            value={transcriptText}
            onChange={handleTranscriptChange}
            placeholder="የተከሰተውን አደጋ በአማርኛ እዚህ ይጻፉ (ለምሳሌ፡ እግሩ ላይ ከባድ ደም መፍሰስ አለ)..."
            className="w-full rounded-2xl border border-derash-border bg-derash-bg p-4 text-base text-derash-ink placeholder:text-derash-muted/70 focus:border-derash-green focus:bg-white focus:outline-none"
          />
          <p className="mt-2 text-xs text-derash-muted">
            ጽሑፉን ሲያስተካክሉ የተጠቆመው የአደጋ ምድብ ከታች በራሱ ይዘመናል።
          </p>
        </section>
      )}

      {/* Step 3: Category Matching & Confirmation */}
      {hasSubmittedTranscript && matchResult && (
        <section
          aria-labelledby="confirmation-section-title"
          className="rounded-3xl border border-derash-border bg-white p-6 shadow-card sm:p-8"
        >
          <h2
            id="confirmation-section-title"
            className="mb-2 text-lg font-bold text-derash-ink"
          >
            ደረጃ 3፡ የአደጋ ምድቡን ያረጋግጡ
          </h2>
          <p className="mb-5 text-xs leading-relaxed text-derash-muted sm:text-sm">
            ደራሽ በቃላት መመሳሰል ላይ የተመሠረተ ጥቆማ ብቻ ይሰጣል እንጂ የህክምና ምርመራ አያደርግም። መመሪያውን
            ከመክፈትዎ በፊት ትክክለኛውን ምድብ እርስዎ ማረጋገጥ አለብዎት።
          </p>

          {/* Match Explanation Banner */}
          <div
            className={`mb-6 rounded-2xl border p-4 ${
              matchResult.isUnknown
                ? 'border-amber-300 bg-derash-amber-soft'
                : 'border-derash-green/25 bg-derash-green-soft/60'
            }`}
          >
            <div className="flex items-start gap-3">
              <AlertCircle
                className={`mt-0.5 h-5 w-5 shrink-0 ${
                  matchResult.isUnknown ? 'text-derash-amber' : 'text-derash-green'
                }`}
                aria-hidden="true"
              />
              <div className="space-y-1.5 text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-derash-ink">
                    {matchResult.isUnknown
                      ? 'ተዛማጅ ምድብ አልተገኘም'
                      : `የተጠቆመ ምድብ፡ ${EMERGENCY_CATEGORY_MAP[matchResult.suggestedCategoryId]?.titleAm}`}
                  </span>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-derash-charcoal shadow-sm">
                    {matchResult.confidenceLabelAm}
                  </span>
                </div>
                <p className="leading-relaxed text-derash-charcoal">
                  {matchResult.explanationAm}
                </p>
              </div>
            </div>
          </div>

          {/* Manual / Confirmation Category Selector */}
          <div className="mb-6">
            <p className="mb-3 text-sm font-semibold text-derash-ink">
              {matchResult.isUnknown
                ? 'እባክዎ ከታች ካሉት አራት ምድቦች አንዱን በእጅ ይምረጡ፦'
                : 'የተጠቆመውን ምድብ ያረጋግጡ ወይም ሌላ ምድብ ይምረጡ፦'}
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {EMERGENCY_CATEGORIES.map((category) => {
                const isSelected = effectiveSelectedCategoryId === category.id;
                const isSuggested = matchResult.suggestedCategoryId === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setSelectedCategoryId(category.id)}
                    aria-pressed={isSelected}
                    className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-all ${
                      isSelected
                        ? 'border-derash-green bg-derash-green-soft/70 ring-2 ring-derash-green/20'
                        : 'border-derash-border bg-derash-bg hover:border-derash-green/40 hover:bg-white'
                    }`}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        isSelected
                          ? 'bg-derash-green text-white'
                          : 'bg-white text-derash-green'
                      }`}
                    >
                      <CategoryIcon iconName={category.iconName} className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="font-bold text-derash-ink">
                          {category.titleAm}
                        </span>
                        {isSuggested && (
                          <span className="rounded-full bg-derash-green/15 px-2 py-0.5 text-[11px] font-semibold text-derash-green">
                            የተጠቆመ
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-derash-muted">
                        {category.shortDescriptionAm}
                      </p>
                    </div>
                    {isSelected && (
                      <Check
                        className="mt-1 h-5 w-5 shrink-0 text-derash-green"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Link
              to="/guides"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-derash-border bg-white px-5 py-3 text-sm font-semibold text-derash-ink transition-colors hover:bg-derash-bg"
            >
              <BookOpen className="h-4 w-4 text-derash-green" aria-hidden="true" />
              <span>ሁሉንም መመሪያዎች በእጅ ይመልከቱ</span>
            </Link>

            <button
              type="button"
              onClick={handleConfirmCategory}
              disabled={!effectiveSelectedCategoryId}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-derash-green px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-derash-green-dark disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span>
                {effectiveSelectedCategoryId
                  ? `አረጋግጥና «${EMERGENCY_CATEGORY_MAP[effectiveSelectedCategoryId]?.titleAm}» መመሪያን ክፈት`
                  : 'እባክዎ መጀመሪያ ምድብ ይምረጡ'}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {/* Safety Reminder */}
      <SafetyNoticeBanner compact />
    </div>
  );
}
