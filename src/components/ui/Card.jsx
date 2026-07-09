import { cn } from '@/lib/cn'

/**
 * @param {{
 *   children: import('react').ReactNode,
 *   title?: string,
 *   className?: string,
 *   padding?: boolean,
 *   interactive?: boolean,
 * }} props
 */
export const Card = ({ children, title, className, padding = true, interactive = false }) => (
    <div
        className={cn(
            'rounded-2xl border-gold-card bg-white text-start shadow-card',
            padding && 'p-4',
            interactive && 'card-interactive cursor-pointer',
            className,
        )}
    >
        {title && (
            <h3 className="mb-3 text-start text-base font-bold text-dark md:text-lg">{title}</h3>
        )}
        {children}
    </div>
)
