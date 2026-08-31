import { useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Building2, Car, House, LayoutDashboard, LogIn, Search, Shield, UserPlus } from 'lucide-react'
import { Logo } from '@/components/ui/Logo'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { ROUTES, searchPath } from '@/constants/routes'
import { useAuth } from '@/context/AuthContext'
import { cn } from '@/lib/cn'

/** @param {{ isActive: boolean }} props @param {string} [extra] */
const navLinkClass =
    (extra) =>
    ({ isActive }) =>
        cn(
            'focus-ring cursor-pointer rounded-lg px-3 py-2 text-base font-medium transition-colors',
            isActive ? 'bg-gold/20 text-gold-light' : 'text-surface/80 hover:bg-white/10 hover:text-surface',
            extra,
        )

/**
 * @param {{ className?: string }} props
 */
export const Header = ({ className }) => {
    const { isAuthenticated, isAdmin } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()
    const [query, setQuery] = useState('')

    const goToSearch = () => {
        const q = query.trim()
        if (q) {
            navigate(searchPath(q))
            return
        }
        if (location.pathname === ROUTES.search) return
        navigate(ROUTES.search)
    }

    return (
        <header className={cn('hidden border-b border-white/5 bg-dark text-surface md:block', className)}>
            <Container className="flex h-20 items-center justify-between gap-4 lg:h-24 xl:gap-6">
                <Link
                    to={ROUTES.home}
                    className="focus-ring flex shrink-0 items-center overflow-visible rounded-lg"
                >
                    <Logo size="sm" showText={false} />
                </Link>

                <nav
                    className="flex flex-1 items-center justify-center gap-0.5 lg:gap-1 xl:gap-2"
                    aria-label="التنقل الرئيسي"
                >
                    <NavLink to={ROUTES.home} end className={navLinkClass('icon-row')}>
                        <House className="size-4 shrink-0" aria-hidden />
                        الرئيسية
                    </NavLink>
                    <NavLink to={ROUTES.cars} className={navLinkClass('icon-row')}>
                        <Car className="size-4 shrink-0" aria-hidden />
                        السيارات
                    </NavLink>
                    <NavLink to={ROUTES.realEstate} className={navLinkClass('icon-row')}>
                        <Building2 className="size-4 shrink-0" aria-hidden />
                        العقارات
                    </NavLink>
                    {isAuthenticated && (
                        <NavLink to={ROUTES.dashboard} className={navLinkClass('icon-row')}>
                            <LayoutDashboard className="size-4 shrink-0" aria-hidden />
                            <span className="hidden xl:inline">حسابي</span>
                        </NavLink>
                    )}
                    {isAdmin && (
                        <NavLink to={ROUTES.admin} className={navLinkClass('icon-row')}>
                            <Shield className="size-4 shrink-0" aria-hidden />
                            <span className="hidden xl:inline">الإدارة</span>
                        </NavLink>
                    )}
                </nav>

                <div className="flex shrink-0 items-center gap-2 lg:gap-3">
                    <Link
                        to={ROUTES.search}
                        className="focus-ring flex size-10 cursor-pointer items-center justify-center rounded-full text-surface/90 transition-colors hover:bg-white/10 xl:hidden"
                        aria-label="بحث في الموقع"
                    >
                        <Search className="size-5" aria-hidden />
                    </Link>
                    <form
                        className="relative hidden xl:block"
                        role="search"
                        onSubmit={(e) => {
                            e.preventDefault()
                            goToSearch()
                        }}
                    >
                        <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-gold/70" />
                        <input
                            type="search"
                            placeholder="بحث..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onFocus={goToSearch}
                            className="focus-ring w-44 cursor-pointer rounded-full border border-white/10 bg-white/5 py-2 pe-4 ps-9 text-start text-base text-surface placeholder:text-surface/50 transition-colors hover:border-gold/30 focus:border-gold/50 xl:w-52"
                            aria-label="بحث في الموقع"
                        />
                    </form>
                    {!isAuthenticated && (
                        <>
                            <Link
                                to={ROUTES.login}
                                className="focus-ring icon-row cursor-pointer rounded-lg px-3 py-2 text-base font-medium text-surface/90 transition-colors hover:bg-white/10"
                            >
                                <LogIn className="size-4 shrink-0" aria-hidden />
                                <span className="hidden lg:inline">دخول</span>
                            </Link>
                            <Link to={ROUTES.signup}>
                                <Button size="sm" className="icon-row px-4 py-2 shadow-card">
                                    <UserPlus className="size-4 shrink-0" aria-hidden />
                                    <span className="hidden lg:inline">تسجيل</span>
                                </Button>
                            </Link>
                        </>
                    )}
                </div>
            </Container>
        </header>
    )
}
