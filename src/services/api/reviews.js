import apiClient, { unwrap } from './client'

/**
 * @param {string} listingId
 * @param {{ rating: number, comment?: string }} payload
 */
export const createReview = async (listingId, payload) => {
    const data = unwrap(
        await apiClient.post(`/reviews/listings/${listingId}`, payload),
    )
    return data
}

/** @param {string} listingId */
export const getListingReviews = async (listingId) => {
    const data = unwrap(await apiClient.get(`/reviews/listings/${listingId}`))
    return data
}

/**
 * @param {string} id
 * @param {{ rating?: number, comment?: string }} payload
 */
export const updateReview = async (id, payload) => {
    const data = unwrap(await apiClient.patch(`/reviews/${id}`, payload))
    return data
}

/** @param {string} id */
export const deleteReview = async (id) => {
    const data = unwrap(await apiClient.delete(`/reviews/${id}`))
    return data
}
