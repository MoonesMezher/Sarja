import { cn } from '@/lib/cn'

/**
 * Section title with decorative gold lines on md+, mobile layout preserved.
 * @param {{ title: string, id?: string, className?: string, action?: import('react').ReactNode }} props
 */
export const SectionHeader = ({ title, id, className, action }) => (
    <>
        {/* Mobile — title on start (right), action on end (left) */}
        <div className={cn('mb-4 flex items-center justify-between md:hidden', className)}>
            <h2 id={id} className="text-start text-lg font-bold text-dark">
                {title}
            </h2>
            {action}
        </div>

        {/* Desktop — decorative lines */}
        <div
            className={cn(
                'mb-4 hidden items-center gap-3 md:mb-6 md:flex lg:mb-8',
                className,
            )}
        >
            {action && <div className="ms-auto shrink-0">{action}</div>}
            <div className="h-px flex-1 bg-gold/30" />
            <h2
                id={id}
                className="shrink-0 text-start text-2xl font-bold text-dark lg:text-3xl"
            >
                {title}
            </h2>
            <div className="h-px flex-1 bg-gold/30" />
        </div>
    </>
)
