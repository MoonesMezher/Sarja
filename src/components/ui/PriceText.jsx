import { cn } from '@/lib/cn'
import { LtrText } from './LtrText'

/**
 * Renders a price or numeric label LTR within RTL layouts.
 * @param {{ children: import('react').ReactNode, className?: string, as?: keyof JSX.IntrinsicElements }} props
 */
export const PriceText = ({ children, className, as }) => (
    <LtrText as={as} className={cn('tabular-nums', className)}>
        {children}
    </LtrText>
)
