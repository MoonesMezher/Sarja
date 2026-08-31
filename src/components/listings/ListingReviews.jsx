import { useState } from 'react'
import { Star } from 'lucide-react'
import { Button, EmptyState, LoadingState, Textarea } from '@/components/ui'
import { useAuth } from '@/context/AuthContext'
import {
    useCreateReviewMutation,
    useDeleteReviewMutation,
    useListingReviews,
} from '@/hooks/api'
import { getApiErrorMessage } from '@/utils'
import { cn } from '@/lib/cn'

/**
 * Listing reviews: load approved reviews + allow authenticated users to submit.
 * @param {{ listingId: string }} props
 */
export const ListingReviews = ({ listingId }) => {
    const { isAuthenticated, user } = useAuth()
    const { data: reviews = [], isLoading, isError } = useListingReviews(listingId)
    const createMutation = useCreateReviewMutation()
    const deleteMutation = useDeleteReviewMutation()

    const [rating, setRating] = useState(5)
    const [comment, setComment] = useState('')
    const [formError, setFormError] = useState('')
    const [formSuccess, setFormSuccess] = useState('')

    const myReview = reviews.find(
        (r) => r.userId === user?.id || r.user?.id === user?.id,
    )

    const onSubmit = async (e) => {
        e.preventDefault()
        if (!isAuthenticated) return
        setFormError('')
        setFormSuccess('')
        try {
            await createMutation.mutateAsync({
                listingId,
                rating: Number(rating),
                comment: comment.trim(),
            })
            setComment('')
            setRating(5)
            setFormSuccess('تم إرسال تقييمك وهو قيد المراجعة')
        } catch (err) {
            setFormError(getApiErrorMessage(err) || 'تعذر إرسال التقييم')
        }
    }

    const onDeleteMine = async () => {
        if (!myReview?.id) return
        setFormError('')
        try {
            await deleteMutation.mutateAsync({ id: myReview.id, listingId })
        } catch (err) {
            setFormError(getApiErrorMessage(err) || 'تعذر حذف التقييم')
        }
    }

    return (
        <section className="mt-8 border-t border-gold-border/40 pt-6" aria-labelledby="reviews-heading">
            <h2 id="reviews-heading" className="mb-4 text-start text-lg font-bold text-dark">
                التقييمات
            </h2>

            {isLoading ? (
                <LoadingState size="sm" label="جاري تحميل التقييمات..." />
            ) : isError ? (
                <p className="text-start text-sm text-danger">تعذر تحميل التقييمات</p>
            ) : reviews.length === 0 ? (
                <EmptyState
                    title="لا توجد تقييمات بعد"
                    description="كن أول من يقيّم هذا الإعلان."
                />
            ) : (
                <ul className="space-y-3">
                    {reviews.map((review) => (
                        <li
                            key={review.id}
                            className="rounded-2xl border border-gold-border/50 bg-white px-4 py-3 text-start"
                        >
                            <div className="flex items-center gap-2">
                                <div className="flex text-gold" aria-label={`تقييم ${review.rating}`}>
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star
                                            key={i}
                                            className={cn(
                                                'size-3.5',
                                                i < (review.rating ?? 0)
                                                    ? 'fill-gold text-gold'
                                                    : 'text-muted/40',
                                            )}
                                            aria-hidden
                                        />
                                    ))}
                                </div>
                                <span className="text-sm font-semibold text-dark">
                                    {review.user?.firstName ||
                                        review.userName ||
                                        'مستخدم'}
                                </span>
                            </div>
                            {review.comment && (
                                <p className="mt-2 text-sm text-muted">{review.comment}</p>
                            )}
                            {myReview?.id === review.id && (
                                <button
                                    type="button"
                                    className="mt-2 text-xs font-semibold text-danger"
                                    onClick={onDeleteMine}
                                    disabled={deleteMutation.isPending}
                                >
                                    حذف تقييمي
                                </button>
                            )}
                        </li>
                    ))}
                </ul>
            )}

            {isAuthenticated && !myReview && (
                <form onSubmit={onSubmit} className="mt-5 space-y-3">
                    <p className="text-start text-sm font-bold text-dark">أضف تقييمك</p>
                    <div className="flex gap-1" role="radiogroup" aria-label="التقييم">
                        {[1, 2, 3, 4, 5].map((value) => (
                            <button
                                key={value}
                                type="button"
                                aria-checked={rating === value}
                                role="radio"
                                className="p-1"
                                onClick={() => setRating(value)}
                            >
                                <Star
                                    className={cn(
                                        'size-6',
                                        value <= rating
                                            ? 'fill-gold text-gold'
                                            : 'text-muted/40',
                                    )}
                                />
                            </button>
                        ))}
                    </div>
                    <Textarea
                        id="review-comment"
                        label="تعليقك"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        rows={3}
                        placeholder="اكتب رأيك عن الإعلان..."
                    />
                    {formError && (
                        <p className="text-start text-sm text-danger" role="alert">
                            {formError}
                        </p>
                    )}
                    {formSuccess && (
                        <p className="text-start text-sm text-success" role="status">
                            {formSuccess}
                        </p>
                    )}
                    <Button
                        type="submit"
                        size="sm"
                        loading={createMutation.isPending}
                        disabled={createMutation.isPending}
                    >
                        إرسال التقييم
                    </Button>
                </form>
            )}

            {!isAuthenticated && (
                <p className="mt-4 text-start text-sm text-muted">
                    سجّل الدخول لإضافة تقييم.
                </p>
            )}
        </section>
    )
}
