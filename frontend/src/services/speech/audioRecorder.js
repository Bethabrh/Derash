/**
 * Browser MediaRecorder wrapper with explicit permission handling,
 * zero background recording, and immediate microphone track release.
 */

const PREFERRED_MIME_TYPES = [
  'audio/webm;codecs=opus',
  'audio/webm',
  'audio/ogg;codecs=opus',
  'audio/mp4',
];

export const RECORDER_ERROR_CODES = {
  NOT_SUPPORTED: 'NOT_SUPPORTED',
  PERMISSION_DENIED: 'PERMISSION_DENIED',
  NO_MICROPHONE: 'NO_MICROPHONE',
  DEVICE_BUSY: 'DEVICE_BUSY',
  EMPTY_RECORDING: 'EMPTY_RECORDING',
  UNKNOWN: 'UNKNOWN',
};

export class AudioRecorderError extends Error {
  constructor(messageAm, code = RECORDER_ERROR_CODES.UNKNOWN) {
    super(messageAm);
    this.name = 'AudioRecorderError';
    this.code = code;
  }
}

export function isAudioRecordingSupported() {
  return Boolean(
    typeof window !== 'undefined' &&
      navigator?.mediaDevices?.getUserMedia &&
      typeof window.MediaRecorder !== 'undefined'
  );
}

function getBestMimeType() {
  if (typeof window.MediaRecorder?.isTypeSupported !== 'function') {
    return '';
  }
  return PREFERRED_MIME_TYPES.find((type) => window.MediaRecorder.isTypeSupported(type)) || '';
}

function mapMediaError(error) {
  const name = error?.name || '';
  if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
    return new AudioRecorderError(
      'የማይክሮፎን ፈቃድ አልተሰጠም። እባክዎ በአሳሽዎ ቅንብር ውስጥ የማይክሮፎን ፈቃድ ይፍቀዱ ወይም ከታች ያሉትን መመሪያዎች በቀጥታ ይምረጡ።',
      RECORDER_ERROR_CODES.PERMISSION_DENIED
    );
  }
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
    return new AudioRecorderError(
      'ማይክሮፎን አልተገኘም። እባክዎ ማይክሮፎን መገናኘቱን ያረጋግጡ ወይም መመሪያዎቹን በእጅ ይምረጡ።',
      RECORDER_ERROR_CODES.NO_MICROPHONE
    );
  }
  if (name === 'NotReadableError' || name === 'TrackStartError') {
    return new AudioRecorderError(
      'ማይክሮፎኑ በሌላ መተግበሪያ እየተጠቀመ ነው። እባክዎ ሌሎች የድምጽ መተግበሪያዎችን ዘግተው እንደገና ይሞክሩ።',
      RECORDER_ERROR_CODES.DEVICE_BUSY
    );
  }
  return new AudioRecorderError(
    'የድምጽ መቅረጫውን ማስጀመር አልተቻለም። እባክዎ እንደገና ይሞክሩ።',
    RECORDER_ERROR_CODES.UNKNOWN
  );
}

export function createAudioRecorder() {
  let mediaRecorder = null;
  let mediaStream = null;
  let chunks = [];
  let startedAt = 0;

  function releaseStream() {
    if (mediaStream) {
      mediaStream.getTracks().forEach((track) => track.stop());
      mediaStream = null;
    }
  }

  async function start() {
    if (!isAudioRecordingSupported()) {
      throw new AudioRecorderError(
        'ይህ አሳሽ (Browser) የድምጽ መቅረጽን አይደግፍም። እባክዎ ዘመናዊ አሳሽ ይጠቀሙ ወይም መመሪያዎቹን በእጅ ይክፈቱ።',
        RECORDER_ERROR_CODES.NOT_SUPPORTED
      );
    }

    chunks = [];

    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (error) {
      releaseStream();
      throw mapMediaError(error);
    }

    const mimeType = getBestMimeType();
    mediaRecorder = mimeType
      ? new window.MediaRecorder(mediaStream, { mimeType })
      : new window.MediaRecorder(mediaStream);

    mediaRecorder.ondataavailable = (event) => {
      if (event.data && event.data.size > 0) {
        chunks.push(event.data);
      }
    };

    startedAt = Date.now();
    mediaRecorder.start(250);
  }

  function stop() {
    return new Promise((resolve, reject) => {
      if (!mediaRecorder || mediaRecorder.state === 'inactive') {
        releaseStream();
        reject(
          new AudioRecorderError(
            'የተጀመረ የድምጽ ቀረጻ የለም።',
            RECORDER_ERROR_CODES.EMPTY_RECORDING
          )
        );
        return;
      }

      const activeMimeType = mediaRecorder.mimeType || 'audio/webm';

      mediaRecorder.onstop = () => {
        const durationMs = Date.now() - startedAt;
        const blob = new Blob(chunks, { type: activeMimeType });
        chunks = [];
        releaseStream();
        mediaRecorder = null;

        if (!blob || blob.size === 0) {
          reject(
            new AudioRecorderError(
              'የተቀዳው ድምጽ ባዶ ነው። እባክዎ ወደ ማይክሮፎኑ ቀርበው እንደገና ይቅዱ።',
              RECORDER_ERROR_CODES.EMPTY_RECORDING
            )
          );
          return;
        }

        resolve({
          blob,
          mimeType: activeMimeType,
          durationMs,
          sizeBytes: blob.size,
        });
      };

      mediaRecorder.onerror = () => {
        chunks = [];
        releaseStream();
        mediaRecorder = null;
        reject(
          new AudioRecorderError(
            'ድምጹን በማቆም ላይ ስህተት ተፈጥሯል። እባክዎ እንደገና ይሞክሩ።',
            RECORDER_ERROR_CODES.UNKNOWN
          )
        );
      };

      mediaRecorder.stop();
    });
  }

  function cancel() {
    try {
      if (mediaRecorder && mediaRecorder.state !== 'inactive') {
        mediaRecorder.onstop = null;
        mediaRecorder.stop();
      }
    } finally {
      chunks = [];
      releaseStream();
      mediaRecorder = null;
    }
  }

  return {
    start,
    stop,
    cancel,
  };
}
