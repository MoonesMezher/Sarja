import { cn } from '@/lib/cn'
import { useInView } from '@/hooks/useInView'

/**
 * Scroll-triggered fade/slide-up wrapper. Animates once when entering the viewport.
 *
 * @param {{
 *   children: import('react').ReactNode,
 *   className?: string,
 *   delay?: 0 | 1 | 2 | 3,
 *   as?: string,
 * } & Record<string, unknown>} props
 */
export const Reveal = ({ children, className, delay = 0, as: Tag = 'div', ...rest }) => {
    const { ref, isVisible } = useInView()

    return (
        <Tag
            ref={ref}
            className={cn(
                /* min-w-0/w-full: grid items default min-width:auto and can expand
                   unequal columns; transforms then make that overflow scrollable */
                'reveal block w-full min-w-0 max-w-full',
                delay > 0 && `reveal-delay-${delay}`,
                isVisible && 'is-visible',
                className,
            )}
            {...rest}
        >
            {children}
        </Tag>
    )
}
