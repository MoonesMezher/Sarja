import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { Seo } from '@/components/seo'
import { CountBadge, EmptyState, LoadingState } from '@/components/ui'
import { AdminLayout, AdminTopBar, AdminSideMenu, MobileHeader } from '@/components/layout'
import { AdminListingCard } from '@/components/admin/AdminListingCard'
import { getRouteSeo } from '@/constants/seo'
import { formatRelativeTime, getApiErrorMessage } from '@/utils'
import { cn } from '@/lib/cn'
import {
    useAdminListings,
    useApproveListingMutation,
    useRejectListingMutation,
    useArchiveListingMutation,
    useRestoreListingMutation,
    useToggleFeaturedMutation,
    useAdminDeleteListingMutation,
} from '@/hooks/api'

const seo = getRouteSeo('admin')

const TYPE_FILTERS = [
    { value: 'all', label: 'الكل' },
    { value: 'car', label: 'سيارات' },
    { value: 'real_estate', label: 'عقارات' },
]

const actionId = (variables) =>
    typeof variables === 'string' ? variables : variables?.id

/**
 * @param {{
 *   pageTitle: string,
 *   variant: 'active' | 'request' | 'archived',
 *   featured?: boolean,
 *   status?: string,
 *   isFeatured?: boolean,
 * }} props
 */
