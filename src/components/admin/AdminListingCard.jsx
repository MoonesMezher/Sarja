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
import { PriceText } from '@/components/ui/PriceText'
import { CONFIRM_MESSAGES } from '@/constants/confirmMessages'
import { useConfirm } from '@/context/ConfirmContext'
import { cn } from '@/lib/cn'

/**
 * @param {{
 *   title: string,
 *   location: string,
 *   specs: string,
 *   priceLabel: string,
 *   image: string,
 *   publishedAt?: string,
 *   timeAgo?: string,
 *   variant?: 'active' | 'request' | 'archived',
 *   featured?: boolean,
 *   className?: string,
 * }} props
 */
export const AdminListingCard = ({
    title,
    location,
    specs,
    priceLabel,
    image,
    publishedAt,
    timeAgo,
    variant = 'active',
    featured = false,
    className,
}) => {
    const confirm = useConfirm()

    const handleAction = async (messageKey, action) => {
        const ok = await confirm(CONFIRM_MESSAGES[messageKey])
        if (ok) action()
    }

    return (
        <article className={cn('rounded-2xl border-gold-card bg-white p-3 shadow-card', className)}>
            <div className="flex gap-3">
                <img
                    src={image}
                    alt={title}
                    className="h-24 w-28 shrink-0 rounded-xl object-cover"
                    loading="lazy"
                />
                <div className="flex flex-1 flex-col text-start">
                    <h3 className="text-base font-bold text-dark">{title}</h3>
                    <p className="mt-1 flex items-center justify-start gap-1 text-xs text-muted md:text-sm">
                        <span>{location}</span>
                        <MapPin className="size-3 shrink-0" aria-hidden />
                    </p>
                    <p className="mt-0.5 flex items-center justify-start gap-1 text-xs text-muted md:text-sm">
                        <span>{specs}</span>
                        <Square className="size-3 shrink-0" aria-hidden />
                    </p>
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
                        { label: 'تعديل', icon: Pencil, action: () => {} },
                        featured
                            ? {
                                  label: 'إزالة التمييز',
                                  icon: Star,
                                  danger: true,
                                  messageKey: 'removeFeatured',
                                  action: () => {},
                              }
                            : {
                                  label: 'تمييز',
                                  icon: Star,
                                  messageKey: 'featureListing',
                                  action: () => {},
                              },
                        {
                            label: 'أرشفة',
                            icon: Archive,
                            messageKey: 'archiveListing',
                            action: () => {},
                        },
                        {
                            label: 'حذف',
                            icon: Trash2,
                            danger: true,
                            messageKey: 'deleteListing',
                            action: () => {},
                        },
                    ].map(({ label, icon: Icon, danger, messageKey, action }) => (
                        <button
                            key={label}
                            type="button"
                            onClick={() =>
                                messageKey
                                    ? handleAction(messageKey, action)
                                    : action()
                            }
                        className={cn(
                            'focus-ring flex cursor-pointer flex-col items-center gap-1.5 rounded-xl border-2 px-2 py-2.5 text-sm font-bold transition-all duration-200',
                            danger
                                ? 'border-danger text-danger hover:border-danger hover:bg-danger/5 active:scale-[0.98]'
                                : 'border-gold-border text-gold hover:border-gold hover:bg-gold/5 active:scale-[0.98]',
                        )}
                        >
                            <Icon className="size-4" aria-hidden />
                            {label}
                        </button>
                    ))}
                </div>
            )}

            {variant === 'request' && (
                <div className="mt-3 flex gap-2">
                    <Button
                        variant="success"
                        size="sm"
                        className="flex-1 font-bold"
                        onClick={() =>
                            handleAction('approveRequest', () => {})
                        }
                    >
                        قبول
                    </Button>
                    <Button
                        variant="danger"
                        size="sm"
                        className="flex-1 font-bold"
                        onClick={() =>
                            handleAction('rejectRequest', () => {})
                        }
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
                        onClick={() =>
                            handleAction('restoreListing', () => {})
                        }
                    >
                        <RotateCcw className="size-3.5" aria-hidden />
                        استعادة
                    </Button>
                    <Button
                        variant="danger"
                        size="sm"
                        className="flex-1 font-bold"
                        onClick={() =>
                            handleAction('deleteListing', () => {})
                        }
                    >
                        <Trash2 className="size-3.5" aria-hidden />
                        حذف نهائي
                    </Button>
                </div>
            )}
        </article>
    )
}
