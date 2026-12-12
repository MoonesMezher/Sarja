import apiClient, { unwrap } from './client'
import { cleanQueryParams } from '@/utils/queryParams'

/**
 * GET /cars/brands — returns array of `{ id, name, createdAt, updatedAt }`.
 */
export const getCarBrands = async () => {
    const data = unwrap(await apiClient.get('/cars/brands'))
    return Array.isArray(data) ? data : (data?.brands ?? [])
}

/** @param {{ name: string }} payload */
export const createCarBrand = async (payload) => {
    const data = unwrap(await apiClient.post('/cars/brands', payload))
    return data
}

/** @param {string} id @param {{ name: string }} payload */
export const updateCarBrand = async (id, payload) => {
    const data = unwrap(await apiClient.patch(`/cars/brands/${id}`, payload))
    return data
}

/** @param {string} id */
export const deleteCarBrand = async (id) => {
    const data = unwrap(await apiClient.delete(`/cars/brands/${id}`))
    return data
}

/**
 * GET /cars/brands/{brandId}/models — returns array of `{ id, name, bodyTypes? }`.
 * @param {string} brandId
 * @param {{ bodyType?: string }} [params]
 */
export const getCarModelsByBrand = async (brandId, params = {}) => {
    const data = unwrap(
        await apiClient.get(`/cars/brands/${brandId}/models`, {
            params: cleanQueryParams(params),
        }),
    )
    return Array.isArray(data) ? data : (data?.models ?? [])
}

/** @param {string} brandId @param {{ name: string }} payload */
export const createCarModel = async (brandId, payload) => {
    const data = unwrap(await apiClient.post(`/cars/brands/${brandId}/models`, payload))
    return data
}

/** @param {string} brandId @param {string} id @param {{ name: string }} payload */
export const updateCarModel = async (brandId, id, payload) => {
    const data = unwrap(await apiClient.patch(`/cars/brands/${brandId}/models/${id}`, payload))
    return data
}

/** @param {string} brandId @param {string} id */
export const deleteCarModel = async (brandId, id) => {
    const data = unwrap(await apiClient.delete(`/cars/brands/${brandId}/models/${id}`))
    return data
}

/**
 * GET /cars/classes — returns body type strings e.g. `['sedan', 'suv', ...]`.
 */
export const getCarClasses = async () => {
    const data = unwrap(await apiClient.get('/cars/classes'))
    return Array.isArray(data) ? data : (data?.classes ?? [])
}
