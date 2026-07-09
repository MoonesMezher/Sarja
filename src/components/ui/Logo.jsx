import { cn } from '@/lib/cn'

/**
 * @param {{ size?: 'sm' | 'md' | 'lg' | 'xl', className?: string, showText?: boolean }} props
 */
export const Logo = ({ size = 'md', className, showText = true }) => {
    const sizes = {
        sm: 'h-8',
        md: 'h-12',
        lg: 'h-16',
        xl: 'h-24',
    }

    return (
        <div className={cn('flex flex-col items-center', className)}>
            <img
                src="/logo.png"
                alt="SARJA GROUP"
                className={cn('w-auto object-contain', sizes[size])}
            />
            {showText && (
                <span className="mt-1 text-xs font-medium tracking-[0.25em] text-gold md:text-sm">
                    SARJA GROUP
                </span>
            )}
        </div>
    )
}
