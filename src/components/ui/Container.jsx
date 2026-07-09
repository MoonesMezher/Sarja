import { cn } from '@/lib/cn'

/**
 * @param {{ children: import('react').ReactNode, className?: string, narrow?: boolean }} props
 */
export const Container = ({ children, className, narrow = false }) => (
    <div className={cn(narrow ? 'content-narrow' : 'content-max', className)}>{children}</div>
)
