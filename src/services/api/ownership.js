import apiClient, { unwrap } from './client'

export const getOwnershipStatuses = async () => {
    const data = unwrap(await apiClient.get('/ownership-statuses'))
    return data
}
