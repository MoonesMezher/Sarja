import apiClient, { unwrap } from './client'

/** @param {{ phone: string }} payload */
export const sendRegisterOtp = async (payload) => {
    const data = unwrap(await apiClient.post('/auth/send-register-otp', payload))
    return data
}

/** @param {{ phone: string, code: string }} payload */
export const verifyRegistrationCode = async (payload) => {
    const data = unwrap(await apiClient.post('/auth/verify-registration-code', payload))
    return data
}

/** @param {{ phone: string }} payload */
export const resendRegisterOtp = async (payload) => {
    const data = unwrap(await apiClient.post('/auth/resend-register-otp', payload))
    return data
}

/**
 * @param {{
 *   firstName: string,
 *   middleName?: string,
 *   lastName: string,
 *   phone: string,
 *   code: string,
 *   location: string,
 *   email: string,
 *   password: string,
 * }} payload
 */
export const register = async (payload) => {
    const data = unwrap(await apiClient.post('/auth/register', payload))
    return data
}

/** @param {{ phone: string, password: string }} credentials */
export const login = async (credentials) => {
    const data = unwrap(await apiClient.post('/auth/login', credentials))
    return data
}

/** @param {{ phone: string }} payload */
export const forgotPassword = async (payload) => {
    const data = unwrap(await apiClient.post('/auth/forgot-password', payload))
    return data
}

/** @param {{ phone: string, code: string }} payload */
export const verifyResetCode = async (payload) => {
    const data = unwrap(await apiClient.post('/auth/verify-reset-code', payload))
    return data
}

/** @param {{ phone: string, newPassword: string }} payload */
export const resetPassword = async (payload) => {
    const data = unwrap(await apiClient.post('/auth/reset-password', payload))
    return data
}

/** @param {{ phone: string }} payload */
export const resendResetPasswordOtp = async (payload) => {
    const data = unwrap(await apiClient.post('/auth/resend-reset-password-otp', payload))
    return data
}

/** Admin dashboard stats — `{ total, pending, approved, featured, archived }` */
export const getAdminDashboardStats = async () => {
    const data = unwrap(await apiClient.get('/auth/admin/dashboard-stats'))
    return data
}

/** @param {{ password: string }} payload */
export const deleteAccount = async (payload) => {
    const data = unwrap(await apiClient.delete('/auth/account', { data: payload }))
    return data
}

/** @returns {Promise<{ user: import('@/types').ApiUser }>} */
export const getProfile = async () => {
    const data = unwrap(await apiClient.get('/users/me'))
    return data
}

/**
 * @param {{
 *   firstName?: string,
 *   middleName?: string,
 *   lastName?: string,
 *   phone?: string,
 *   location?: string,
 * }} payload
 */
export const updateProfile = async (payload) => {
    const data = unwrap(await apiClient.patch('/users/me', payload))
    return data
}

/** @param {{ currentPassword: string, newPassword: string }} payload */
export const changePassword = async (payload) => {
    const data = unwrap(await apiClient.patch('/users/change-password', payload))
    return data
}

/** Revoke current JWT token on the server. */
export const logout = async () => {
    const data = unwrap(await apiClient.post('/auth/logout'))
    return data
}
