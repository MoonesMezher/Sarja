import { useState } from 'react'
import { BellOff } from 'lucide-react'
import { Button } from '@/components/ui'
import { NotificationItem } from './NotificationItem'

/**
 * @param {{
 *   initialNotifications: import('@/constants/mockNotifications').Notification[],
 *   emptyMessage?: string,
 * }} props
 */
export const NotificationsList = ({
    initialNotifications,
    emptyMessage = 'لا توجد إشعارات',
}) => {
    const [notifications, setNotifications] = useState(initialNotifications)

    const unreadCount = notifications.filter((n) => !n.read).length

    const markAllRead = () => {
        setNotifications((current) => current.map((n) => ({ ...n, read: true })))
    }

    const markRead = (id) => {
        setNotifications((current) =>
            current.map((n) => (n.id === id ? { ...n, read: true } : n)),
        )
    }

    if (notifications.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gold-border/50 bg-white px-6 py-16 text-center shadow-card">
                <div className="flex size-16 items-center justify-center rounded-full bg-gold/10">
                    <BellOff className="size-8 text-gold" aria-hidden />
                </div>
                <p className="mt-4 text-base font-bold text-dark md:text-lg">{emptyMessage}</p>
                <p className="mt-2 max-w-sm text-sm text-muted">
                    ستظهر هنا إشعارات حالة إعلاناتك والرسائل من النظام.
                </p>
            </div>
        )
    }

    return (
        <div>
            <div className="mb-4 flex items-center justify-between gap-3 md:mb-5">
                {unreadCount > 0 ? (
                    <Button
                        variant="outline"
                        size="sm"
                        pill={false}
                        className="min-h-9 shrink-0 px-4"
                        onClick={markAllRead}
                    >
                        تعليم الكل كمقروء
                    </Button>
                ) : (
                    <span className="text-xs text-muted md:text-sm">جميع الإشعارات مقروءة</span>
                )}
                <p className="text-start text-xs text-muted md:text-sm">
                    {unreadCount > 0 ? `${unreadCount} غير مقروء` : `${notifications.length} إشعار`}
                </p>
            </div>

            <ul className="list-none flex flex-col gap-3 md:gap-4" aria-label="قائمة الإشعارات">
                {notifications.map((notification) => (
                    <li key={notification.id}>
                        <NotificationItem notification={notification} onRead={markRead} />
                    </li>
                ))}
            </ul>
        </div>
    )
}
