import apiClient, { unwrap } from './client'

export const getPendingAdminReviews = async () => {
    const data = unwrap(await apiClient.get('/admin/reviews/pending'))
    return data
}

/**
 * Approve or reject a review.
 * Swagger documents the path but omits the request body schema;
 * backend expects `{ status }` with values such as `approved` | `rejected`.
 * @param {string} id
 * @param {{ status: 'approved' | 'rejected' | string }} payload
 */
export const updateAdminReviewStatus = async (id, payload) => {
    const data = unwrap(await apiClient.patch(`/admin/reviews/${id}/status`, payload))
    return data
}

/**
 * @param {{
 *   listingId: string,
 *   userId: string,
 *   rating: number,
 *   comment?: string,
 * }} payload
 */
export const adminCreateReview = async (payload) => {
    const data = unwrap(await apiClient.post('/admin/reviews', payload))
    return data
}
