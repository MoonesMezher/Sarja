import apiClient, { unwrap } from './client'
import { cleanQueryParams } from '@/utils/queryParams'

/** @param {Record<string, unknown>} [params] */
export const getAdminListings = async (params = {}) => {
    const data = unwrap(
        await apiClient.get('/admin/listings', { params: cleanQueryParams(params) }),
    )
    return data
}

/** Admin car listings. */
/** @param {Record<string, unknown>} [params] */
export const getAdminCarListings = async (params = {}) => {
    const data = unwrap(
        await apiClient.get('/admin/listings/cars', {
            params: cleanQueryParams(params),
        }),
    )
    return data
}

/** Admin real-estate listings. */
/** @param {Record<string, unknown>} [params] */
export const getAdminRealEstateListings = async (params = {}) => {
    const data = unwrap(
        await apiClient.get('/admin/listings/real-estate', {
            params: cleanQueryParams(params),
        }),
    )
    return data
}

/**
 * Fetch admin cars + real-estate and merge (when both types are needed).
 * @param {Record<string, unknown>} [params]
 */
export const getAdminListingsByType = async (params = {}) => {
    const { kind, ...rest } = params
    if (kind === 'car') return getAdminCarListings(rest)
    if (kind === 'real_estate' || kind === 'real-estate') {
        return getAdminRealEstateListings(rest)
    }

    const [cars, realEstate] = await Promise.all([
        getAdminCarListings(rest),
        getAdminRealEstateListings(rest),
    ])
    const listings = [...(cars?.listings ?? []), ...(realEstate?.listings ?? [])]
    listings.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    return { listings }
}

/** @param {string} id */
export const approveListing = async (id) => {
    const data = unwrap(await apiClient.patch(`/admin/listings/${id}/approve`))
    return data
}

/** @param {string} id */
export const rejectListing = async (id) => {
    const data = unwrap(await apiClient.patch(`/admin/listings/${id}/reject`))
    return data
}

/** @param {string} id */
export const archiveListing = async (id) => {
    const data = unwrap(await apiClient.patch(`/admin/listings/${id}/archive`))
    return data
}

/** @param {string} id */
export const restoreListing = async (id) => {
    const data = unwrap(await apiClient.patch(`/admin/listings/${id}/restore`))
    return data
}

/** @param {string} id */
export const toggleFeatured = async (id) => {
    const data = unwrap(await apiClient.patch(`/admin/listings/${id}/featured`))
    return data
}

/** Admin update listing fields */
/** @param {string} id @param {Record<string, unknown>} payload */
export const adminUpdateListing = async (id, payload) => {
    const data = unwrap(await apiClient.patch(`/admin/listings/${id}`, payload))
    return data
}

/** Admin permanently delete listing */
/** @param {string} id */
export const adminDeleteListing = async (id) => {
    const data = unwrap(await apiClient.delete(`/admin/listings/${id}`))
    return data
}
