import { cn } from '@/lib/cn'

/** @param {{ title: string, description?: string, children?: import('react').ReactNode, className?: string }} props */
export const PlaceholderCard = ({ title, description, children, className }) => (
    <div
        className={cn(
            'rounded-xl border border-gold/30 bg-white p-6 shadow-sm',
            className,
        )}
    >
        <h2 className="text-start text-lg font-semibold text-dark">{title}</h2>
        {description && <p className="mt-2 text-start text-sm text-dark-700">{description}</p>}
        {children && <div className="mt-4">{children}</div>}
    </div>
)
