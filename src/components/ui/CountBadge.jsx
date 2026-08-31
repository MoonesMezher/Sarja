import { formatNumber } from '@/utils'
import { cn } from '@/lib/cn'

const sizeStyles = {
    sm: {
        wrap: 'gap-1 rounded-full px-2.5 py-1',
        count: 'text-sm font-bold',
        label: 'text-xs font-semibold',
    },
    md: {
        wrap: 'gap-1.5 rounded-full px-3 py-1.5',
        count: 'text-sm font-bold',
        label: 'text-sm font-semibold',
    },
    lg: {
        wrap: 'gap-1.5 rounded-2xl px-3.5 py-2',
        count: 'text-sm font-bold md:text-base',
        label: 'text-sm font-bold',
    },
}

/**
 * Clear RTL number + Arabic unit as one pill (e.g. «2 طلب»).
 * Number uses Latin digits via formatNumber.
 * Alias: StatBadge
 *
 * @param {{
 *   count: number | string,
 *   label: string,
 *   size?: keyof typeof sizeStyles,
 *   className?: string,
 * }} props
 */
export const CountBadge = ({ count, label, size = 'md', className }) => {
    const styles = sizeStyles[size] ?? sizeStyles.md
    const display =
        typeof count === 'number' && Number.isFinite(count) ? formatNumber(count) : String(count)

    return (
        <span
            className={cn(
                'inline-flex max-w-full items-center justify-start text-start',
                'border border-gold/40 bg-gold/10 shadow-sm',
                styles.wrap,
                className,
            )}
            dir="rtl"
        >
            <span className={cn('tabular-nums leading-none text-dark', styles.count)}>
                {display}
            </span>
            <span className={cn('leading-none text-gold', styles.label)}>{label}</span>
        </span>
    )
}

/** @see CountBadge */
export const StatBadge = CountBadge

/**
 * Compact unread / nav count chip (number only or short unit).
 *
 * @param {{
 *   count: number,
 *   max?: number,
 *   className?: string,
 * }} props
 */
export const NavCountBadge = ({ count, max = 9, className }) => {
    if (!count || count < 1) return null
    const display = count > max ? `${max}+` : formatNumber(count)

    return (
        <span
            className={cn(
                'inline-flex min-w-6 shrink-0 items-center justify-center rounded-full',
                'bg-gold px-1.5 py-0.5 text-xs font-bold tabular-nums leading-none text-white',
                className,
            )}
            aria-hidden
        >
            {display}
        </span>
    )
}
