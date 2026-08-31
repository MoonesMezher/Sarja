import { useState } from 'react'
import { Seo } from '@/components/seo'
import { Button, EmptyState, LoadingState } from '@/components/ui'
import { AdminLayout, AdminTopBar, AdminSideMenu, MobileHeader } from '@/components/layout'
import {
    usePendingAdminReviews,
    useUpdateAdminReviewStatusMutation,
} from '@/hooks/api'
import { getApiErrorMessage } from '@/utils'

export const AdminReviewsPage = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    const [actionError, setActionError] = useState('')
    const { data: reviews = [], isLoading, isError, error } = usePendingAdminReviews()
    const statusMutation = useUpdateAdminReviewStatusMutation()

    const setStatus = async (id, status) => {
        setActionError('')
        try {
            await statusMutation.mutateAsync({ id, status })
        } catch (err) {
            setActionError(getApiErrorMessage(err))
        }
    }

    return (
        <>
            <Seo title="مراجعة التقييمات | سرجة" path="/admin/reviews" noindex />
            <AdminSideMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
            <MobileHeader onMenuOpen={() => setMenuOpen(true)} showLogin={false} admin />
            <AdminLayout>
                <AdminTopBar title="التقييمات المعلقة" />
                <h1 className="mb-5 text-start text-2xl font-bold text-dark lg:hidden">
                    التقييمات المعلقة
                </h1>

                {actionError && (
                    <p className="mb-4 text-sm text-danger" role="alert">
                        {actionError}
                    </p>
                )}

                {isLoading ? (
                    <LoadingState fullSection />
                ) : isError ? (
                    <p className="py-8 text-sm text-danger">{getApiErrorMessage(error)}</p>
                ) : reviews.length === 0 ? (
                    <EmptyState
                        title="لا توجد تقييمات معلقة"
                        description="جميع التقييمات تمت مراجعتها."
                    />
                ) : (
                    <ul className="space-y-3">
                        {reviews.map((review) => (
                            <li
                                key={review.id}
                                className="rounded-2xl border border-gold-border/50 bg-white px-4 py-3 text-start"
                            >
                                <p className="font-bold text-dark">
                                    تقييم {review.rating}/5
                                    {review.listing?.title ? ` — ${review.listing.title}` : ''}
                                </p>
                                {review.comment && (
                                    <p className="mt-1 text-sm text-muted">{review.comment}</p>
                                )}
                                <div className="mt-3 flex gap-2">
                                    <Button
                                        size="sm"
                                        loading={
                                            statusMutation.isPending &&
                                            statusMutation.variables?.id === review.id &&
                                            statusMutation.variables?.status === 'approved'
                                        }
                                        onClick={() => setStatus(review.id, 'approved')}
                                    >
                                        قبول
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="danger"
                                        loading={
                                            statusMutation.isPending &&
                                            statusMutation.variables?.id === review.id &&
                                            statusMutation.variables?.status === 'rejected'
                                        }
                                        onClick={() => setStatus(review.id, 'rejected')}
                                    >
                                        رفض
                                    </Button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </AdminLayout>
        </>
    )
}
