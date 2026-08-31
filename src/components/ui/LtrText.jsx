import { cn } from '@/lib/cn'

/**
 * Renders LTR content (emails, URLs, prices, Latin text) correctly within RTL layouts.
 * @param {{ children: import('react').ReactNode, className?: string, as?: keyof JSX.IntrinsicElements }} props
 */
export const LtrText = ({ children, className, as: Tag = 'span' }) => (
    <Tag dir="ltr" className={cn('ltr-isolate inline-block max-w-full min-w-0 text-start', className)}>
        {children}
    </Tag>
)
