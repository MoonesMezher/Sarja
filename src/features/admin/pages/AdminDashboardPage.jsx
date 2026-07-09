import { useState } from 'react'
import { Archive, CheckCircle, Shield, Star } from 'lucide-react'
import { Seo } from '@/components/seo'
import { Card } from '@/components/ui'
import { EmailText } from '@/components/ui/EmailText'
import { AdminLayout, AdminTopBar, MobileHeader, AdminSideMenu } from '@/components/layout'
import { StatCard } from '@/components/admin/StatCard'
import { getRouteSeo } from '@/constants/seo'

const seo = getRouteSeo('admin')

export const AdminDashboardPage = () => {
    const [menuOpen, setMenuOpen] = useState(false)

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
                        <p className="text-xl font-bold md:text-2xl">المسؤول العام</p>
                        <EmailText className="text-sm text-surface/60">admin@yoursite.com</EmailText>
                    </div>
                    <div className="flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-gold md:size-16">
                        <Shield className="size-7 text-gold md:size-8" aria-hidden />
                    </div>
                </Card>

                <h2 className="mb-4 mt-6 text-start text-base font-bold text-dark md:mt-8 md:text-lg lg:mt-0">
                    إحصائيات سريعة
                </h2>

                <div className="stat-grid">
                    <StatCard
                        label="منشورات نشطة"
                        value={84}
                        icon={<CheckCircle className="size-5 text-success" />}
                        iconBg="bg-success/10"
                    />
                    <StatCard
                        label="طلبات جديدة"
                        value={12}
                        subtext="في انتظار المراجعة"
                        icon={<span className="text-xs font-bold text-gold">NEW</span>}
                        iconBg="bg-gold/15"
                    />
                    <StatCard
                        label="منشورات مؤرشفة"
                        value={18}
                        subtext="منشور مؤرشف"
                        icon={<Archive className="size-5 text-purple-600" />}
                        iconBg="bg-purple-100"
                    />
                    <StatCard
                        label="منشورات مميزة"
                        value={6}
                        subtext="منشور مميز"
                        icon={<Star className="size-5 text-gold" />}
                        iconBg="bg-gold/15"
                    />
                </div>
            </AdminLayout>
        </>
    )
}
