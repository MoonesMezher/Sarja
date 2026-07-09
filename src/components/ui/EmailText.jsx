import { cn } from '@/lib/cn'
import { LtrText } from './LtrText'

/**
 * Renders an email address LTR within RTL layouts.
 * @param {{ children: import('react').ReactNode, className?: string, as?: keyof JSX.IntrinsicElements }} props
 */
export const EmailText = ({ children, className, as }) => (
    <LtrText as={as} className={cn('break-all', className)}>
        {children}
    </LtrText>
)
