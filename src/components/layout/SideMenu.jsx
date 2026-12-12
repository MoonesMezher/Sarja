import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import {
    Archive,
    Building2,
    Car,
    CheckCircle,
    FileText,
    Home,
    House,
    Info,
    LogOut,
    Menu,
    MessageSquare,
    Phone,
    Search,
    Shield,
    Star,
    User,
    Users,
    X,
} from 'lucide-react'
import { Logo } from '@/components/ui/Logo'
import { EmailText } from '@/components/ui/EmailText'
import { PhoneNumber } from '@/components/ui/PhoneNumber'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { Button } from '@/components/ui/Button'
import { NavCountBadge } from '@/components/ui/CountBadge'
import { ROUTES } from '@/constants/routes'
import { CONFIRM_MESSAGES } from '@/constants/confirmMessages'
import { useAuth } from '@/context/AuthContext'
import { useConfirm } from '@/context/ConfirmContext'
import { cn } from '@/lib/cn'

const MENU_TRANSITION_MS = 300

const guestLinks = [
    { to: ROUTES.home, label: 'الرئيسية', icon: House, end: true },
    { to: ROUTES.search, label: 'بحث', icon: Search },
    { to: ROUTES.cars, label: 'السيارات', icon: Car },
    { to: ROUTES.realEstate, label: 'العقارات', icon: Building2 },
    { to: ROUTES.home, label: 'من نحن', icon: Info, end: true },
    { to: ROUTES.home, label: 'تواصل معنا', icon: Phone, end: true },
]

/** @param {{ isAuthenticated: boolean, isAdmin: boolean }} auth */
const buildMainLinks = ({ isAuthenticated, isAdmin }) => {
    const links = [...guestLinks]
    if (isAuthenticated) {
        links.push({ to: ROUTES.dashboard, label: 'حسابي', icon: User })
    }
    if (isAdmin) {
        links.push({ to: ROUTES.admin, label: 'الإدارة', icon: Shield })
    }
    return links
}

const sideMenuLinkClass = ({ isActive }) =>
    cn(
        'flex min-h-11 cursor-pointer items-center justify-start gap-3 rounded-xl px-3 py-2.5 text-base transition-colors',
        isActive ? 'bg-gold/10 font-bold text-gold' : 'font-medium text-dark hover:bg-dark/5',
    )

/**
 * Keeps the drawer mounted through close animation.
 * @param {boolean} open
 * @param {number} [durationMs]
 */
const useDrawerPresence = (open, durationMs = MENU_TRANSITION_MS) => {
    const [mounted, setMounted] = useState(open)
    const [visible, setVisible] = useState(open)

    useEffect(() => {
        if (open) {
            setMounted(true)
            const id = requestAnimationFrame(() => {
                requestAnimationFrame(() => setVisible(true))
            })
            return () => cancelAnimationFrame(id)
        }

        setVisible(false)
        const timer = setTimeout(() => setMounted(false), durationMs)
        return () => clearTimeout(timer)
    }, [open, durationMs])

    return { mounted, visible }
}

/** Lock body scroll while the drawer is mounted (including close animation). */
const useBodyScrollLock = (locked) => {
    useEffect(() => {
        if (!locked) return undefined
        const { overflow, paddingInlineEnd } = document.body.style
        const scrollbarGap = window.innerWidth - document.documentElement.clientWidth
        document.body.style.overflow = 'hidden'
        // Logical end side — avoids RTL layout shift / phantom horizontal scroll
        if (scrollbarGap > 0) {
            document.body.style.paddingInlineEnd = `${scrollbarGap}px`
        }
        return () => {
            document.body.style.overflow = overflow
            document.body.style.paddingInlineEnd = paddingInlineEnd
        }
    }, [locked])
}

/**
 * Shared overlay + sliding panel shell (RTL: panel on start/right).
 * @param {{
 *   visible: boolean,
 *   onClose: () => void,
 *   children: import('react').ReactNode,
 *   labelledBy?: string,
 * }} props
 */
const DrawerShell = ({ visible, onClose, children, labelledBy }) => {
    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === 'Escape') onClose()
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [onClose])

    return (
        <div
            className="fixed inset-0 z-[60] overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
        >
            <button
                type="button"
                className={cn(
                    'absolute inset-0 z-0 cursor-pointer bg-black/50 transition-opacity duration-300 ease-out',
                    visible ? 'opacity-100' : 'opacity-0',
                )}
                onClick={onClose}
                aria-label="إغلاق القائمة"
            />
            <div
                className={cn(
                    'absolute inset-y-0 start-0 z-10 flex w-[min(85vw,320px)] max-w-full flex-col bg-dark shadow-2xl transition-transform duration-300 ease-out',
                    'pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]',
                    // RTL: start = right; translate-x-full slides further off toward the right
                    visible ? 'translate-x-0' : 'translate-x-full',
                )}
            >
                {children}
            </div>
        </div>
    )
}

/**
 * @param {{ isAuthenticated: boolean, user: { email?: string, phone?: string } | null | undefined }} props
 */
