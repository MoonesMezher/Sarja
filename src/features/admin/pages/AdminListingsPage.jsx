import { useState } from 'react'
import { Filter } from 'lucide-react'
import { Seo } from '@/components/seo'
import { Button } from '@/components/ui'
import { AdminLayout, AdminTopBar, AdminSideMenu, MobileHeader } from '@/components/layout'
import { AdminListingCard } from '@/components/admin/AdminListingCard'
import { MOCK_ADMIN_LISTING } from '@/constants/mockData'
import { getRouteSeo } from '@/constants/seo'

const seo = getRouteSeo('admin')

/** @param {{ pageTitle: string, count: string, variant: 'active' | 'request' | 'archived', featured?: boolean }} props */
export const AdminListingsPage = ({ pageTitle, count, variant, featured = false }) => {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <>
            <Seo title={pageTitle} description={seo.description} path={seo.path} noindex />
            <AdminSideMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
            <MobileHeader onMenuOpen={() => setMenuOpen(true)} showLogin={false} admin />

            <AdminLayout>
                <AdminTopBar title={pageTitle} />

                <div className="mb-5 flex items-start justify-between gap-4 md:mb-6 lg:hidden">
                    <Button variant="pale" size="sm" className="min-h-10 shrink-0 gap-1.5">
                        <Filter className="size-4" aria-hidden />
                        تصفية
                    </Button>
                    <div className="min-w-0 text-start">
                        <h1 className="text-2xl font-bold text-dark md:text-3xl">{pageTitle}</h1>
                        <p className="text-start text-sm text-muted">{count}</p>
                    </div>
                </div>

                <div className="mb-4 hidden items-center justify-between lg:flex">
                    <Button variant="pale" size="sm" className="min-h-10 gap-1.5">
                        <Filter className="size-4" aria-hidden />
                        تصفية
                    </Button>
                    <p className="text-start text-sm text-muted">{count}</p>
                </div>

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-1 xl:gap-5">
                    {Array.from({ length: variant === 'request' ? 3 : 4 }).map((_, i) => (
                        <AdminListingCard
                            key={i}
                            {...MOCK_ADMIN_LISTING}
                            variant={variant}
                            featured={featured}
                        />
                    ))}
                </div>
            </AdminLayout>
        </>
    )
}

export const AdminPublicationRequestsPage = () => (
    <AdminListingsPage pageTitle="طلبات النشر" count="12 طلب" variant="request" />
)

export const AdminActivePostsPage = () => (
    <AdminListingsPage pageTitle="المنشورات النشطة" count="84 طلب" variant="active" />
)

export const AdminFeaturedPostsPage = () => (
    <AdminListingsPage
        pageTitle="المنشورات المميزة"
        count="6 منشور"
        variant="active"
        featured
    />
)

export const AdminArchivedPostsPage = () => (
    <AdminListingsPage pageTitle="المنشورات المؤرشفة" count="18 منشور" variant="archived" />
)
