import { Link } from 'react-router-dom'
import { CheckCircle, FileText, Info, Megaphone, XCircle } from 'lucide-react'
import { cn } from '@/lib/cn'
import { formatRelativeTime } from '@/utils/formatRelativeTime'

/** @type {Record<string, { icon: typeof Info, iconClass: string }>} */
const TYPE_CONFIG = {
    listing_approved: { icon: CheckCircle, iconClass: 'bg-success/10 text-success' },
    listing_rejected: { icon: XCircle, iconClass: 'bg-danger/10 text-danger' },
    listing_published: { icon: Megaphone, iconClass: 'bg-gold/15 text-gold' },
    new_submission: { icon: FileText, iconClass: 'bg-gold/15 text-gold' },
    system: { icon: Info, iconClass: 'bg-dark/5 text-muted' },
}

/**
 * @param {{
 *   notification: import('@/constants/mockNotifications').Notification,
 *   onRead?: (id: string) => void,
 * }} props
 */
export const NotificationItem = ({ notification, onRead }) => {
    const { id, type, title, message, createdAt, read, link } = notification
    const { icon: Icon, iconClass } = TYPE_CONFIG[type] ?? TYPE_CONFIG.system

    const handleActivate = () => {
        if (!read) onRead?.(id)
    }

    const inner = (
        <>
            <div
                className={cn(
                    'flex size-10 shrink-0 items-center justify-center rounded-xl md:size-11',
                    iconClass,
                )}
            >
                <Icon className="size-5" aria-hidden />
            </div>

            <div className="min-w-0 flex-1 text-start">
                <div className="flex items-start justify-start gap-2">
                    {!read && (
                        <span
                            className="mt-1.5 size-2 shrink-0 rounded-full bg-gold"
                            aria-label="غير مقروء"
                        />
                    )}
                    <h3 className="text-base font-bold text-dark md:text-lg">{title}</h3>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-muted md:text-base">{message}</p>
                <time
                    className="mt-2 block text-xs text-muted/80 md:text-sm"
                    dateTime={createdAt}
                >
                    {formatRelativeTime(createdAt)}
                </time>
            </div>
        </>
    )

    const className = cn(
        'flex w-full items-start gap-3 rounded-2xl border p-3.5 text-start transition-colors md:p-4',
        read
            ? 'border-gold-card/60 bg-white hover:bg-surface/50'
            : 'border-gold/40 bg-gold/5 shadow-card hover:bg-gold/10',
    )

    if (link) {
        return (
            <Link to={link} onClick={handleActivate} className={cn(className, 'focus-ring')}>
                {inner}
            </Link>
        )
    }

    return (
        <button type="button" onClick={handleActivate} className={cn(className, 'focus-ring cursor-pointer')}>
            {inner}
        </button>
    )
}
