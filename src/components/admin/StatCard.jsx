import { cn } from '@/lib/cn'

/**
 * @param {{
 *   label: string,
 *   value: string | number,
 *   subtext?: string,
 *   icon: import('react').ReactNode,
 *   iconBg?: string,
 *   className?: string,
 * }} props
 */
export const StatCard = ({ label, value, subtext, icon, iconBg = 'bg-gold/15', className }) => (
    <div className={cn('rounded-2xl bg-white p-4 text-start shadow-card', className)}>
        <div className={cn('mb-3 ms-auto flex size-10 items-center justify-center rounded-full', iconBg)}>
            {icon}
        </div>
        <p className="text-sm text-muted">{label}</p>
        <p className="mt-1 text-2xl font-bold text-dark">{value}</p>
        {subtext && <p className="mt-0.5 text-xs text-muted md:text-sm">{subtext}</p>}
    </div>
)
