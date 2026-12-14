import { useState } from 'react'
import { Star } from 'lucide-react'
import { Button, EmptyState, LoadingState, Textarea } from '@/components/ui'
import { useAuth } from '@/context/AuthContext'
import {
    useCreateReviewMutation,
    useDeleteReviewMutation,
    useListingReviews,
    useUpdateReviewMutation,
} from '@/hooks/api'
import { getApiErrorMessage } from '@/utils'
import { cn } from '@/lib/cn'

const StarRatingInput = ({ value, onChange, label = 'التقييم' }) => (
    <div className="flex gap-1" role="radiogroup" aria-label={label}>
        {[1, 2, 3, 4, 5].map((starValue) => (
            <button
                key={starValue}
                type="button"
                aria-checked={value === starValue}
                role="radio"
                className="p-1"
                onClick={() => onChange(starValue)}
            >
                <Star
                    className={cn(
                        'size-6',
                        starValue <= value ? 'fill-gold text-gold' : 'text-muted/40',
                    )}
                />
            </button>
        ))}
    </div>
)

/**
 * Listing reviews: load approved reviews + allow authenticated users to submit, edit, and delete their own.
 * @param {{ listingId: string }} props
 */
export const ListingReviews = ({ listingId }) => {
    const { isAuthenticated, isAdmin, user } = useAuth()
    const { data: reviews = [], isLoading, isError } = useListingReviews(listingId)
    const createMutation = useCreateReviewMutation()
    const updateMutation = useUpdateReviewMutation()
    const deleteMutation = useDeleteReviewMutation()

    const [rating, setRating] = useState(5)
    const [comment, setComment] = useState('')
    const [formError, setFormError] = useState('')
    const [formSuccess, setFormSuccess] = useState('')

    const [isEditing, setIsEditing] = useState(false)
    const [editRating, setEditRating] = useState(5)
    const [editComment, setEditComment] = useState('')
    const [editError, setEditError] = useState('')
    const [editSuccess, setEditSuccess] = useState('')

    const myReview = isAuthenticated
        ? reviews.find((r) => r.userId === user?.id || r.user?.id === user?.id)
        : undefined

    const onSubmit = async (e) => {
        e.preventDefault()
        if (!isAuthenticated || !isAdmin) return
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

    const onStartEdit = (review) => {
        if (!isAuthenticated || !myReview || myReview.id !== review.id) return
        setEditRating(Number(review.rating) || 5)
        setEditComment(review.comment ?? '')
        setEditError('')
        setEditSuccess('')
        setIsEditing(true)
    }

    const onCancelEdit = () => {
        setIsEditing(false)
        setEditError('')
    }

    const onSaveEdit = async (e) => {
        e.preventDefault()
        if (!isAuthenticated || !myReview?.id) return
        const numericRating = Number(editRating)
        if (!Number.isFinite(numericRating) || numericRating < 1 || numericRating > 5) {
            setEditError('يرجى اختيار تقييم من 1 إلى 5')
            return
        }
        setEditError('')
        setEditSuccess('')
        try {
            await updateMutation.mutateAsync({
                id: myReview.id,
                listingId,
                rating: numericRating,
                comment: editComment.trim(),
            })
            setIsEditing(false)
            setEditSuccess('تم تحديث تقييمك بنجاح')
        } catch (err) {
            setEditError(getApiErrorMessage(err) || 'تعذر تحديث التقييم')
        }
    }

    const onDeleteMine = async () => {
        if (!isAuthenticated || !myReview?.id) return
        setFormError('')
        setEditError('')
        try {
            await deleteMutation.mutateAsync({ id: myReview.id, listingId })
            setIsEditing(false)
        } catch (err) {
            setFormError(getApiErrorMessage(err) || 'تعذر حذف التقييم')
        }
    }

    return (
        <section className="mt-8 border-t border-gold-border/40 pt-6" aria-labelledby="reviews-heading">
            <h2 id="reviews-heading" className="mb-4 text-start text-lg font-bold text-dark">
                التقييمات
            </h2>

            {editSuccess && (
                <p className="mb-3 text-start text-sm text-success" role="status">
                    {editSuccess}
                </p>
            )}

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
                    {reviews.map((review) => {
                        const isMine = Boolean(myReview?.id && myReview.id === review.id)
                        return (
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

                                {isMine && isEditing ? (
                                    <form onSubmit={onSaveEdit} className="mt-3 space-y-3">
                                        <StarRatingInput
                                            value={editRating}
                                            onChange={setEditRating}
                                            label="تعديل التقييم"
                                        />
                                        <Textarea
                                            id={`edit-review-comment-${review.id}`}
                                            label="تعديل التعليق"
                                            value={editComment}
                                            onChange={(e) => setEditComment(e.target.value)}
                                            rows={3}
                                            placeholder="اكتب رأيك عن الإعلان..."
                                        />
                                        {editError && (
                                            <p className="text-start text-sm text-danger" role="alert">
                                                {editError}
                                            </p>
                                        )}
                                        <div className="flex flex-wrap gap-2">
                                            <Button
                                                type="submit"
                                                size="sm"
                                                loading={updateMutation.isPending}
                                                disabled={updateMutation.isPending}
                                            >
                                                حفظ التعديل
                                            </Button>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                onClick={onCancelEdit}
                                                disabled={updateMutation.isPending}
                                            >
                                                إلغاء
                                            </Button>
                                        </div>
                                    </form>
                                ) : (
                                    <>
                                        {review.comment && (
                                            <p className="mt-2 text-sm text-muted">{review.comment}</p>
                                        )}
                                        {isMine && (
                                            <div className="mt-2 flex items-center gap-4">
                                                <button
                                                    type="button"
                                                    className="text-xs font-semibold text-gold"
                                                    onClick={() => onStartEdit(review)}
                                                    disabled={deleteMutation.isPending}
                                                >
                                                    تعديل تقييمي
                                                </button>
                                                <button
                                                    type="button"
                                                    className="text-xs font-semibold text-danger"
                                                    onClick={onDeleteMine}
                                                    disabled={deleteMutation.isPending}
                                                >
                                                    حذف تقييمي
                                                </button>
                                            </div>
                                        )}
                                    </>
                                )}
                            </li>
                        )
                    })}
                </ul>
            )}

            {isAuthenticated && isAdmin && !myReview && (
                <form onSubmit={onSubmit} className="mt-5 space-y-3">
                    <p className="text-start text-sm font-bold text-dark">أضف تقييمك</p>
                    <StarRatingInput value={rating} onChange={setRating} />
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
