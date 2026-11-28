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
  Square,
} from 'lucide-react';
import { CategoryIcon } from '../components/CategoryIcon';
import { SafetyNoticeBanner } from '../components/SafetyNoticeBanner';
import { WaveformIndicator } from '../components/WaveformIndicator';
import { useLanguage } from '../context/LanguageContext';
import {
  EMERGENCY_CATEGORIES,
  EMERGENCY_CATEGORY_MAP,
} from '../data/emergencyCategories';
import { RECORDING_STATUS, useAudioRecorder } from '../hooks/useAudioRecorder';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { matchEmergencyCategory } from '../services/emergencyMatcher';
import { MOCK_TRANSCRIPT_PRESETS } from '../services/speech/mockSpeechProvider';
import { getSpeechServiceConfig, transcribeAudio } from '../services/speech/speechService';
import { formatMessage, pickLocale } from '../utils/localeText';

function formatElapsedTime(totalSeconds) {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
}

function messageForError(error, t) {
  if (!error) {
    return '';
  }
  return t.errors[error.code] || error.message;
}

export function VoiceAssistantPage() {
  const { t, language } = useLanguage();
  useDocumentTitle(t.voice.pageTitle);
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
      setTranscriptionError(t.errors.EMPTY_RECORDING);
      return;
    }

    setIsTranscribing(true);
    setTranscriptionError('');

    try {
      const result = await transcribeAudio(recordingData.blob, {
        presetId: mockPresetId,
        language,
      });
      setTranscriptionMeta(result);
      setTranscriptText(result.transcript);
      setHasSubmittedTranscript(true);
      const initialMatch = matchEmergencyCategory(result.transcript);
      setSelectedCategoryId(initialMatch.suggestedCategoryId || '');
    } catch (err) {
      setTranscriptionError(messageForError(err, t) || t.errors.TRANSCRIBE_FAILED);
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
      noticeKey: 'manualNotice',
    });
    if (!transcriptText) {
      setSelectedCategoryId('');
    }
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
  const activeStep = !hasSubmittedTranscript ? 1 : effectiveSelectedCategoryId ? 3 : 2;

  const suggestedCategory = matchResult?.suggestedCategoryId
    ? EMERGENCY_CATEGORY_MAP[matchResult.suggestedCategoryId]
    : null;

  const explanation = !matchResult
    ? ''
    : matchResult.reason === 'empty'
      ? t.voice.emptyMatch
      : matchResult.isUnknown
        ? t.voice.noMatch
        : formatMessage(t.voice.matchExplanation, {
            keywords: matchResult.matchedKeywords.join(language === 'am' ? '፣ ' : ', '),
            category: pickLocale(suggestedCategory?.title, language),
          });

  const steps = [
    { id: 1, label: t.voice.stepRecord },
    { id: 2, label: t.voice.stepReview },
    { id: 3, label: t.voice.stepConfirm },
  ];

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
      <header className="space-y-3">
        <p className="text-sm font-semibold text-derash-navy">{t.voice.eyebrow}</p>
        <h1 className="text-3xl font-bold text-derash-navy sm:text-4xl">{t.voice.title}</h1>
        <p className="text-base leading-relaxed text-derash-muted">{t.voice.description}</p>
      </header>

      <ol className="grid grid-cols-3 gap-2" aria-label={t.home.howTitle}>
        {steps.map((step) => {
          const state = step.id < activeStep ? 'complete' : step.id === activeStep ? 'current' : 'upcoming';
          return (
            <li
              key={step.id}
              aria-current={state === 'current' ? 'step' : undefined}
              className={`rounded-xl border px-3 py-2 text-center text-sm font-semibold ${
                state === 'current'
                  ? 'border-derash-navy bg-derash-navy text-white'
                  : state === 'complete'
                    ? 'border-derash-navy bg-derash-navy-soft text-derash-navy'
                    : 'border-derash-border bg-white text-derash-muted'
              }`}
            >
              {step.id}. {step.label}
            </li>
          );
        })}
      </ol>

      {speechConfig.isMockMode && (
        <section className="rounded-2xl border border-derash-amber-border bg-derash-amber-soft p-4 sm:p-5">
          <h2 className="text-sm font-bold text-derash-amber">{t.voice.simulatedTitle}</h2>
          <p className="mt-1 text-sm leading-relaxed text-derash-ink">{t.voice.simulatedBody}</p>
          <label htmlFor="mock-preset-select" className="mt-3 block text-sm font-semibold text-derash-ink">
            {t.voice.presetLabel}
          </label>
          <select
            id="mock-preset-select"
            value={mockPresetId}
            onChange={(event) => setMockPresetId(event.target.value)}
            className="mt-1 w-full rounded-xl border border-derash-amber-border bg-white px-3 py-2 text-sm text-derash-ink"
          >
            {MOCK_TRANSCRIPT_PRESETS.map((preset) => (
              <option key={preset.id} value={preset.id}>
                {pickLocale(preset.label, language)}
              </option>
            ))}
          </select>
        </section>
      )}

      <section className="rounded-2xl border border-derash-border bg-white p-5 shadow-card sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-derash-navy">{t.voice.recordTitle}</h2>
          <span className="inline-flex items-center gap-1 text-sm text-derash-muted">
            <Clock className="h-4 w-4" aria-hidden="true" />
            {t.voice.elapsed}: {formatElapsedTime(elapsedSeconds)}
          </span>
        </div>

        {!isSupported && (
          <div className="mb-4 rounded-xl border border-derash-emergency-border bg-derash-emergency-soft p-4 text-sm">
            <p className="font-bold text-derash-emergency">{t.voice.unsupportedTitle}</p>
            <p className="mt-1 text-derash-ink">{t.voice.unsupportedBody}</p>
          </div>
        )}

        {recorderError && (
          <div role="alert" className="mb-4 rounded-xl border border-derash-emergency-border bg-derash-emergency-soft p-4">
            <div className="flex items-start gap-3">
              <MicOff className="mt-0.5 h-5 w-5 shrink-0 text-derash-emergency" aria-hidden="true" />
              <div>
                <p className="font-bold text-derash-emergency">{t.voice.micErrorTitle}</p>
                <p className="mt-1 text-sm text-derash-ink">{messageForError(recorderError, t)}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleEnableManualTextMode}
                    className="rounded-xl border border-derash-border bg-white px-3 py-2 text-sm font-semibold text-derash-navy"
                  >
                    {t.voice.manualLink}
                  </button>
                  <Link
                    to="/guides"
                    className="rounded-xl bg-derash-navy px-3 py-2 text-sm font-semibold text-white"
                  >
                    {t.guides.title}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {!isRecording && !isRecorded && (
          <div className="flex flex-col items-center py-4 text-center">
            <button
              type="button"
              onClick={startRecording}
              disabled={!isSupported || isRequesting}
              aria-label={t.voice.start}
              className="flex h-28 w-28 items-center justify-center rounded-full bg-derash-navy text-white shadow-card transition-transform hover:scale-105 hover:bg-derash-navy-deep disabled:cursor-not-allowed disabled:opacity-60 sm:h-32 sm:w-32"
            >
              <Mic className="h-12 w-12" aria-hidden="true" />
            </button>
            <p className="mt-4 text-base font-semibold text-derash-ink">
              {isRequesting ? t.voice.starting : t.voice.startHint}
            </p>
            <p className="mt-1 max-w-sm text-sm text-derash-muted">{t.voice.permissionHint}</p>
          </div>
        )}

        {isRecording && (
          <div className="flex flex-col items-center gap-4 py-2 text-center">
            <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-derash-emergency text-white sm:h-32 sm:w-32">
              <span className="animate-gentle-pulse absolute inset-0 rounded-full bg-derash-emergency/40" aria-hidden="true" />
              <Mic className="relative h-12 w-12" aria-hidden="true" />
            </div>
            <p className="inline-flex items-center gap-2 rounded-full bg-derash-emergency-soft px-4 py-1 text-sm font-bold text-derash-emergency">
              <span className="h-2.5 w-2.5 rounded-full bg-derash-emergency" />
              {t.voice.recording} ({formatElapsedTime(elapsedSeconds)})
            </p>
            <WaveformIndicator active />
            <button
              type="button"
              onClick={stopRecording}
              className="inline-flex items-center gap-2 rounded-xl bg-derash-ink px-5 py-3 text-sm font-semibold text-white hover:bg-black"
            >
              <Square className="h-4 w-4 fill-current" aria-hidden="true" />
              {t.voice.stop}
            </button>
          </div>
        )}

        {isRecorded && audioUrl && (
          <div className="space-y-4">
            <div className="rounded-xl bg-derash-navy-soft p-4">
              <div className="mb-2 flex items-center justify-between gap-2 text-sm">
                <span className="inline-flex items-center gap-2 font-semibold text-derash-navy">
                  <CheckCircle className="h-4 w-4" aria-hidden="true" />
                  {t.voice.recorded}
                </span>
                <span className="text-derash-muted">
                  {t.voice.duration}: {formatElapsedTime(elapsedSeconds)}
                </span>
              </div>
              <audio controls src={audioUrl} className="w-full" aria-label={t.voice.playback} />
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleRetake}
                disabled={isTranscribing}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-derash-border px-4 py-3 text-sm font-semibold text-derash-navy disabled:opacity-60"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                {t.voice.retake}
              </button>
              <button
                type="button"
                onClick={handleSubmitRecording}
                disabled={isTranscribing}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-derash-navy px-4 py-3 text-sm font-semibold text-white disabled:opacity-70"
              >
                {isTranscribing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    {t.voice.submitting}
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {t.voice.submit}
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {transcriptionError && (
          <div role="alert" className="mt-4 rounded-xl border border-derash-emergency-border bg-derash-emergency-soft p-4 text-sm">
            <p className="font-bold text-derash-emergency">{t.voice.transcribeFailed}</p>
            <p className="mt-1 text-derash-ink">{transcriptionError}</p>
          </div>
        )}

        {!hasSubmittedTranscript && (
          <div className="mt-5 border-t border-derash-border pt-4 text-center">
            <button
              type="button"
              onClick={handleEnableManualTextMode}
              className="text-sm font-semibold text-derash-navy underline-offset-2 hover:underline"
            >
              {t.voice.manualLink}
            </button>
          </div>
        )}
      </section>

      {hasSubmittedTranscript && (
        <section className="rounded-2xl border border-derash-border bg-white p-5 shadow-card sm:p-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-lg font-bold text-derash-navy">
              <Edit2 className="h-5 w-5" aria-hidden="true" />
              {t.voice.reviewTitle}
            </h2>
            {transcriptionMeta?.isMock && (
              <span className="rounded-full bg-derash-amber-soft px-3 py-1 text-xs font-bold text-derash-amber">
                {t.voice.mockBadge}
              </span>
            )}
            {transcriptionMeta?.provider === 'manual' && (
              <span className="rounded-full bg-derash-navy-soft px-3 py-1 text-xs font-bold text-derash-navy">
                {t.voice.manualBadge}
              </span>
            )}
            {transcriptionMeta && !transcriptionMeta.isMock && transcriptionMeta.provider !== 'manual' && (
              <span className="rounded-full bg-derash-teal-soft px-3 py-1 text-xs font-bold text-derash-teal">
                {t.voice.realBadge}
              </span>
            )}
          </div>
          {transcriptionMeta?.noticeKey && (
            <p className="mb-3 rounded-xl bg-derash-amber-soft px-3 py-2 text-sm leading-relaxed text-derash-ink">
              {t.voice[transcriptionMeta.noticeKey]}
            </p>
          )}
          <label htmlFor="transcript-textarea" className="mb-2 block text-sm font-semibold text-derash-ink">
            {t.voice.transcriptLabel}
          </label>
          <textarea
            id="transcript-textarea"
            rows={4}
            value={transcriptText}
            onChange={handleTranscriptChange}
            placeholder={t.voice.transcriptPlaceholder}
            className="w-full rounded-xl border border-derash-border bg-derash-bg p-3 text-base text-derash-ink focus:border-derash-navy focus:bg-white"
          />
          <p className="mt-2 text-sm text-derash-muted">{t.voice.transcriptHint}</p>
        </section>
      )}

      {hasSubmittedTranscript && matchResult && (
        <section className="rounded-2xl border border-derash-border bg-white p-5 shadow-card sm:p-6">
          <h2 className="text-lg font-bold text-derash-navy">{t.voice.confirmTitle}</h2>
          <p className="mt-1 text-sm leading-relaxed text-derash-muted">{t.voice.confirmBody}</p>

          <div
            className={`mt-4 rounded-xl border p-4 ${
              matchResult.isUnknown
                ? 'border-derash-amber-border bg-derash-amber-soft'
                : 'border-derash-border bg-derash-navy-soft'
            }`}
          >
            <div className="flex items-start gap-3">
              <AlertCircle
                className={`mt-0.5 h-5 w-5 shrink-0 ${
                  matchResult.isUnknown ? 'text-derash-amber' : 'text-derash-navy'
                }`}
                aria-hidden="true"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-bold text-derash-ink">
                    {matchResult.isUnknown
                      ? t.voice.noMatchTitle
                      : formatMessage(t.voice.suggestedTitle, {
                          category: pickLocale(suggestedCategory?.title, language),
                        })}
                  </p>
                  <span className="rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-derash-ink">
                    {t.voice.confidence[matchResult.confidence]}
                  </span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-derash-ink">{explanation}</p>
              </div>
            </div>
          </div>

          <p className="mb-3 mt-5 text-sm font-semibold text-derash-ink">
            {matchResult.isUnknown ? t.voice.chooseBecauseUnknown : t.voice.choosePrompt}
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
                  className={`flex items-start gap-3 rounded-xl border p-4 text-left ${
                    isSelected
                      ? 'border-derash-navy bg-derash-navy-soft'
                      : 'border-derash-border bg-white hover:border-derash-navy/40'
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      isSelected ? 'bg-derash-navy text-white' : 'bg-derash-navy-soft text-derash-navy'
                    }`}
                  >
                    <CategoryIcon iconName={category.iconName} className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-derash-ink">
                        {pickLocale(category.title, language)}
                      </span>
                      {isSuggested && (
                        <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-derash-navy">
                          {t.voice.suggestedChip}
                        </span>
                      )}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-derash-muted">
                      {pickLocale(category.shortDescription, language)}
                    </span>
                  </span>
                  {isSelected && <Check className="mt-1 h-5 w-5 shrink-0 text-derash-navy" aria-hidden="true" />}
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-end">
            <Link
              to="/guides"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-derash-border px-4 py-3 text-sm font-semibold text-derash-navy"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              {t.voice.browseAll}
            </Link>
            <button
              type="button"
              onClick={handleConfirmCategory}
              disabled={!effectiveSelectedCategoryId}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-derash-navy px-5 py-3 text-sm font-semibold text-white hover:bg-derash-navy-deep disabled:cursor-not-allowed disabled:opacity-50"
            >
              {effectiveSelectedCategoryId
                ? formatMessage(t.voice.confirmOpen, {
                    category: pickLocale(
                      EMERGENCY_CATEGORY_MAP[effectiveSelectedCategoryId]?.title,
                      language
                    ),
                  })
                : t.voice.confirmNeedCategory}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      <section className="rounded-2xl border border-derash-border bg-white p-5 shadow-card">
        <h2 className="text-lg font-bold text-derash-navy">{t.voice.manualTitle}</h2>
        <p className="mt-1 text-sm leading-relaxed text-derash-muted">{t.voice.manualBody}</p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {EMERGENCY_CATEGORIES.map((category) => (
            <Link
              key={category.id}
              to={`/guides/${category.id}`}
              className="rounded-xl border border-derash-border px-4 py-3 text-sm font-semibold text-derash-navy hover:bg-derash-navy-soft"
            >
              {pickLocale(category.title, language)}
            </Link>
          ))}
        </div>
      </section>

      <SafetyNoticeBanner compact />
    </div>
  );
}
