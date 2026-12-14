import { apiClient, unwrap } from './client'

/**
 * Get authenticated user's loyalty points balance.
 * @returns {Promise<{ balance: number, totalEarned: number, totalRedeemed: number }>}
 */
export const getLoyaltyBalance = () => apiClient.get('/loyalty/me/balance').then(unwrap)

/**
 * Get authenticated user's redeem key.
 * @returns {Promise<{ redeemKey: string }>}
 */
export const getLoyaltyRedeemKey = () => apiClient.get('/loyalty/me/redeem-key').then(unwrap)

/**
 * Get available loyalty rewards.
 * @param {{ affordable?: boolean | string }} [params]
 */
export const getLoyaltyRewards = (params = {}) => {
    const query = {}
    if (params.affordable !== undefined && params.affordable !== '') {
        query.affordable = String(params.affordable)
    }
    return apiClient.get('/loyalty/rewards', { params: query }).then(unwrap)
}

/**
 * Claim fuel points from a scanned QR code.
 * @param {{ qrCodeData: string, scannedAt?: number }} payload
 */
export const claimFuelPoints = ({ qrCodeData, scannedAt }) =>
    apiClient
        .post('/loyalty/fuel/claim', {
            qrCodeData,
            ...(scannedAt !== undefined ? { scannedAt } : {}),
        })
        .then(unwrap)

/**
 * Verify a reward redemption QR code.
 * @param {{ qrCodeData: string }} payload
 */
export const verifyRedemption = ({ qrCodeData }) =>
    apiClient.post('/loyalty/redemptions/verify', { qrCodeData }).then(unwrap)

/**
 * Get authenticated worker's profile and outlet details.
 */
export const getWorkerProfile = () => apiClient.get('/loyalty/worker/me').then(unwrap)

/**
 * Report a fuel QR code as a worker.
 * @param {{ qrCodeData: string }} payload
 */
export const reportFuelQr = ({ qrCodeData }) =>
    apiClient.post('/loyalty/fuel/report', { qrCodeData }).then(unwrap)

/**
 * Admin: list all loyalty workers.
 */
export const getAdminWorkers = () =>
    apiClient.get('/loyalty/admin/workers', { params: { _t: Date.now() } }).then(unwrap)

/**
 * Admin: create a new loyalty worker.
 * @param {{ phone: string, password: string, firstName?: string, lastName?: string, outletType?: 'gas_station' | 'grocery_store' }} payload
 */
export const createAdminWorker = ({ phone, password, firstName, lastName, outletType }) =>
    apiClient
        .post('/loyalty/admin/workers', {
            phone,
            password,
            ...(firstName !== undefined && firstName !== '' ? { firstName } : {}),
            ...(lastName !== undefined && lastName !== '' ? { lastName } : {}),
            ...(outletType !== undefined && outletType !== '' ? { outletType } : {}),
        })
        .then(unwrap)

/**
 * Admin: update a loyalty worker's active status.
 * @param {string} id
 * @param {{ isActive: boolean }} payload
 */
export const updateAdminWorker = (id, { isActive }) =>
    apiClient.patch(`/loyalty/admin/workers/${encodeURIComponent(id)}`, { isActive }).then(unwrap)

/**
 * Admin: get loyalty fraud report for a given number of days.
 * @param {{ days: string | number }} params
 */
export const getAdminFraudReport = ({ days }) =>
    apiClient.get('/loyalty/admin/fraud-report', { params: { days: String(days) } }).then(unwrap)