const DrawerUserMeta = ({ isAuthenticated, user }) => {
    if (!isAuthenticated || (!user?.email && !user?.phone)) return null
    return (
        <div className="mt-2 space-y-1 text-center">
            {user?.email && <EmailText className="text-sm text-surface/60">{user.email}</EmailText>}
            {user?.phone && <PhoneNumber className="text-sm text-surface/60">{user.phone}</PhoneNumber>}
        </div>
    )
}

/**
 * @param {{ open: boolean, onClose: () => void }} props
 */
const MainSideMenu = ({ open, onClose }) => {
    const { isAuthenticated, isAdmin, user, logout } = useAuth()
    const confirm = useConfirm()
    const { mounted, visible } = useDrawerPresence(open)

    useBodyScrollLock(mounted)

    if (!mounted) return null

    const links = buildMainLinks({ isAuthenticated, isAdmin })

    const handleLogout = async () => {
        const ok = await confirm(CONFIRM_MESSAGES.logout)
        if (!ok) return
        logout()
        onClose()
    }

    return (
        <DrawerShell visible={visible} onClose={onClose} labelledBy="side-menu-title">
            <div className="relative flex shrink-0 flex-col items-center px-5 pb-6 pt-4">
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute end-3 top-3 flex size-11 cursor-pointer items-center justify-center rounded-full text-surface/80 transition-colors hover:bg-white/10 hover:text-surface"
                    aria-label="إغلاق القائمة"
                >
                    <X className="size-5" aria-hidden />
                </button>
                <Logo size="lg" />
                <p id="side-menu-title" className="mt-3 text-center text-base font-medium text-gold-light">
                    سرجة للعقارات والسيارات
                </p>
                <DrawerUserMeta isAuthenticated={isAuthenticated} user={user} />
            </div>

            <div className="flex min-h-0 flex-1 flex-col rounded-t-[28px] bg-surface px-4 pb-6 pt-6 sm:px-5">
                <nav
                    className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto overscroll-contain"
                    aria-label="القائمة الرئيسية"
                >
                    {links.map(({ to, label, icon: Icon, end }) => (
                        <NavLink
                            key={label}
                            to={to}
                            end={end}
                            onClick={onClose}
                            className={sideMenuLinkClass}
                        >
                            <Icon className="size-5 shrink-0 text-gold" aria-hidden />
                            <span className="text-start">{label}</span>
                        </NavLink>
                    ))}

                    <div className="my-3 border-t border-dark/10" role="separator" />

                    {isAuthenticated ? (
                        <button
                            type="button"
                            onClick={handleLogout}
                            className="flex min-h-11 cursor-pointer items-center justify-start gap-3 rounded-xl px-3 py-2.5 text-base font-medium text-danger transition-colors hover:bg-danger/5"
                        >
                            <LogOut className="size-5 shrink-0" aria-hidden />
                            <span className="text-start">تسجيل الخروج</span>
                        </button>
                    ) : (
                        <Link to={ROUTES.login} onClick={onClose} className="mt-1 block px-1">
                            <Button className="w-full" size="lg">
                                تسجيل الدخول
                            </Button>
                        </Link>
                    )}
                </nav>

                <SocialLinks className="shrink-0 pt-6" />
            </div>
        </DrawerShell>
    )
}

/**
 * @param {{ open: boolean, onClose: () => void, admin?: boolean }} props
 */
export const SideMenu = ({ open, onClose, admin = false }) => {
    if (admin) {
        return <AdminSideMenu open={open} onClose={onClose} />
    }
    return <MainSideMenu open={open} onClose={onClose} />
}

/**
 * @param {{ open: boolean, onClose: () => void }} props
 */
