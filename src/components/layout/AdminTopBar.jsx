import { User } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { cn } from '@/lib/cn'

/**
 * Desktop admin top bar — lg+ only.
 * RTL: title at start (right), user at end (left).
 * @param {{ title?: string, className?: string }} props
 */
export const AdminTopBar = ({ title = 'لوحة التحكم', className }) => {
    const { user } = useAuth()

    return (
        <div
            className={cn(
                'mb-6 hidden items-center justify-between rounded-2xl border-gold-card bg-white px-5 py-4 shadow-card lg:flex',
                className,
            )}
        >
            <h1 className="text-start text-2xl font-bold text-dark xl:text-3xl">{title}</h1>

            <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 rounded-xl border border-gold-border/40 bg-surface px-3 py-2">
                    <div className="flex size-8 items-center justify-center rounded-full border border-gold">
                        <User className="size-4 text-gold" aria-hidden />
                    </div>
                    <div className="text-start">
                        <p className="text-sm font-bold text-dark">
                            {user?.fullName || 'المسؤول العام'}
                        </p>
                        <p className="text-xs text-muted">{user?.email || 'admin@sarja.com'}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
