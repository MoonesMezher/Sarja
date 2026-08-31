import { Link } from 'react-router-dom'
import {
    Archive,
    Clock,
    MapPin,
    Pencil,
    RotateCcw,
    Square,
    Star,
    Trash2,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Spinner } from '@/components/ui/Spinner'
import { PriceText } from '@/components/ui/PriceText'
import { PhoneNumber } from '@/components/ui/PhoneNumber'
import { CONFIRM_MESSAGES } from '@/constants/confirmMessages'
import { listingDetailPath, listingEditPath } from '@/constants/routes'
import { useConfirm } from '@/context/ConfirmContext'
import { POST_TYPE_LABELS } from '@/utils/listingMappers'
import { cn } from '@/lib/cn'

/**
 * @param {{
 *   id?: string,
 *   title: string,
 *   location: string,
 *   specs: string,
 *   priceLabel: string,
 *   image: string,
 *   publishedAt?: string,
 *   timeAgo?: string,
 *   contactPhone?: string,
 *   kind?: 'car' | 'real-estate' | 'real_estate',
 *   detailPath?: string,
 *   postTypeLabel?: string,
 *   featured?: boolean,
 *   variant?: 'active' | 'request' | 'archived',
 *   className?: string,
 *   actionLoading?: string | null,
 *   onApprove?: () => void,
 *   onReject?: () => void,
 *   onArchive?: () => void,
 *   onFeature?: () => void,
 *   onUnfeature?: () => void,
 *   onRestore?: () => void,
 *   onDelete?: () => void,
 * }} props
 */
