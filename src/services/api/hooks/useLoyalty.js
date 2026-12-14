import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import * as loyaltyApi from '@/services/api/loyalty'
import { queryKeys } from '@/lib/query-keys'

/** User: GET /loyalty/me/balance */
export const useLoyaltyBalance = (options = {}) =>
    useQuery({
        queryKey: queryKeys.loyaltyBalance,
        queryFn: () => loyaltyApi.getLoyaltyBalance(),
        ...options,
    })

/** User: GET /loyalty/me/redeem-key */
export const useLoyaltyRedeemKey = (options = {}) =>
    useQuery({
        queryKey: queryKeys.loyaltyRedeemKey,
        queryFn: () => loyaltyApi.getLoyaltyRedeemKey(),
        ...options,
    })

/** User: GET /loyalty/rewards */
export const useLoyaltyRewards = (params = {}, options = {}) =>
    useQuery({
        queryKey: queryKeys.loyaltyRewards(params),
        queryFn: () => loyaltyApi.getLoyaltyRewards(params),
        ...options,
    })

/** User: POST /loyalty/fuel/claim */
export const useClaimFuelPointsMutation = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (payload) => loyaltyApi.claimFuelPoints(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.loyaltyBalance })
            queryClient.invalidateQueries({ queryKey: ['loyalty', 'rewards'] })
        },
    })
}

/** POST /loyalty/redemptions/verify */
export const useVerifyRedemptionMutation = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (payload) => loyaltyApi.verifyRedemption(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.loyaltyBalance })
            queryClient.invalidateQueries({ queryKey: ['loyalty', 'rewards'] })
        },
    })
}

/** Worker: GET /loyalty/worker/me (strips signingKey before caching) */
export const useWorkerProfile = (options = {}) =>
    useQuery({
        queryKey: queryKeys.loyaltyWorkerMe,
        queryFn: async () => {
            const data = await loyaltyApi.getWorkerProfile()
            if (!data || typeof data !== 'object') return data
            const { signingKey: _omitted, ...safeProfile } = data
            return safeProfile
        },
        retry: false,
        ...options,
    })

/** Worker: POST /loyalty/fuel/report */
export const useReportFuelQrMutation = () =>
    useMutation({
        mutationFn: (payload) => loyaltyApi.reportFuelQr(payload),
    })

/** Admin: GET /loyalty/admin/workers */
export const useAdminWorkers = (options = {}) =>
    useQuery({
        queryKey: queryKeys.loyaltyAdminWorkers,
        queryFn: async () => {
            const data = await loyaltyApi.getAdminWorkers()
            return Array.isArray(data) ? data : []
        },
        refetchOnMount: 'always',
        ...options,
    })

/** Admin: POST /loyalty/admin/workers */
export const useCreateAdminWorkerMutation = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (payload) => loyaltyApi.createAdminWorker(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.loyaltyAdminWorkers })
        },
    })
}

/** Admin: PATCH /loyalty/admin/workers/{id} */
export const useUpdateAdminWorkerMutation = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({ id, isActive }) => loyaltyApi.updateAdminWorker(id, { isActive }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.loyaltyAdminWorkers })
        },
    })
}

/** Admin: GET /loyalty/admin/fraud-report */
export const useAdminFraudReport = (days, options = {}) =>
    useQuery({
        queryKey: queryKeys.loyaltyAdminFraudReport(days),
        queryFn: async () => {
            const data = await loyaltyApi.getAdminFraudReport({ days })
            return data ?? null
        },
        enabled: days !== undefined && days !== null && String(days).trim() !== '',
        ...options,
    })
