import apiClient, { unwrap } from './client'
import { cleanQueryParams } from '@/utils/queryParams'

/**
 * GET /locations/governorates
 * @param {{ includeDistricts?: 'true' | 'false' | boolean, search?: string }} [params]
 */
export const getGovernorates = async (params = {}) => {
    const data = unwrap(
        await apiClient.get('/locations/governorates', {
            params: cleanQueryParams(params),
        }),
    )
    return Array.isArray(data) ? data : (data?.governorates ?? [])
}

/** @param {number | string} id */
export const getGovernorateById = async (id) => {
    const data = unwrap(await apiClient.get(`/locations/governorates/${id}`))
    return data
}

/**
 * GET /locations/governorates/{governorateId}/districts
 * @param {number | string} governorateId
 * @param {{ page?: number, limit?: number, all?: 'true' | 'false' | boolean, search?: string }} [params]
 */
export const getDistrictsByGovernorate = async (governorateId, params = {}) => {
    const data = unwrap(
        await apiClient.get(`/locations/governorates/${governorateId}/districts`, {
            params: cleanQueryParams({ all: 'true', ...params }),
        }),
    )
    if (Array.isArray(data)) return { districts: data, pagination: null }
    return {
        districts: data?.districts ?? [],
        pagination: data?.pagination ?? null,
    }
}

/**
 * GET /locations/districts/{districtId}/villages
 * @param {number | string} districtId
 * @param {{ page?: number, limit?: number, all?: 'true' | 'false' | boolean, search?: string }} [params]
 */
export const getVillagesByDistrict = async (districtId, params = {}) => {
    const data = unwrap(
        await apiClient.get(`/locations/districts/${districtId}/villages`, {
            params: cleanQueryParams({ all: 'true', ...params }),
        }),
    )
    if (Array.isArray(data)) return { villages: data, pagination: null }
    return {
        villages: data?.villages ?? [],
        pagination: data?.pagination ?? null,
    }
}
