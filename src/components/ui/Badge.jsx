import { cn } from '@/lib/cn'

const variants = {
    sale: 'bg-gold text-white',
    rent: 'bg-gold text-white',
    investment: 'bg-warning text-white',
    default: 'bg-gold text-white',
}

/**
 * @param {{ children: import('react').ReactNode, variant?: keyof typeof variants, className?: string }} props
 */
export const Badge = ({ children, variant = 'default', className }) => (
    <span
        className={cn(
            'inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold',
            variants[variant],
            className,
        )}
    >
        {children}
    </span>
)
