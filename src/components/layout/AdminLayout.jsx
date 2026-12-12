import { NavLink } from 'react-router-dom'
import {
    Archive,
    Building2,
    Car,
    CheckCircle,
    FileText,
    FolderTree,
    Home,
    LogOut,
    MessageSquare,
    Star,
    User,
    Users,
} from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { EmailText } from '@/components/ui/EmailText'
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
    { to: ROUTES.cars, label: 'إدارة السيارات', icon: Car },
    { to: ROUTES.realEstate, label: 'إدارة العقارات', icon: Building2 },
]

const linkClass = ({ isActive }) =>
    cn(
        'flex cursor-pointer items-center justify-start gap-3 rounded-xl px-3 py-2.5 text-base font-medium transition-colors',
        isActive ? 'bg-gold/15 text-gold' : 'text-dark hover:bg-dark/5',
    )

/** Desktop-only admin sidebar */
export const AdminSidebar = () => {
    const { logout, dashboardStats } = useAuth()
    const confirm = useConfirm()
    const pendingCount = Number(dashboardStats?.pending) || 0

    const handleLogout = async () => {
        const ok = await confirm(CONFIRM_MESSAGES.logout)
        if (!ok) return
        logout()
    }

    return (
        <aside className="hidden shrink-0 lg:block" aria-label="قائمة الإدارة">
            <div className="sticky top-24 rounded-2xl border-gold-card bg-white p-4 shadow-card lg:top-6">
                <div className="mb-6 flex items-center justify-start gap-3 border-b border-dark/5 pb-4">
                    <div className="text-start">
                        <p className="text-base font-bold text-dark">المسؤول العام</p>
                        <EmailText className="text-sm text-muted">admin@yoursite.com</EmailText>
                    </div>
                    <div className="flex size-10 items-center justify-center rounded-full border-2 border-gold">
                        <User className="size-5 text-gold" aria-hidden />
                    </div>
                </div>

                <nav className="flex flex-col gap-1">
                    {adminLinks.map(({ to, label, icon: Icon, badge }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={to === ROUTES.admin}
                            className={linkClass}
                        >
                            <span className="min-w-0 flex-1 text-start">{label}</span>
                            {badge === 'pending' ? <NavCountBadge count={pendingCount} /> : null}
                            <Icon className="size-4 shrink-0" aria-hidden />
                        </NavLink>
                    ))}
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="flex cursor-pointer items-center justify-start gap-3 rounded-xl px-3 py-2.5 text-base font-medium text-danger hover:bg-danger/5"
                    >
                        <span className="min-w-0 flex-1 text-start">تسجيل الخروج</span>
                        <LogOut className="size-4 shrink-0" aria-hidden />
                    </button>
                </nav>
            </div>
        </aside>
    )
}

/** Wraps admin page content with responsive sidebar layout */
export const AdminLayout = ({ children }) => (
    <Container className="pb-8 pt-4 md:pt-6">
        <div className="admin-layout">
            <AdminSidebar />
            <div className="min-w-0">{children}</div>
        </div>
    </Container>
)
