import { cn } from '@/lib/cn'

/**
 * @param {{ children: import('react').ReactNode, className?: string, narrow?: boolean, formWide?: boolean }} props
 */
export const Container = ({ children, className, narrow = false, formWide = false }) => (
    <div
        className={cn(
            formWide ? 'content-form-wide' : narrow ? 'content-narrow' : 'content-max',
            className,
        )}
    >
        {children}
    </div>
)
