import apiClient, { unwrap } from './client'

/**
 * GET /categories — hierarchical tree:
 * `{ categories: [{ id, parentId, name, type, level, children[] }] }`
 * `type`: `real_estate` | `car`. `level`: `main` | `sub` | `detail`.
 */
export const getCategories = async () => {
    const data = unwrap(await apiClient.get('/categories'))
    return data
}

/** @param {string} id */
export const getCategoryById = async (id) => {
    const data = unwrap(await apiClient.get(`/categories/${id}`))
    return data
}

/** @param {Record<string, unknown>} payload */
export const createCategory = async (payload) => {
    const data = unwrap(await apiClient.post('/categories', payload))
    return data
}

/** @param {string} id @param {Record<string, unknown>} payload */
export const updateCategory = async (id, payload) => {
    const data = unwrap(await apiClient.patch(`/categories/${id}`, payload))
    return data
}

/** @param {string} id */
export const deleteCategory = async (id) => {
    const data = unwrap(await apiClient.delete(`/categories/${id}`))
    return data
}
