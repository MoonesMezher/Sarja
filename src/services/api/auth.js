import apiClient from './client'

/** @returns {Promise<import('@/types').User | null>} */
export const getCurrentUser = async () => {
    try {
        const { data } = await apiClient.get('/auth/me')
        return data
    } catch {
        return null
    }
}

/** @param {{ email: string, password: string }} credentials */
export const login = async (credentials) => {
    const { data } = await apiClient.post('/auth/login', credentials)
    return data
}

/** @param {Record<string, string>} payload */
export const signup = async (payload) => {
    const { data } = await apiClient.post('/auth/signup', payload)
    return data
}

export const logout = async () => {
    await apiClient.post('/auth/logout')
}
