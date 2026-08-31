import { useState } from 'react'
import { MessageSquareText, Users } from 'lucide-react'
import { Seo } from '@/components/seo'
import { Card, LoadingState } from '@/components/ui'
import { EmailText } from '@/components/ui/EmailText'
import { PhoneNumber } from '@/components/ui/PhoneNumber'
import { AdminLayout, AdminTopBar, MobileHeader, AdminSideMenu } from '@/components/layout'
import { StatCard } from '@/components/admin/StatCard'
import { getRouteSeo } from '@/constants/seo'
import { useAuth } from '@/context/AuthContext'
import { useAdminDashboardStats } from '@/hooks/api'
import { getApiErrorMessage } from '@/utils'

const seo = getRouteSeo('admin')

export const AdminDashboardPage = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    const { user, dashboardStats, refreshAdminStats } = useAuth()

    const {
        data: liveStats,
        isLoading,
        isError,
        error,
        refetch,
    } = useAdminDashboardStats({
        initialData: dashboardStats ?? undefined,
    })

    const stats = liveStats ?? dashboardStats
    const activeCount = stats?.approved ?? '—'
    const pendingCount = stats?.pending ?? '—'
    const archivedCount = stats?.archived ?? '—'
    const featuredCount = stats?.featured ?? '—'
    const totalCount = stats?.total ?? '—'

    return (
        <>
            <Seo {...seo} />
            <AdminSideMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
            <MobileHeader onMenuOpen={() => setMenuOpen(true)} showLogin={false} admin />

            <AdminLayout>
                <AdminTopBar title="لوحة التحكم" />

                <h1 className="mb-5 text-start text-2xl font-bold text-dark md:text-3xl lg:hidden">
                    لوحة التحكم
                </h1>

                <Card className="flex items-center justify-between bg-dark text-surface lg:hidden" padding>
                    <div className="text-start">
                        <p className="text-sm text-surface/70">مرحباً بك</p>
                        <p className="text-xl font-bold md:text-2xl">
                            {user?.fullName || 'المسؤول العام'}
                        </p>
                        {user?.email && (
                            <EmailText className="text-sm text-surface/60">{user.email}</EmailText>
                        )}
                        {user?.phone && (
                            <PhoneNumber className="mt-0.5 block text-sm text-surface/60">
                                {user.phone}
                            </PhoneNumber>
                        )}
                    </div>
                    <div className="flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-gold md:size-16">
                        <Users className="size-7 text-gold md:size-8" aria-hidden />
                    </div>
                </Card>

                <div className="mb-4 mt-6 flex items-center justify-between md:mt-8 lg:mt-0">
                    <h2 className="text-start text-base font-bold text-dark md:text-lg">
                        إحصائيات سريعة
                    </h2>
                    <button
                        type="button"
                        className="text-sm font-semibold text-gold"
                        onClick={() => {
                            refreshAdminStats()
                            refetch()
                        }}
                    >
                        تحديث
                    </button>
                </div>

                {isLoading && !stats ? (
                    <LoadingState className="py-10" size="sm" label="جاري تحميل الإحصائيات..." />
                ) : isError && !stats ? (
                    <p className="py-8 text-start text-sm text-danger" role="alert">
                        {getApiErrorMessage(error) || 'تعذر تحميل الإحصائيات'}
                    </p>
                ) : (
                    <div className="stat-grid">
                        <StatCard
                            label="إجمالي المنشورات"
                            value={totalCount}
                            unit="منشور"
                            icon={<MessageSquareText className="size-5 text-gold" />}
                        />
                        <StatCard
                            label="منشورات نشطة"
                            value={activeCount}
                            unit="منشور"
                            icon={<span className="text-xs font-bold text-success">OK</span>}
                            iconBg="bg-success/10"
                        />
                        <StatCard
                            label="طلبات جديدة"
                            value={pendingCount}
                            unit="طلب"
                            subtext="في انتظار المراجعة"
                            icon={<span className="text-xs font-bold text-gold">NEW</span>}
                            iconBg="bg-gold/15"
                        />
                        <StatCard
                            label="منشورات مؤرشفة"
                            value={archivedCount}
                            unit="منشور"
                            icon={<span className="text-xs font-bold text-purple-600">ARC</span>}
                            iconBg="bg-purple-100"
                        />
                        <StatCard
                            label="منشورات مميزة"
                            value={featuredCount}
                            unit="منشور"
                            icon={<span className="text-xs font-bold text-gold">★</span>}
                            iconBg="bg-gold/15"
                        />
                    </div>
                )}
            </AdminLayout>
        </>
    )
}
