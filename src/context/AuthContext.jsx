import { createContext, useContext, useMemo, useState } from 'react'

/** @type {import('react').Context<{ user: import('@/types').User | null, isAuthenticated: boolean, setUser: (user: import('@/types').User | null) => void }>} */
const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)

    const value = useMemo(
        () => ({
            user,
            isAuthenticated: Boolean(user),
            setUser,
        }),
        [user],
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
