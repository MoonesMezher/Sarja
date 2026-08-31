/**
 * Build query params for Axios: omit undefined/null/'' ; keep 0 and false.
 * @param {Record<string, unknown>} params
 * @returns {Record<string, unknown>}
 */
export const cleanQueryParams = (params = {}) => {
    const out = {}
    for (const [key, value] of Object.entries(params)) {
        if (value === undefined || value === null) continue
        if (value === '') continue
        out[key] = value
    }
    return out
}
