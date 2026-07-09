import { Link, NavLink } from 'react-router-dom'
import { Car, Home, LayoutDashboard, LogIn, Search, Shield, UserPlus } from 'lucide-react'
import { Logo } from '@/components/ui/Logo'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { ROUTES } from '@/constants/routes'
import { cn } from '@/lib/cn'

const navLinkClass = ({ isActive }) =>
    cn(
        'focus-ring cursor-pointer rounded-lg px-3 py-2 text-base font-medium transition-colors',
        isActive ? 'bg-gold/20 text-gold-light' : 'text-surface/80 hover:bg-white/10 hover:text-surface',
    )

/**
 * @param {{ className?: string }} props
 */
export const Header = ({ className }) => (
    <header className={cn('hidden border-b border-white/5 bg-dark text-surface md:block', className)}>
        <Container className="flex h-16 items-center justify-between gap-4 lg:h-[4.5rem] xl:gap-6">
            <Link to={ROUTES.home} className="focus-ring shrink-0 rounded-lg">
                <Logo size="sm" showText={false} />
            </Link>

            <nav
                className="flex flex-1 items-center justify-center gap-0.5 lg:gap-1 xl:gap-2"
                aria-label="التنقل الرئيسي"
            >
                <NavLink to={ROUTES.home} className={navLinkClass}>
                    الرئيسية
                </NavLink>
                <NavLink to={ROUTES.cars} className={cn(navLinkClass, 'icon-row')}>
                    <Car className="size-4 shrink-0" aria-hidden />
                    السيارات
                </NavLink>
                <NavLink to={ROUTES.realEstate} className={cn(navLinkClass, 'icon-row')}>
                    <Home className="size-4 shrink-0" aria-hidden />
                    العقارات
                </NavLink>
                <NavLink to={ROUTES.dashboard} className={cn(navLinkClass, 'icon-row')}>
                    <LayoutDashboard className="size-4 shrink-0" aria-hidden />
                    <span className="hidden xl:inline">حسابي</span>
                </NavLink>
                <NavLink to={ROUTES.admin} className={cn(navLinkClass, 'icon-row')}>
                    <Shield className="size-4 shrink-0" aria-hidden />
                    <span className="hidden xl:inline">الإدارة</span>
                </NavLink>
            </nav>

            <div className="flex shrink-0 items-center gap-2 lg:gap-3">
                <div className="relative hidden xl:block">
                    <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-gold/70" />
                    <input
                        type="search"
                        placeholder="بحث..."
                        className="focus-ring w-44 rounded-full border border-white/10 bg-white/5 py-2 pe-4 ps-9 text-start text-base text-surface placeholder:text-surface/50 transition-colors hover:border-gold/30 focus:border-gold/50 xl:w-52"
                        aria-label="بحث في الموقع"
                    />
                </div>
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
            </div>
        </Container>
    </header>
)
