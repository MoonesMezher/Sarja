import { Link, NavLink } from 'react-router-dom'
import {
    Archive,
    Bell,
    Building2,
    Car,
    CheckCircle,
    FileText,
    Home,
    Info,
    LogOut,
    Menu,
    Phone,
    Star,
    User,
} from 'lucide-react'
import { Logo } from '@/components/ui/Logo'
import { EmailText } from '@/components/ui/EmailText'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { Button } from '@/components/ui/Button'
import { ROUTES } from '@/constants/routes'
import { CONFIRM_MESSAGES } from '@/constants/confirmMessages'
import { useAuth } from '@/context/AuthContext'
import { useConfirm } from '@/context/ConfirmContext'
import { cn } from '@/lib/cn'

const guestLinks = [
    { to: ROUTES.home, label: 'الرئيسية', icon: Home },
    { to: ROUTES.cars, label: 'السيارات', icon: Car },
    { to: ROUTES.realEstate, label: 'العقارات', icon: Building2 },
    { to: ROUTES.home, label: 'من نحن', icon: Info },
    { to: ROUTES.home, label: 'تواصل معنا', icon: Phone },
]

const userLinks = [
    ...guestLinks,
    { to: ROUTES.dashboard, label: 'حسابي', icon: User },
    { to: ROUTES.notifications, label: 'الإشعارات', icon: Bell },
]

/**
 * @param {{ open: boolean, onClose: () => void, admin?: boolean }} props
 */
export const SideMenu = ({ open, onClose, admin = false }) => {
    const { isAuthenticated, user, setUser } = useAuth()
    const confirm = useConfirm()

    if (!open) return null

    const links = isAuthenticated ? userLinks : guestLinks

    const handleLogout = async () => {
        const ok = await confirm(CONFIRM_MESSAGES.logout)
        if (!ok) return
        setUser(null)
        onClose()
    }

    if (admin) {
        return <AdminSideMenu open={open} onClose={onClose} />
    }

    return (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
            <button
                type="button"
                className="absolute inset-0 cursor-pointer bg-black/50"
                onClick={onClose}
                aria-label="إغلاق القائمة"
            />
            <div className="relative flex h-full w-[280px] flex-col bg-dark">
                <div className="flex flex-col items-center px-6 pb-8 pt-10">
                    <Logo size="lg" />
                    <p className="mt-3 text-center text-base font-medium text-gold-light">
                        سرجة للعقارات والسيارات
                    </p>
                    {isAuthenticated && user?.email && (
                        <EmailText className="mt-2 text-sm text-surface/60">{user.email}</EmailText>
                    )}
                </div>

                <div className="flex flex-1 flex-col rounded-t-[32px] bg-surface px-6 pb-8 pt-10">
                    <nav className="flex flex-col gap-6" aria-label="القائمة الرئيسية">
                        {links.map(({ to, label, icon: Icon }) => (
                            <Link
                                key={label}
                                to={to}
                                onClick={onClose}
                                className="flex cursor-pointer items-center justify-start gap-3 text-base font-medium text-dark"
                            >
                                <span>{label}</span>
                                <Icon className="size-5 text-gold" aria-hidden />
                            </Link>
                        ))}
                        {isAuthenticated && (
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="flex cursor-pointer items-center justify-start gap-3 text-base font-medium text-danger"
                            >
                                <span>تسجيل الخروج</span>
                                <LogOut className="size-5" aria-hidden />
                            </button>
                        )}
                    </nav>

                    {!isAuthenticated && (
                        <Link to={ROUTES.login} onClick={onClose} className="mt-10">
                            <Button className="w-full" size="lg">
                                تسجيل الدخول
                            </Button>
                        </Link>
                    )}

                    <SocialLinks className="mt-auto pt-10" />
                </div>
            </div>
        </div>
    )
}

/**
 * @param {{ open: boolean, onClose: () => void }} props
 */
const adminSideMenuLinkClass = ({ isActive }) =>
    cn(
        'flex cursor-pointer items-center justify-start gap-3 rounded-xl px-2 py-1.5 text-base transition-colors',
        isActive ? 'bg-gold/10 font-bold text-gold' : 'font-medium text-dark',
    )

