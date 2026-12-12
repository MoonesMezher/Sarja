import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from 'react'
import {
    clearSession,
    getAdminDashboardStats,
    getProfile,
    getStoredDashboardStats,
    getStoredToken,
    getStoredUser,
    login as loginRequest,
    logout as logoutRequest,
    register as registerRequest,
    setDashboardStats,
    setSession,
} from '@/services/api'
import { mapUser } from '@/utils/listingMappers'
import { queryClient } from '@/lib/query-client'
import { queryKeys } from '@/lib/query-keys'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
    const [user, setUserState] = useState(() => mapUser(getStoredUser()))
    const [token, setToken] = useState(() => getStoredToken())
    const [dashboardStats, setDashboardStatsState] = useState(() => getStoredDashboardStats())
    const [isBootstrapping, setIsBootstrapping] = useState(() => Boolean(getStoredToken()))

    const setUser = useCallback((next) => {
        const mapped = next ? mapUser(next) ?? next : null
        setUserState(mapped)
        if (!mapped) {
            clearSession()
            setToken(null)
            setDashboardStatsState(null)
            queryClient.removeQueries({ queryKey: queryKeys.me })
        } else {
            setSession(getStoredToken(), mapped)
        }
    }, [])

    const refreshAdminStats = useCallback(async () => {
        try {
            const stats = await getAdminDashboardStats()
            if (stats && typeof stats === 'object') {
                setDashboardStats(stats)
                setDashboardStatsState(stats)
                queryClient.setQueryData(queryKeys.adminDashboardStats, stats)
                return stats
            }
        } catch {
            // Stats are non-critical; leave previous / null
        }
        return null
    }, [])

    const applySession = useCallback((accessToken, apiUser, stats = null) => {
        const mapped = mapUser(apiUser)
        setSession(accessToken, mapped)
        setToken(accessToken)
        setUserState(mapped)
        queryClient.setQueryData(queryKeys.me, mapped)
        if (stats) {
            setDashboardStats(stats)
            setDashboardStatsState(stats)
        } else {
            setDashboardStats(null)
            setDashboardStatsState(null)
        }
        return mapped
    }, [])

    const login = useCallback(
        async (phone, password) => {
            const data = await loginRequest({ phone, password })
            const mapped = applySession(data.accessToken, data.user, null)
            if (mapped?.role === 'admin') {
                await refreshAdminStats()
            }
            return mapped
        },
        [applySession, refreshAdminStats],
    )

    const register = useCallback(
        async (payload) => {
            const data = await registerRequest(payload)
            return applySession(data.accessToken, data.user, null)
        },
        [applySession],
    )

    const logout = useCallback(async () => {
        try {
            if (getStoredToken()) {
                await logoutRequest()
            }
        } catch {
            // Always clear local session even if server logout fails
        } finally {
            clearSession()
            setToken(null)
            setUserState(null)
            setDashboardStatsState(null)
            queryClient.clear()
        }
    }, [])

    useEffect(() => {
        const onUnauthorized = () => {
            setToken(null)
            setUserState(null)
            setDashboardStatsState(null)
            queryClient.clear()
        }
        window.addEventListener('sarja:unauthorized', onUnauthorized)
        return () => window.removeEventListener('sarja:unauthorized', onUnauthorized)
    }, [])

    useEffect(() => {
        let cancelled = false

        const bootstrap = async () => {
            const storedToken = getStoredToken()
            if (!storedToken) {
                setIsBootstrapping(false)
                return
            }

            try {
                const data = await getProfile()
                if (cancelled) return
                const mapped = mapUser(data?.user ?? data)
                if (mapped) {
                    setSession(storedToken, mapped)
                    setUserState(mapped)
                    queryClient.setQueryData(queryKeys.me, mapped)
                    if (mapped.role === 'admin') {
                        await refreshAdminStats()
                    }
                }
            } catch (err) {
                if (cancelled) return
                // 401: session invalid — clear. Other errors: keep stored login user if present.
                if (err?.statusCode === 401 || !getStoredUser()) {
                    clearSession()
                    setToken(null)
                    setUserState(null)
                    setDashboardStatsState(null)
                }
            } finally {
                if (!cancelled) setIsBootstrapping(false)
            }
        }

        bootstrap()
        return () => {
            cancelled = true
        }
    }, [refreshAdminStats])

    const value = useMemo(
        () => ({
            user,
            token,
            dashboardStats,
            isAuthenticated: Boolean(user && token),
            isAdmin: user?.role === 'admin',
            isBootstrapping,
            setUser,
            login,
            register,
            logout,
            refreshAdminStats,
        }),
        [
            user,
            token,
            dashboardStats,
            isBootstrapping,
            setUser,
            login,
            register,
            logout,
            refreshAdminStats,
        ],
    )

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider')
    }
    return context
}
