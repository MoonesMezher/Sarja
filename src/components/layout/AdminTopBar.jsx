import { Link } from 'react-router-dom'
import { Bell, User } from 'lucide-react'
import { countUnreadNotifications, MOCK_ADMIN_NOTIFICATIONS } from '@/constants/mockNotifications'
import { ROUTES } from '@/constants/routes'
import { cn } from '@/lib/cn'

const unreadCount = countUnreadNotifications(MOCK_ADMIN_NOTIFICATIONS)

/**
 * Desktop admin top bar — lg+ only.
 * @param {{ title?: string, className?: string }} props
 */
export const AdminTopBar = ({ title = 'لوحة التحكم', className }) => (
    <div
        className={cn(
            'mb-6 hidden items-center justify-between rounded-2xl border-gold-card bg-white px-5 py-4 shadow-card lg:flex',
            className,
        )}
    >
        <div className="flex items-center gap-3">
            <Link
                to={ROUTES.adminNotifications}
                className="focus-ring relative flex size-10 cursor-pointer items-center justify-center rounded-xl text-muted transition-colors hover:bg-surface hover:text-dark"
                aria-label={`الإشعارات${unreadCount > 0 ? ` — ${unreadCount} غير مقروء` : ''}`}
            >
                <Bell className="size-5" aria-hidden />
                {unreadCount > 0 && (
                    <span className="absolute -top-1 -start-1 flex size-5 items-center justify-center rounded-full bg-danger text-xs font-bold text-white">
                        {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                )}
            </Link>
            <div className="flex items-center gap-2 rounded-xl border border-gold-border/40 bg-surface px-3 py-2">
                <div className="flex size-8 items-center justify-center rounded-full border border-gold">
                    <User className="size-4 text-gold" aria-hidden />
                </div>
                <div className="text-start">
                    <p className="text-sm font-bold text-dark">المسؤول العام</p>
                    <p className="text-xs text-muted">admin@yoursite.com</p>
                </div>
            </div>
        </div>

        <h1 className="text-start text-2xl font-bold text-dark xl:text-3xl">{title}</h1>
    </div>
)
