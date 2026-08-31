import { Link } from 'react-router-dom'
import { Button } from './Button'
import { cn } from '@/lib/cn'

/**
 * Empty-state banner with clear hierarchy, optional supporting text, and CTA.
 * Matches LoginPrompt gold-border styling for consistency.
 *
 * @param {{
 *   title: string,
 *   description?: string,
 *   actionLabel?: string,
 *   actionTo?: string,
 *   onAction?: () => void,
 *   className?: string,
 * }} props
 */
export const EmptyState = ({
    title,
    description,
    actionLabel,
    actionTo,
    onAction,
    className,
}) => (
    <div
        className={cn(
            'rounded-2xl border border-gold/40 border-s-4 border-s-gold bg-gold/10 px-5 py-6 text-start shadow-sm md:px-6 md:py-8',
            className,
        )}
        role="status"
    >
        <p className="text-base font-bold text-dark md:text-lg">{title}</p>
        {description ? (
            <p className="mt-2 text-sm text-muted md:text-base">{description}</p>
        ) : null}
        {actionLabel && actionTo ? (
            <Link to={actionTo} className="mt-4 inline-block">
                <Button size="md">{actionLabel}</Button>
            </Link>
        ) : actionLabel && onAction ? (
            <Button type="button" size="md" className="mt-4" onClick={onAction}>
                {actionLabel}
            </Button>
        ) : null}
    </div>
)
