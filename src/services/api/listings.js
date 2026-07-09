import apiClient from './client'

/** @param {{ type?: 'car' | 'real-estate', category?: string, [key: string]: unknown }} [filters] */
export const getListings = async (filters = {}) => {
    const { data } = await apiClient.get('/listings', { params: filters })
    return data
}

/** @param {string} id */
export const getListingById = async (id) => {
    const { data } = await apiClient.get(`/listings/${id}`)
    return data
}

/** @param {Partial<import('@/types').Listing>} payload */
export const createListing = async (payload) => {
    const { data } = await apiClient.post('/listings', payload)
    return data
}

/** @param {string} id @param {Partial<import('@/types').Listing>} payload */
export const updateListing = async (id, payload) => {
    const { data } = await apiClient.patch(`/listings/${id}`, payload)
    return data
}

/** @param {string} id */
export const deleteListing = async (id) => {
    await apiClient.delete(`/listings/${id}`)
}

/** @param {string} id @param {'approve' | 'reject'} action */
export const moderateListing = async (id, action) => {
    const { data } = await apiClient.post(`/admin/listings/${id}/${action}`)
    return data
}
