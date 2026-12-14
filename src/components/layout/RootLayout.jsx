import { useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { PageTransition } from './PageTransition'
import { ScrollToTop } from './ScrollToTop'
import { ROUTES } from '@/constants/routes'

const LANDING_PATHS = [ROUTES.home]
const AUTH_PATHS = [ROUTES.login, ROUTES.signup, ROUTES.forgotPassword]
const MINIMAL_CHROME_PATHS = [...AUTH_PATHS, ROUTES.createCar, ROUTES.createRealEstate]

export const RootLayout = () => {
    const { pathname } = useLocation()
    const isLanding = LANDING_PATHS.includes(pathname)
    const isMinimalChrome = MINIMAL_CHROME_PATHS.some((p) => pathname === p)
    const isAdmin = pathname.startsWith(ROUTES.admin)

    return (
        <div className="flex min-h-screen min-w-0 flex-col overflow-x-clip" dir="rtl" lang="ar">
            <ScrollToTop />
            {!isMinimalChrome && !isAdmin && <Header />}
            <main id="main-content" className="w-full min-w-0 flex-1 overflow-x-clip" role="main">
                <PageTransition />
            </main>
            {!isLanding && !isMinimalChrome && !isAdmin && <Footer />}
        </div>
    )
}
