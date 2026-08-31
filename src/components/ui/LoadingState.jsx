import { cn } from '@/lib/cn'
import { Spinner } from './Spinner'

/**
 * Centered loading UI for async / API states.
 * @param {{
 *   label?: string | null,
 *   size?: 'sm' | 'md' | 'lg',
 *   fullSection?: boolean,
 *   className?: string,
 * }} props
 */
export const LoadingState = ({
    label = 'جاري التحميل...',
    size = 'md',
    fullSection = false,
    className,
}) => (
    <div
        className={cn(
            'flex flex-col items-center justify-center gap-3 text-center',
            fullSection ? 'min-h-[40vh] w-full py-16' : 'w-full py-12',
            className,
        )}
        role="status"
        aria-live="polite"
        aria-busy="true"
    >
        <Spinner size={size} label={label || 'جاري التحميل...'} />
        {label ? (
            <p className="text-sm text-muted md:text-base">{label}</p>
        ) : null}
    </div>
)