export const AdminListingCard = ({
    id,
    title,
    location,
    specs,
    priceLabel,
    image,
    publishedAt,
    timeAgo,
    contactPhone,
    kind,
    detailPath,
    postTypeLabel,
    variant = 'active',
    featured = false,
    className,
    actionLoading = null,
    onApprove,
    onReject,
    onArchive,
    onFeature,
    onUnfeature,
    onRestore,
    onDelete,
}) => {
    const confirm = useConfirm()
    const typeLabel =
        postTypeLabel || (kind ? POST_TYPE_LABELS[kind] : null) || null
    const busy = Boolean(actionLoading)
    const to =
        detailPath ||
        (id ? listingDetailPath(kind === 'car' ? 'car' : 'real-estate', id) : null)
    const editTo = id
        ? listingEditPath(kind === 'car' ? 'car' : 'real-estate', id)
        : null

    const handleAction = async (messageKey, action) => {
        if (!action || busy) return
        const ok = await confirm(CONFIRM_MESSAGES[messageKey])
        if (ok) action()
    }

    const media = (
        <img
            src={image}
            alt={title}
            className="h-24 w-28 shrink-0 rounded-xl object-cover"
            loading="lazy"
        />
    )

    return (
        <article className={cn('rounded-2xl border-gold-card bg-white p-3 shadow-card', className)}>
            <div className="flex gap-3">
                {to ? (
                    <Link to={to} className="focus-ring shrink-0 rounded-xl">
                        {media}
                    </Link>
                ) : (
                    media
                )}
                <div className="flex flex-1 flex-col text-start">
                    <div className="flex items-start justify-between gap-2">
                        <h3 className="min-w-0 flex-1 text-base font-bold text-dark">
                            {to ? (
                                <Link to={to} className="focus-ring rounded-sm hover:text-gold">
                                    {title}
                                </Link>
                            ) : (
                                title
                            )}
                        </h3>
                        {typeLabel && (
                            <span
                                className={cn(
                                    'shrink-0 rounded-md px-2 py-0.5 text-xs font-bold',
                                    kind === 'car'
                                        ? 'bg-gold text-white'
                                        : 'bg-dark text-white',
                                )}
                            >
                                {typeLabel}
                            </span>
                        )}
                    </div>
                    <p className="mt-1 flex items-center justify-start gap-1 text-xs text-muted md:text-sm">
                        <span>{location}</span>
                        <MapPin className="size-3 shrink-0" aria-hidden />
                    </p>
                    <p className="mt-0.5 flex items-center justify-start gap-1 text-xs text-muted md:text-sm">
                        <span>{specs}</span>
                        <Square className="size-3 shrink-0" aria-hidden />
                    </p>
                    {contactPhone && (
                        <p className="mt-0.5 text-xs text-muted md:text-sm">
                            <PhoneNumber>{contactPhone}</PhoneNumber>
                        </p>
                    )}
                    {(publishedAt || timeAgo) && (
                        <p className="mt-0.5 flex items-center justify-start gap-1 text-xs text-muted md:text-sm">
                            <span>{publishedAt ?? timeAgo}</span>
                            {timeAgo && <Clock className="size-3 shrink-0" aria-hidden />}
                        </p>
                    )}
                    <PriceText className="mt-auto block text-lg font-bold text-dark">
                        {priceLabel}
                    </PriceText>
                </div>
            </div>

            {variant === 'active' && (
                <div className="mt-3 grid grid-cols-4 gap-2">
                    {[
                        {
                            label: 'تعديل',
                            icon: Pencil,
                            key: 'edit',
                            to: editTo,
                        },
                        featured
                            ? {
                                  label: 'إزالة التمييز',
                                  icon: Star,
                                  danger: true,
                                  messageKey: 'removeFeatured',
                                  action: onUnfeature,
                                  key: 'unfeature',
                              }
                            : {
                                  label: 'تمييز',
                                  icon: Star,
                                  messageKey: 'featureListing',
                                  action: onFeature,
                                  key: 'feature',
                              },
                        {
                            label: 'أرشفة',
                            icon: Archive,
                            messageKey: 'archiveListing',
                            action: onArchive,
                            key: 'archive',
                        },
                        {
                            label: 'حذف',
                            icon: Trash2,
                            danger: true,
                            messageKey: 'deleteListing',
                            action: onDelete,
                            key: 'delete',
                        },
                    ].map(({ label, icon: Icon, danger, messageKey, action, key, to: actionTo }) => {
                        const isThisLoading = actionLoading === key
                        const content = (
                            <>
                                {isThisLoading ? (
                                    <Spinner
                                        size="sm"
                                        className={
                                            danger
                                                ? 'border-danger/25 border-t-danger border-e-danger/40'
                                                : undefined
                                        }
                                        label={label}
                                    />
                                ) : (
                                    <Icon className="size-4" aria-hidden />
                                )}
                                {label}
                            </>
                        )
                        const className = cn(
                            'focus-ring flex cursor-pointer flex-col items-center gap-1.5 rounded-xl border-2 px-2 py-2.5 text-sm font-bold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50',
                            danger
                                ? 'border-danger text-danger hover:border-danger hover:bg-danger/5 active:scale-[0.98]'
                                : 'border-gold-border text-gold hover:border-gold hover:bg-gold/5 active:scale-[0.98]',
                        )
                        if (actionTo && key === 'edit') {
                            return (
                                <Link
                                    key={label}
                                    to={actionTo}
                                    className={className}
                                    aria-disabled={busy || undefined}
                                    onClick={(e) => {
                                        if (busy) e.preventDefault()
                                    }}
                                >
                                    {content}
                                </Link>
                            )
                        }
                        return (
                            <button
                                key={label}
                                type="button"
                                disabled={busy}
                                onClick={() =>
                                    messageKey ? handleAction(messageKey, action) : action?.()
                                }
                                className={className}
                            >
                                {content}
                            </button>
                        )
                    })}
                </div>
            )}

            {variant === 'request' && (
                <div className="mt-3 flex gap-2">
                    <Button
                        variant="success"
                        size="sm"
                        className="flex-1 font-bold"
                        loading={actionLoading === 'approve'}
                        disabled={busy && actionLoading !== 'approve'}
                        onClick={() => handleAction('approveRequest', onApprove)}
                    >
                        قبول
                    </Button>
                    <Button
                        variant="danger"
                        size="sm"
                        className="flex-1 font-bold"
                        loading={actionLoading === 'reject'}
                        disabled={busy && actionLoading !== 'reject'}
                        onClick={() => handleAction('rejectRequest', onReject)}
                    >
                        رفض
                    </Button>
                </div>
            )}

            {variant === 'archived' && (
                <div className="mt-3 flex gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 font-bold"
                        loading={actionLoading === 'restore'}
                        disabled={busy && actionLoading !== 'restore'}
                        onClick={() => handleAction('restoreListing', onRestore)}
                    >
                        {actionLoading === 'restore' ? null : (
                            <RotateCcw className="size-3.5" aria-hidden />
                        )}
                        استعادة
                    </Button>
                    <Button
                        variant="danger"
                        size="sm"
                        className="flex-1 font-bold"
                        loading={actionLoading === 'delete'}
                        disabled={busy && actionLoading !== 'delete'}
                        onClick={() => handleAction('deleteListing', onDelete)}
                    >
                        {actionLoading === 'delete' ? null : (
                            <Trash2 className="size-3.5" aria-hidden />
                        )}
                        حذف نهائي
                    </Button>
                </div>
            )}
        </article>
    )
}
