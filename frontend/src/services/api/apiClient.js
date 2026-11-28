const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1'
).replace(/\/+$/, '');

const DEFAULT_TIMEOUT_MS = 15000;

export class ApiError extends Error {
  constructor(message, { status = 0, code = 'API_ERROR', details = null } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

async function request(endpoint, options = {}) {
  const { timeoutMs = DEFAULT_TIMEOUT_MS, headers = {}, ...fetchOptions } = options;
  const controller = new AbortController();
  const timerId = window.setTimeout(() => controller.abort(), timeoutMs);

  const url = `${API_BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;

  try {
    const response = await fetch(url, {
      ...fetchOptions,
      headers,
      signal: controller.signal,
    });

    const contentType = response.headers.get('content-type') || '';
    const isJson = contentType.includes('application/json');
    const payload = isJson ? await response.json() : await response.text();

    if (!response.ok) {
      const detailMessage =
        (isJson && (payload.detail || payload.message)) ||
        `Request failed with status ${response.status}`;
      throw new ApiError(detailMessage, {
        status: response.status,
        code: 'HTTP_ERROR',
        details: payload,
      });
    }

    return payload;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    if (error.name === 'AbortError') {
      throw new ApiError('የአገልጋዩ ምላሽ ጊዜው አልፏል። እባክዎ እንደገና ይሞክሩ።', {
        code: 'TIMEOUT',
      });
    }
    throw new ApiError('ከጀርባ አገልጋዩ (Backend) ጋር መገናኘት አልተቻለም።', {
      code: 'NETWORK_ERROR',
      details: error.message,
    });
  } finally {
    window.clearTimeout(timerId);
  }
}

export const apiClient = {
  baseUrl: API_BASE_URL,

  get(endpoint, options = {}) {
    return request(endpoint, { ...options, method: 'GET' });
  },

  postFormData(endpoint, formData, options = {}) {
    return request(endpoint, {
      ...options,
      method: 'POST',
      body: formData,
    });
  },

  checkHealth() {
    return this.get('/health');
  },
};
