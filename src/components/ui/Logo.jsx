import { cn } from '@/lib/cn'

/**
 * @param {{ size?: 'sm' | 'md' | 'lg' | 'xl', className?: string, showText?: boolean }} props
 */
export const Logo = ({ size = 'md', className, showText = true }) => {
    const sizes = {
        sm: 'size-14', // 56px — header / compact bars
        md: 'size-20', // 80px — footer / landing
        lg: 'size-[4.5rem]', // 72px — side menu / feature panels
        xl: 'size-32', // 128px — auth / hero brand
    }

    return (
        <div className={cn('mr-0 flex w-fit flex-col items-center', className)}>
            <div className={cn('mr-0 overflow-hidden', sizes[size])}>
                <img
                    src="/logo.svg"
                    alt="سرجة"
                    width={128}
                    height={128}
                    className="mr-0 size-full max-h-none shrink-0 object-contain"
                    style={{
                        marginRight: 0,
                        objectViewBox: 'inset(19.3% 25.3% 26.7% 20.7%)',
                    }}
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
