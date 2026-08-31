import { cn } from '@/lib/cn'

const sizeClasses = {
    sm: 'size-4 border-2',
    md: 'size-8 border-[3px]',
    lg: 'size-12 border-4',
}

/**
 * Gold brand loading spinner.
 * @param {{
 *   size?: 'sm' | 'md' | 'lg',
 *   className?: string,
 *   label?: string,
 * }} props
 */
export const Spinner = ({ size = 'md', className, label = 'جاري التحميل...' }) => (
    <span
        role="status"
        aria-label={label}
        className={cn(
            'inline-block shrink-0 animate-spin rounded-full border-gold/25 border-t-gold border-e-gold/40',
            sizeClasses[size],
            className,
        )}
    />
)
