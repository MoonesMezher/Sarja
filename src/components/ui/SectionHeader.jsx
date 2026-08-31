import { cn } from '@/lib/cn'

/**
 * Section title with optional action. In RTL: title on the right (start), action on the left (end).
 * @param {{ title: string, id?: string, className?: string, action?: import('react').ReactNode }} props
 */
export const SectionHeader = ({ title, id, className, action }) => (
    <>
        {/* Mobile — title on start (right), action on end (left) */}
        <div className={cn('mb-4 flex items-center justify-between gap-3 md:hidden', className)}>
            <h2 id={id} className="text-start text-lg font-bold text-dark">
                {title}
            </h2>
            {action}
        </div>

        {/* Desktop — title at start, decorative line, action at end */}
        <div
            className={cn(
                'mb-4 hidden items-center gap-3 md:mb-6 md:flex lg:mb-8',
                className,
            )}
        >
            <h2
                id={id}
                className="shrink-0 text-start text-2xl font-bold text-dark lg:text-3xl"
            >
                {title}
            </h2>
            <div className="h-px flex-1 bg-gold/30" />
            {action ? (
                <div className="shrink-0">{action}</div>
            ) : (
                <div className="h-px flex-1 bg-gold/30" aria-hidden />
            )}
        </div>
    </>
)
