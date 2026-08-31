import { Outlet, useLocation } from 'react-router-dom'

/**
 * Remounts page content on pathname change so a short enter animation can run.
 * Header/Footer stay outside this wrapper.
 */
export const PageTransition = () => {
    const { pathname } = useLocation()

    return (
        <div key={pathname} className="page-enter">
            <Outlet />
        </div>
    )
}
