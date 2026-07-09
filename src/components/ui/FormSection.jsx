import { cn } from '@/lib/cn'

/**
 * Grouped form section with card styling for desktop create flows.
 * @param {{ title: string, description?: string, children: import('react').ReactNode, className?: string }} props
 */
export const FormSection = ({ title, description, children, className }) => (
    <section
        className={cn(
            'rounded-2xl border-gold-card bg-white p-4 shadow-card md:rounded-3xl md:p-6',
            className,
        )}
    >
        <div className="mb-4 text-start md:mb-5">
            <h2 className="text-base font-bold text-dark md:text-lg">{title}</h2>
            {description && (
                <p className="mt-1 text-sm text-muted">{description}</p>
            )}
        </div>
        <div className="form-grid">{children}</div>
    </section>
)