export const AdminSideMenu = ({ open, onClose }) => {
    const { setUser } = useAuth()
    const confirm = useConfirm()

    const adminLinks = [
        { to: ROUTES.admin, label: 'لوحة التحكم', icon: Home },
        { to: ROUTES.adminNotifications, label: 'الإشعارات', icon: Bell },
        { to: ROUTES.adminRequests, label: 'طلبات النشر', icon: FileText },
        { to: ROUTES.adminActive, label: 'المنشورات النشطة', icon: CheckCircle },
        { to: ROUTES.adminFeatured, label: 'المنشورات المميزة', icon: Star },
        { to: ROUTES.adminArchived, label: 'المنشورات المؤرشفة', icon: Archive },
        { to: ROUTES.cars, label: 'إدارة السيارات', icon: Car },
        { to: ROUTES.realEstate, label: 'إدارة العقارات', icon: Building2 },
    ]

    const handleLogout = async () => {
        const ok = await confirm(CONFIRM_MESSAGES.logout)
        if (!ok) return
        setUser(null)
        onClose()
    }

    if (!open) return null

    return (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
            <button
                type="button"
                className="absolute inset-0 cursor-pointer bg-black/50"
                onClick={onClose}
                aria-label="إغلاق القائمة"
            />
            <div className="relative flex h-full w-[280px] flex-col bg-dark">
                <div className="flex flex-col items-center px-6 pb-8 pt-10">
                    <Logo size="lg" />
                    <p className="mt-3 text-center text-base font-medium text-gold-light">
                        سرجة للعقارات والسيارات
                    </p>
                    <EmailText className="mt-2 text-sm text-surface/60">admin@yoursite.com</EmailText>
                </div>

                <div className="flex flex-1 flex-col rounded-t-[32px] bg-surface px-6 pb-8 pt-10">
                    <div className="mb-6 flex items-center justify-start gap-3">
                        <span className="text-base font-bold text-dark">المسؤول العام</span>
                        <div className="flex size-10 items-center justify-center rounded-full border-2 border-gold">
                            <User className="size-5 text-gold" aria-hidden />
                        </div>
                    </div>

                    <nav className="flex flex-col gap-5" aria-label="قائمة الإدارة">
                        {adminLinks.map(({ to, label, icon: Icon }) => (
                            <NavLink
                                key={label}
                                to={to}
                                end={to === ROUTES.admin}
                                onClick={onClose}
                                className={adminSideMenuLinkClass}
                            >
                                <span>{label}</span>
                                <Icon className="size-5 text-gold" aria-hidden />
                            </NavLink>
                        ))}
                        <button
                            type="button"
                            onClick={handleLogout}
                            className="flex cursor-pointer items-center justify-start gap-3 text-base font-medium text-danger"
                        >
                            <span>تسجيل الخروج</span>
                            <LogOut className="size-5" aria-hidden />
                        </button>
                    </nav>

                    <SocialLinks className="mt-auto pt-10" />
                </div>
            </div>
        </div>
    )
}

/**
 * @param {{
 *   onMenuOpen: () => void,
 *   showLogin?: boolean,
 *   showLogo?: boolean,
 *   admin?: boolean,
 *   className?: string,
 * }} props
 */
export const MobileHeader = ({
    onMenuOpen,
    showLogin = true,
    showLogo = true,
    admin = false,
    className,
}) => (
    <header className={cn('flex h-14 items-center justify-between px-3 min-[375px]:px-4 md:hidden', className)}>
        {showLogo ? (
            <Link to={admin ? ROUTES.admin : ROUTES.home}>
                <Logo size="sm" showText={false} />
            </Link>
        ) : (
            <span className="w-8" />
        )}
        <div className="flex items-center gap-2">
            {showLogin && (
                <Link to={ROUTES.login}>
                    <Button size="sm" className="px-4 py-1.5">
                        دخول
                    </Button>
                </Link>
            )}
            <button
                type="button"
                onClick={onMenuOpen}
                className="flex size-9 cursor-pointer items-center justify-center text-dark"
                aria-label="فتح القائمة"
            >
                <Menu className="size-6" aria-hidden />
            </button>
        </div>
    </header>
)
