import { cn } from '@/lib/cn'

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
        <h1 className="text-start text-2xl font-bold text-dark xl:text-3xl">{title}</h1>
    </div>
)
