import { formatNumber } from '@/utils'
import { cn } from '@/lib/cn'

/**
 * Dashboard statistic card — clear Latin digits + Arabic unit (RTL).
 *
 * @param {{
 *   label: string,
 *   value: string | number,
 *   unit?: string,
 *   subtext?: string,
 *   icon: import('react').ReactNode,
 *   iconBg?: string,
 *   className?: string,
 * }} props
 */
export const StatCard = ({
    label,
    value,
    unit,
    subtext,
    icon,
    iconBg = 'bg-gold/15',
    className,
}) => {
    const displayValue =
        typeof value === 'number' && Number.isFinite(value) ? formatNumber(value) : value

    return (
        <div
            className={cn(
                'rounded-2xl border-gold-card bg-white p-4 text-start shadow-card md:p-5',
                className,
            )}
        >
            <div className="mb-3 flex items-start justify-between gap-2">
                <p className="text-sm font-semibold text-muted md:text-base">{label}</p>
                <div
                    className={cn(
                        'flex size-10 shrink-0 items-center justify-center rounded-full',
                        iconBg,
                    )}
                >
                    {icon}
                </div>
            </div>
            <div className="flex flex-wrap items-baseline justify-start gap-2" dir="rtl">
                <p className="text-xl font-bold leading-none tabular-nums text-dark md:text-2xl">
                    {displayValue}
                </p>
                {unit ? (
                    <span className="text-sm font-bold text-gold">{unit}</span>
                ) : null}
            </div>
            {subtext ? (
                <p className="mt-2 text-start text-sm font-medium text-muted">{subtext}</p>
            ) : null}
        </div>
    )
}