export const AdminListingsPage = ({
    pageTitle,
    variant,
    featured = false,
    status,
    isFeatured,
}) => {
    const [menuOpen, setMenuOpen] = useState(false)
    const [actionError, setActionError] = useState('')
    const [typeFilter, setTypeFilter] = useState('all')
    const [search, setSearch] = useState('')
    const [pendingAction, setPendingAction] = useState(null)

    const params = useMemo(() => {
        const p = {}
        if (status) p.status = status
        if (isFeatured != null) p.isFeatured = isFeatured
        if (typeFilter === 'car') p.kind = 'car'
        if (typeFilter === 'real_estate') p.kind = 'real_estate'
        const q = search.trim()
        if (q) p.search = q
        return p
    }, [status, isFeatured, typeFilter, search])

    const { data, isLoading, isError } = useAdminListings(params)
    const listings = data?.listings ?? []

    const approveMutation = useApproveListingMutation()
    const rejectMutation = useRejectListingMutation()
    const archiveMutation = useArchiveListingMutation()
    const restoreMutation = useRestoreListingMutation()
    const featureMutation = useToggleFeaturedMutation()
    const deleteMutation = useAdminDeleteListingMutation()

    const runAction = (type, mutation, variables) => {
        setActionError('')
        setPendingAction({ type, id: actionId(variables) })
        mutation.mutate(variables, {
            onError: (err) => setActionError(getApiErrorMessage(err)),
            onSettled: () => setPendingAction(null),
        })
    }

    const countUnit = variant === 'request' ? 'طلب' : 'منشور'
    const countBadge = !isLoading ? (
        <CountBadge count={listings.length} label={countUnit} size="lg" />
    ) : null
    const hasActiveFilters = typeFilter !== 'all' || Boolean(search.trim())

    const handleClearFilters = () => {
        setTypeFilter('all')
        setSearch('')
    }

    return (
        <>
            <Seo title={pageTitle} description={seo.description} path={seo.path} noindex />
            <AdminSideMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
            <MobileHeader onMenuOpen={() => setMenuOpen(true)} showLogin={false} admin />

            <AdminLayout>
                <AdminTopBar title={pageTitle} />

                <div className="mb-5 flex flex-wrap items-center justify-start gap-3 lg:hidden">
                    <h1 className="text-2xl font-bold text-dark md:text-3xl">{pageTitle}</h1>
                    {countBadge}
                </div>

                <div className="mb-4 hidden items-center justify-start lg:flex">{countBadge}</div>

                <div className="mb-5 space-y-3">
                    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="تصفية حسب النوع">
                        {TYPE_FILTERS.map(({ value, label }) => (
                            <button
                                key={value}
                                type="button"
                                onClick={() => setTypeFilter(value)}
                                className={cn(
                                    'focus-ring min-h-10 cursor-pointer rounded-full border-2 px-4 py-2 text-sm font-bold transition-all duration-200 active:scale-[0.98]',
                                    typeFilter === value
                                        ? 'border-gold bg-gold text-white'
                                        : 'border-gold-border bg-white text-dark hover:border-gold hover:bg-gold/5',
                                )}
                                aria-pressed={typeFilter === value}
                            >
                                {label}
                            </button>
                        ))}
                    </div>

                    <div className="relative max-w-md">
                        <Search
                            className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-gold"
                            aria-hidden
                        />
                        <input
                            type="search"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="ابحث بالعنوان..."
                            aria-label="بحث بالعنوان"
                            className="w-full rounded-full border-2 border-gold-border bg-white py-2.5 pe-4 ps-10 text-start text-sm text-dark outline-none placeholder:text-muted/70 focus:border-gold"
                        />
                    </div>
                </div>

                {actionError && (
                    <p
                        className="mb-4 rounded-xl border border-danger/30 bg-danger/5 px-4 py-3 text-start text-sm text-danger"
                        role="alert"
                    >
                        {actionError}
                    </p>
                )}

                {isLoading ? (
                    <LoadingState fullSection className="min-h-[30vh] py-12" />
                ) : isError ? (
                    <p className="py-12 text-start text-sm text-danger">تعذر تحميل المنشورات</p>
                ) : listings.length === 0 ? (
                    hasActiveFilters ? (
                        <EmptyState
                            title="لا توجد نتائج مطابقة للتصفية"
                            description="جرّب تغيير الفلاتر أو مسح التصفية لعرض المزيد من النتائج."
                            actionLabel="مسح التصفية"
                            onAction={handleClearFilters}
                        />
                    ) : (
                        <EmptyState
                            title="لا توجد منشورات"
                            description="لا توجد منشورات في هذا القسم حالياً."
                        />
                    )
                ) : (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 xl:gap-5">
                        {listings.map((listing) => {
                            const isBusy = pendingAction?.id === listing.id
                            return (
                                <AdminListingCard
                                    key={listing.id}
                                    {...listing}
                                    featured={featured || listing.featured}
                                    variant={variant}
                                    timeAgo={
                                        listing.createdAt
                                            ? formatRelativeTime(listing.createdAt)
                                            : undefined
                                    }
                                    actionLoading={isBusy ? pendingAction.type : null}
                                    onApprove={() =>
                                        runAction('approve', approveMutation, listing.id)
                                    }
                                    onReject={() =>
                                        runAction('reject', rejectMutation, listing.id)
                                    }
                                    onArchive={() =>
                                        runAction('archive', archiveMutation, listing.id)
                                    }
                                    onFeature={() =>
                                        runAction('feature', featureMutation, listing.id)
                                    }
                                    onUnfeature={() =>
                                        runAction('unfeature', featureMutation, listing.id)
                                    }
                                    onRestore={() =>
                                        runAction('restore', restoreMutation, listing.id)
                                    }
                                    onDelete={() =>
                                        runAction('delete', deleteMutation, listing.id)
                                    }
                                />
                            )
                        })}
                    </div>
                )}
            </AdminLayout>
        </>
    )
}

export const AdminPublicationRequestsPage = () => (
    <AdminListingsPage pageTitle="طلبات النشر" variant="request" status="pending" />
)

export const AdminActivePostsPage = () => (
    <AdminListingsPage pageTitle="المنشورات النشطة" variant="active" status="approved" />
)

export const AdminFeaturedPostsPage = () => (
    <AdminListingsPage
        pageTitle="المنشورات المميزة"
        variant="active"
        featured
        isFeatured={true}
    />
)

export const AdminArchivedPostsPage = () => (
    <AdminListingsPage pageTitle="المنشورات المؤرشفة" variant="archived" status="archived" />
)
