import { Navigate, useLocation } from 'react-router-dom'
import { LoadingState } from '@/components/ui'
import { useAuth } from '@/context/AuthContext'
import { ROUTES } from '@/constants/routes'

/**
 * @param {{ children: import('react').ReactNode, admin?: boolean }} props
 */
export const ProtectedRoute = ({ children, admin = false }) => {
    const { isAuthenticated, isAdmin, isBootstrapping } = useAuth()
    const location = useLocation()

    if (isBootstrapping) {
        return <LoadingState fullSection label="جاري استعادة الجلسة..." />
    }

    if (!isAuthenticated) {
        return <Navigate to={ROUTES.login} replace state={{ from: location.pathname }} />
    }

    if (admin && !isAdmin) {
        return <Navigate to={ROUTES.home} replace />
    }

    return children
}
