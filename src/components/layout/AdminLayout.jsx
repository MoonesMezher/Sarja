import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
    Archive,
    Building2,
    Car,
    CheckCircle,
    ChevronDown,
    ExternalLink,
    Eye,
    FileText,
    FolderTree,
    Globe,
    Home,
    LogOut,
    MessageSquare,
    Star,
    Users,
} from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { EmailText } from '@/components/ui/EmailText'
import { Logo } from '@/components/ui/Logo'
import { NavCountBadge } from '@/components/ui'
import { ROUTES } from '@/constants/routes'
import { CONFIRM_MESSAGES } from '@/constants/confirmMessages'
import { useAuth } from '@/context/AuthContext'
import { useConfirm } from '@/context/ConfirmContext'
import { cn } from '@/lib/cn'

const adminLinks = [
    { to: ROUTES.admin, label: 'لوحة التحكم', icon: Home },
    { to: ROUTES.adminRequests, label: 'طلبات النشر', icon: FileText, badge: 'pending' },
    { to: ROUTES.adminActive, label: 'المنشورات النشطة', icon: CheckCircle },
    { to: ROUTES.adminFeatured, label: 'المنشورات المميزة', icon: Star },
    { to: ROUTES.adminArchived, label: 'المنشورات المؤرشفة', icon: Archive },
    { to: ROUTES.adminReviews, label: 'التقييمات', icon: MessageSquare },
    { to: ROUTES.adminUsers, label: 'المستخدمون', icon: Users },
    { to: ROUTES.adminCars, label: 'دليل السيارات', icon: Car },
    { to: ROUTES.adminCategories, label: 'الفئات', icon: FolderTree },
    { to: ROUTES.adminLoyalty, label: 'نقاط الولاء', icon: Star },
]

const linkClass = ({ isActive }) =>
    cn(
        'flex cursor-pointer items-center justify-start gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors md:text-base',
        isActive
            ? 'bg-gold/20 text-gold-light font-semibold'
            : 'text-surface/75 hover:bg-white/5 hover:text-white',
    )

/** Desktop-only fixed admin sidebar */
export const AdminSidebar = () => {
    const [viewMenuOpen, setViewMenuOpen] = useState(false)
    const { logout, dashboardStats } = useAuth()
    const confirm = useConfirm()
    const pendingCount = Number(dashboardStats?.pending) || 0

    const handleLogout = async () => {
        const ok = await confirm(CONFIRM_MESSAGES.logout)
        if (!ok) return
        logout()
    }

    return (
        <aside
            className="fixed inset-y-0 start-0 z-30 hidden w-64 flex-col border-e border-gold/15 bg-dark p-4 text-white lg:flex"
            aria-label="قائمة الإدارة"
        >
            <div className="mb-5 flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="min-w-0 text-start">
                    <p className="truncate text-base font-bold text-white">لوحة الإدارة</p>
                    <EmailText className="truncate text-xs text-surface/60">admin@sarja.com</EmailText>
                </div>
                <Logo size="sm" showText={false} className="shrink-0" />
            </div>

            <div className="relative mb-4">
                <button
                    type="button"
                    onClick={() => setViewMenuOpen((prev) => !prev)}
                    aria-expanded={viewMenuOpen}
                    className="focus-ring flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-gold/40 bg-gold/10 px-3.5 py-2.5 text-sm font-semibold text-gold-light transition-colors hover:border-gold hover:bg-gold/15"
                >
                    <span className="flex items-center gap-2">
                        <Eye className="size-4 shrink-0" aria-hidden />
                        <span>عرض</span>
                    </span>
                    <ChevronDown
                        className={cn(
                            'size-4 shrink-0 transition-transform duration-200',
                            viewMenuOpen && 'rotate-180',
                        )}
                        aria-hidden
                    />
                </button>

                {viewMenuOpen && (
                    <div className="mt-1.5 space-y-1 rounded-xl border border-gold/25 bg-white/5 p-1.5">
                        {[
                            { to: ROUTES.home, label: 'عرض الموقع', icon: Globe },
                            { to: ROUTES.cars, label: 'عرض السيارات', icon: Car },
                            { to: ROUTES.realEstate, label: 'عرض العقارات', icon: Building2 },
                        ].map(({ to, label, icon: Icon }) => (
                            <a
                                key={to}
                                href={to}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setViewMenuOpen(false)}
                                className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium text-surface/85 transition-colors hover:bg-gold/15 hover:text-gold-light"
                            >
                                <span className="flex items-center gap-2">
                                    <Icon className="size-4 shrink-0 text-gold-light" aria-hidden />
                                    <span>{label}</span>
                                </span>
                                <ExternalLink className="size-3.5 shrink-0 opacity-60" aria-hidden />
                            </a>
                        ))}
                    </div>
                )}
            </div>

            <nav className="flex flex-1 flex-col gap-1 overflow-y-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {adminLinks.map(({ to, label, icon: Icon, badge }) => (
                    <NavLink
                        key={to}
                        to={to}
                        end={to === ROUTES.admin}
                        className={linkClass}
                    >
                        <Icon className="size-4 shrink-0" aria-hidden />
                        <span className="min-w-0 flex-1 text-start">{label}</span>
                        {badge === 'pending' ? <NavCountBadge count={pendingCount} /> : null}
                    </NavLink>
                ))}
            </nav>

            <div className="mt-4 border-t border-white/10 pt-3">
                <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full cursor-pointer items-center justify-start gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-red-400 transition-colors hover:bg-red-500/10 md:text-base"
                >
                    <LogOut className="size-4 shrink-0" aria-hidden />
                    <span className="min-w-0 flex-1 text-start">تسجيل الخروج</span>
                </button>
            </div>
        </aside>
    )
}

/** Wraps admin page content with fixed sidebar layout */
export const AdminLayout = ({ children }) => (
    <div className="min-h-screen lg:ps-64">
        <AdminSidebar />
        <Container className="max-w-[1800px] pb-10 pt-4 md:pt-6">
            <div className="min-w-0">{children}</div>
        </Container>
    </div>
)
