import axios from 'axios'

const TOKEN_KEY = 'sarja_token'
const USER_KEY = 'sarja_user'
const DASHBOARD_STATS_KEY = 'sarja_dashboard_stats'

/** Auth endpoints where a 401 means bad credentials/code — not an expired session. */
const AUTH_ATTEMPT_PATH =
    /\/auth\/(login|register|send-register-otp|verify-registration-code|resend-register-otp|forgot-password|verify-reset-code|reset-password|resend-reset-password-otp)(\?|$)/

/** Public auth calls should not send a stale Bearer token. */
const SKIP_AUTH_HEADER_PATH =
    /\/auth\/(login|register|send-register-otp|verify-registration-code|resend-register-otp|forgot-password|verify-reset-code|reset-password|resend-reset-password-otp)(\?|$)/

export const getStoredToken = () => localStorage.getItem(TOKEN_KEY)

export const getStoredUser = () => {
    try {
        const raw = localStorage.getItem(USER_KEY)
        return raw ? JSON.parse(raw) : null
    } catch {
        return null
    }
}

export const getStoredDashboardStats = () => {
    try {
        const raw = localStorage.getItem(DASHBOARD_STATS_KEY)
        return raw ? JSON.parse(raw) : null
    } catch {
        return null
    }
}

export const setDashboardStats = (stats) => {
    if (stats) localStorage.setItem(DASHBOARD_STATS_KEY, JSON.stringify(stats))
    else localStorage.removeItem(DASHBOARD_STATS_KEY)
}

export const setSession = (token, user) => {
    if (token) localStorage.setItem(TOKEN_KEY, token)
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user))
}

export const clearSession = () => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    localStorage.removeItem(DASHBOARD_STATS_KEY)
}

const API_BASE_URL =
    import.meta.env.VITE_API_URL ??
    import.meta.env.VITE_API_BASE_URL ??
    'https://sarja-backend.onrender.com'

export const apiClient = axios.create({
    baseURL: API_BASE_URL.replace(/\/$/, ''),
    headers: {
        Accept: 'application/json',
    },
})

apiClient.interceptors.request.use((config) => {
    const url = String(config.url ?? '')
    const skipAuth = SKIP_AUTH_HEADER_PATH.test(url)
    const token = getStoredToken()
    if (token && !skipAuth) {
        config.headers.Authorization = `Bearer ${token}`
    } else if (skipAuth && config.headers) {
        delete config.headers.Authorization
    }

    // Let the browser set multipart boundary for FormData
    if (config.data instanceof FormData) {
        if (config.headers) {
            delete config.headers['Content-Type']
        }
    } else if (!config.headers['Content-Type']) {
        config.headers['Content-Type'] = 'application/json'
    }

    return config
})

apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response?.status
        const url = String(error.config?.url ?? '')
        const isAuthAttempt = AUTH_ATTEMPT_PATH.test(url)

        if (status === 401 && !isAuthAttempt && getStoredToken()) {
            clearSession()
            window.dispatchEvent(new CustomEvent('sarja:unauthorized'))
        }

        return Promise.reject(normalizeApiError(error))
    },
)

/**
 * Normalize axios / API error into a consistent shape.
 * Supports: `{ error: { code, message, statusCode } }`, flat `{ code, message, statusCode }`,
 * and `{ statusCode, message }`.
 * @param {unknown} error
 */
export function normalizeApiError(error) {
    if (error && typeof error === 'object' && 'isApiError' in error) {
        return error
    }

    if (!error?.response) {
        const isNetwork =
            error?.code === 'ERR_NETWORK' ||
            error?.message === 'Network Error' ||
            typeof navigator !== 'undefined' && navigator.onLine === false
        return {
            isApiError: true,
            message: isNetwork
                ? 'تعذر الاتصال بالخادم. تحقق من الإنترنت وحاول مجدداً.'
                : 'حدث خطأ غير متوقع',
            code: isNetwork ? 'NETWORK_ERROR' : 'UNKNOWN_ERROR',
            statusCode: 0,
        }
    }

    const response = error.response
    const payload = response?.data
    const nested = payload?.error && typeof payload.error === 'object' ? payload.error : null

    let message =
        nested?.message ||
        (typeof payload?.message === 'string' ? payload.message : null) ||
        (Array.isArray(payload?.message) ? payload.message.filter(Boolean).join(', ') : null) ||
        null

    const code = nested?.code ?? payload?.code ?? 'UNKNOWN_ERROR'
    const statusCode = nested?.statusCode ?? payload?.statusCode ?? response?.status ?? 0

    if (!message) {
        if (statusCode === 401) message = 'يجب تسجيل الدخول للمتابعة'
        else if (statusCode === 403) message = 'ليس لديك صلاحية لتنفيذ هذا الإجراء'
        else if (statusCode === 404) message = 'المورد المطلوب غير موجود'
        else if (statusCode === 409) message = 'تعارض في البيانات'
        else if (statusCode === 429) message = 'تم تجاوز الحد المسموح. حاول لاحقاً.'
        else if (statusCode >= 500) message = 'حدث خطأ في الخادم. حاول لاحقاً.'
        else message = 'حدث خطأ غير متوقع'
    }

    return {
        isApiError: true,
        message: String(message),
        code: String(code),
        statusCode: Number(statusCode) || 0,
    }
}

/**
 * Unwrap `{ message, data }` API responses. Returns `data` (or full body if no data key).
 * @param {import('axios').AxiosResponse} response
 */
export function unwrap(response) {
    const body = response?.data
    if (body && typeof body === 'object' && 'data' in body) {
        return body.data
    }
    return body
}

export default apiClient
