import apiClient, { unwrap } from './client'
import { cleanQueryParams } from '@/utils/queryParams'

/** @param {Record<string, unknown>} [params] */
export const getListings = async (params = {}) => {
    const data = unwrap(
        await apiClient.get('/listings', { params: cleanQueryParams(params) }),
    )
    return data
}

/** Approved car listings — preferred for cars browse / featured cars. */
/** @param {Record<string, unknown>} [params] */
export const getCarListings = async (params = {}) => {
    const data = unwrap(
        await apiClient.get('/listings/cars', { params: cleanQueryParams(params) }),
    )
    return data
}

/** Approved real-estate listings — preferred for RE browse / featured RE. */
/** @param {Record<string, unknown>} [params] */
export const getRealEstateListings = async (params = {}) => {
    const data = unwrap(
        await apiClient.get('/listings/real-estate', {
            params: cleanQueryParams(params),
        }),
    )
    return data
}

/** @param {string} id */
export const getListingById = async (id) => {
    const data = unwrap(await apiClient.get(`/listings/${id}`))
    return data
}

export const getMyListings = async () => {
    const data = unwrap(await apiClient.get('/listings/mine'))
    return data
}

/**
 * Create listing — multipart/form-data with `data` (JSON string) and optional `images`.
 * @param {Record<string, unknown>} payload
 * @param {File[] | FileList} [files]
 */
export const createListing = async (payload, files = []) => {
    const formData = new FormData()
    formData.append('data', JSON.stringify(payload))
    const list = Array.from(files ?? [])
    list.forEach((file) => formData.append('images', file))
    const data = unwrap(await apiClient.post('/listings', formData))
    return data
}

/** @param {string} id @param {Record<string, unknown>} payload */
export const updateListing = async (id, payload) => {
    const data = unwrap(await apiClient.patch(`/listings/${id}`, payload))
    return data
}

/** @param {string} id */
export const deleteListing = async (id) => {
    const data = unwrap(await apiClient.delete(`/listings/${id}`))
    return data
}

/** Resubmit a rejected listing */
/** @param {string} id */
export const submitListing = async (id) => {
    const data = unwrap(await apiClient.patch(`/listings/${id}/submit`))
    return data
}
