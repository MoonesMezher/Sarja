import { cn } from '@/lib/cn'

/**
 * @param {{ size?: 'sm' | 'md' | 'lg' | 'xl', className?: string, showText?: boolean }} props
 */
export const Logo = ({ size = 'md', className, showText = true }) => {
    const sizes = {
        sm: 'size-20', // 80px — header / compact bars
        md: 'size-28', // 112px — footer / landing
        lg: 'size-32', // 128px — side menu / feature panels
        xl: 'size-44', // 176px — auth / hero brand
    }

    return (
        <div className={cn('mr-0 flex w-fit flex-col items-center', className)}>
            <div className={cn('mr-0 overflow-hidden', sizes[size])}>
                <img
                    src="/logo.png"
                    alt="سرجة"
                    width={128}
                    height={128}
                    className="mr-0 size-full max-h-none shrink-0 object-contain"
                />
            </div>
            {showText && (
                <span className="mt-1 text-xs font-medium text-gold md:text-sm">
                    سرجة
                </span>
            )}
        </div>
    )
}
