import apiClient, { unwrap } from './client'
import { cleanQueryParams } from '@/utils/queryParams'

/** @param {Record<string, unknown>} [params] */
export const getAdminUsers = async (params = {}) => {
    const data = unwrap(
        await apiClient.get('/admin/users', { params: cleanQueryParams(params) }),
    )
    return data
}

/** @param {string} id */
export const getAdminUserById = async (id) => {
    const data = unwrap(await apiClient.get(`/admin/users/${id}`))
    return data
}

/** @param {string} id @param {{ status: 'active' | 'suspended' }} payload */
export const updateUserStatus = async (id, payload) => {
    const data = unwrap(await apiClient.patch(`/admin/users/${id}/status`, payload))
    return data
}