export const AdminSideMenu = ({ open, onClose }) => {
    const { user, logout, dashboardStats } = useAuth()
    const confirm = useConfirm()
    const pendingCount = Number(dashboardStats?.pending) || 0
    const { mounted, visible } = useDrawerPresence(open)

    useBodyScrollLock(mounted)

    const adminLinks = [
        { to: ROUTES.admin, label: 'لوحة التحكم', icon: Home },
        { to: ROUTES.adminRequests, label: 'طلبات النشر', icon: FileText, badge: 'pending' },
        { to: ROUTES.adminActive, label: 'المنشورات النشطة', icon: CheckCircle },
        { to: ROUTES.adminFeatured, label: 'المنشورات المميزة', icon: Star },
        { to: ROUTES.adminArchived, label: 'المنشورات المؤرشفة', icon: Archive },
        { to: ROUTES.adminReviews, label: 'التقييمات', icon: MessageSquare },
        { to: ROUTES.adminUsers, label: 'المستخدمون', icon: Users },
        { to: ROUTES.adminCars, label: 'دليل السيارات', icon: Car },
        { to: ROUTES.adminCategories, label: 'الفئات', icon: FileText },
        { to: ROUTES.cars, label: 'إدارة السيارات', icon: Car },
        { to: ROUTES.realEstate, label: 'إدارة العقارات', icon: Building2 },
    ]

    const handleLogout = async () => {
        const ok = await confirm(CONFIRM_MESSAGES.logout)
        if (!ok) return
        logout()
        onClose()
    }

    if (!mounted) return null

    return (
        <DrawerShell visible={visible} onClose={onClose} labelledBy="admin-side-menu-title">
            <div className="relative flex shrink-0 flex-col items-center px-5 pb-6 pt-4">
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute end-3 top-3 flex size-11 cursor-pointer items-center justify-center rounded-full text-surface/80 transition-colors hover:bg-white/10 hover:text-surface"
                    aria-label="إغلاق القائمة"
                >
                    <X className="size-5" aria-hidden />
                </button>
                <Logo size="lg" />
                <p
                    id="admin-side-menu-title"
                    className="mt-3 text-center text-base font-medium text-gold-light"
                >
                    سرجة للعقارات والسيارات
                </p>
                <DrawerUserMeta isAuthenticated user={user} />
            </div>

            <div className="flex min-h-0 flex-1 flex-col rounded-t-[28px] bg-surface px-4 pb-6 pt-6 sm:px-5">
                <div className="mb-4 flex shrink-0 items-center justify-start gap-3 px-1">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-gold">
                        <User className="size-5 text-gold" aria-hidden />
                    </div>
                    <span className="truncate text-base font-bold text-dark">
                        {user?.fullName || 'المسؤول العام'}
                    </span>
                </div>

                <nav
                    className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto overscroll-contain"
                    aria-label="قائمة الإدارة"
                >
                    {adminLinks.map(({ to, label, icon: Icon, badge }) => (
                        <NavLink
                            key={label}
                            to={to}
                            end={to === ROUTES.admin}
                            onClick={onClose}
                            className={sideMenuLinkClass}
                        >
                            <Icon className="size-5 shrink-0 text-gold" aria-hidden />
                            <span className="min-w-0 flex-1 text-start">{label}</span>
                            {badge === 'pending' ? <NavCountBadge count={pendingCount} /> : null}
                        </NavLink>
                    ))}

                    <div className="my-3 border-t border-dark/10" role="separator" />

                    <button
                        type="button"
                        onClick={handleLogout}
                        className="flex min-h-11 cursor-pointer items-center justify-start gap-3 rounded-xl px-3 py-2.5 text-base font-medium text-danger transition-colors hover:bg-danger/5"
                    >
                        <LogOut className="size-5 shrink-0" aria-hidden />
                        <span className="text-start">تسجيل الخروج</span>
                    </button>
                </nav>

                <SocialLinks className="shrink-0 pt-6" />
            </div>
        </DrawerShell>
    )
}

/**
 * @param {{
 *   onMenuOpen: () => void,
 *   showLogin?: boolean,
 *   showLogo?: boolean,
 *   showSearch?: boolean,
 *   admin?: boolean,
 *   className?: string,
 * }} props
 */
export const MobileHeader = ({
    onMenuOpen,
    showLogin = true,
    showLogo = true,
    showSearch = false,
    admin = false,
    className,
}) => {
    const { isAuthenticated } = useAuth()
    const showLoginButton = showLogin && !isAuthenticated
    const showAccountButton = showLogin && isAuthenticated && !admin

    return (
        <header
            className={cn(
                'flex h-16 items-center justify-between gap-2 px-3 min-[375px]:px-4 md:hidden',
                className,
            )}
        >
            <div className="flex min-w-0 items-center gap-2">
                <button
                    type="button"
                    onClick={onMenuOpen}
                    className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-dark transition-colors hover:bg-dark/5"
                    aria-label="فتح القائمة"
                >
                    <Menu className="size-6" aria-hidden />
                </button>
                {showLogo ? (
                    <Link
                        to={admin ? ROUTES.admin : ROUTES.home}
                        className="flex shrink-0 items-center overflow-visible"
                    >
                        <Logo size="sm" showText={false} />
                    </Link>
                ) : null}
            </div>
            <div className="flex shrink-0 items-center gap-1">
                {showSearch ? (
                    <Link
                        to={ROUTES.search}
                        className="flex size-11 cursor-pointer items-center justify-center rounded-full text-dark transition-colors hover:bg-dark/5"
                        aria-label="بحث في الموقع"
                    >
                        <Search className="size-5" aria-hidden />
                    </Link>
                ) : null}
                {showLoginButton ? (
                    <Link to={ROUTES.login} className="shrink-0">
                        <Button size="sm" className="min-h-9 px-4 py-1.5">
                            دخول
                        </Button>
                    </Link>
                ) : showAccountButton ? (
                    <Link to={ROUTES.dashboard} className="shrink-0">
                        <Button size="sm" className="min-h-9 px-4 py-1.5">
                            حسابي
                        </Button>
                    </Link>
                ) : !showSearch ? (
                    <span className="size-11 shrink-0" aria-hidden />
                ) : null}
            </div>
        </header>
    )
}
