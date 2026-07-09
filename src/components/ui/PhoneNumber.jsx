import { cn } from '@/lib/cn'

/**
 * Renders a phone number value LTR within RTL layouts.
 * @param {{ children: import('react').ReactNode, className?: string, as?: keyof JSX.IntrinsicElements }} props
 */
export const PhoneNumber = ({ children, className, as: Tag = 'span' }) => (
    <Tag dir="ltr" className={cn('ltr-isolate ltr-phone inline-block text-start', className)}>
        {children}
    </Tag>
)
