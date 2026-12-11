import { API_CONFIG, STORAGE_KEYS } from '../config/api.js';

export class ApiError extends Error {
  constructor(message, { status = 0, code = 'API_ERROR', details = null } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

function getAuthToken() {
  if (typeof window === 'undefined') return null;
  try {
    return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  } catch {
    return null;
  }
}

function buildUrl(endpoint, queryParams) {
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const full = `${API_CONFIG.baseUrl}${cleanEndpoint}`;
  if (!queryParams || Object.keys(queryParams).length === 0) return full;

  const params = new URLSearchParams();
  Object.entries(queryParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '' && value !== 'All' && value !== 'all') {
      params.set(key, String(value));
    }
  });
  const qs = params.toString();
  return qs ? `${full}?${qs}` : full;
}

/**
 * Reusable HTTP client with timeout, auth headers, FormData support,
 * session expiration signaling, and graceful network/CORS handling.
 */
export async function apiRequest(endpoint, options = {}) {
  const {
    method = 'GET',
    body,
    query,
    headers = {},
    timeoutMs = API_CONFIG.timeoutMs,
    signal: externalSignal,
  } = options;

  const controller = new AbortController();
  const timerId = setTimeout(() => controller.abort(), timeoutMs);

  if (externalSignal) {
    externalSignal.addEventListener('abort', () => controller.abort(), { once: true });
  }

  const token = getAuthToken();
  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;

  const requestHeaders = {
    Accept: 'application/json',
    ...(!isFormData && body !== undefined ? { 'Content-Type': 'application/json' } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...headers,
  };

  try {
    const response = await fetch(buildUrl(endpoint, query), {
      method,
      headers: requestHeaders,
      body:
        body === undefined
          ? undefined
          : isFormData
          ? body
          : typeof body === 'string'
          ? body
          : JSON.stringify(body),
      signal: controller.signal,
    });

    clearTimeout(timerId);

    if (response.status === 401 && typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('vybe:session-expired'));
      throw new ApiError('Your session has expired. Please sign in again.', {
        status: 401,
        code: 'UNAUTHORIZED',
      });
    }

    const contentType = response.headers.get('content-type') || '';
    const payload = contentType.includes('application/json')
      ? await response.json().catch(() => null)
      : await response.text().catch(() => null);

    if (!response.ok) {
      const msg =
        (payload && typeof payload === 'object' && (payload.message || payload.error)) ||
        `Server responded with status ${response.status}.`;
      throw new ApiError(msg, {
        status: response.status,
        code: 'HTTP_ERROR',
        details: payload,
      });
    }

    return payload;
  } catch (err) {
    clearTimeout(timerId);

    if (err instanceof ApiError) {
      throw err;
    }

    if (err?.name === 'AbortError') {
      throw new ApiError(
        'The request timed out. Please verify the backend server is reachable and try again.',
        { status: 408, code: 'TIMEOUT' }
      );
    }

    // Browser fetch throws TypeError on network outage or CORS block
    throw new ApiError(
      'Unable to reach the backend service. Check your internet connection, backend URL, or CORS configuration.',
      { status: 0, code: 'NETWORK_OR_CORS' }
    );
  }
}

export const apiClient = {
  get: (endpoint, options = {}) => apiRequest(endpoint, { ...options, method: 'GET' }),
  post: (endpoint, body, options = {}) => apiRequest(endpoint, { ...options, method: 'POST', body }),
  put: (endpoint, body, options = {}) => apiRequest(endpoint, { ...options, method: 'PUT', body }),
  patch: (endpoint, body, options = {}) => apiRequest(endpoint, { ...options, method: 'PATCH', body }),
  delete: (endpoint, options = {}) => apiRequest(endpoint, { ...options, method: 'DELETE' }),
};
