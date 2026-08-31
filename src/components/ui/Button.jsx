import { cn } from '@/lib/cn'
import { Spinner } from './Spinner'

const variants = {
    primary:
        'bg-gold-gradient text-white shadow-sm hover:brightness-105 hover:shadow-md active:scale-[0.98] disabled:hover:brightness-100 disabled:hover:shadow-sm disabled:active:scale-100',
    secondary:
        'bg-dark text-surface hover:bg-dark-800 hover:shadow-md active:scale-[0.98] disabled:hover:bg-dark disabled:hover:shadow-none disabled:active:scale-100',
    outline:
        'border border-gold-border bg-white text-gold hover:border-gold hover:bg-gold/5 hover:shadow-sm active:scale-[0.98] disabled:hover:border-gold-border disabled:hover:bg-white disabled:hover:shadow-none disabled:active:scale-100',
    ghost:
        'text-dark hover:bg-dark/5 active:bg-dark/10 disabled:hover:bg-transparent',
    pale:
        'bg-gold-pale text-white hover:brightness-95 hover:shadow-sm active:scale-[0.98] disabled:hover:brightness-100 disabled:hover:shadow-none disabled:active:scale-100',
    danger:
        'border border-danger bg-white text-danger hover:border-danger hover:bg-danger/5 hover:shadow-sm active:scale-[0.98]',
    success:
        'border border-success bg-white text-success hover:border-success hover:bg-success/5 hover:shadow-sm active:scale-[0.98]',
}

const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-6 py-3.5 text-base md:text-lg',
}

const spinnerTone = {
    primary: 'border-white/30 border-t-white border-e-white/50',
    secondary: 'border-surface/30 border-t-surface border-e-surface/50',
    outline: 'border-gold/25 border-t-gold border-e-gold/40',
    ghost: 'border-dark/20 border-t-dark border-e-dark/40',
    pale: 'border-white/30 border-t-white border-e-white/50',
    danger: 'border-danger/25 border-t-danger border-e-danger/40',
    success: 'border-success/25 border-t-success border-e-success/40',
}

/**
 * @param {import('react').ButtonHTMLAttributes<HTMLButtonElement> & {
 *   variant?: keyof typeof variants,
 *   size?: keyof typeof sizes,
 *   pill?: boolean,
 *   loading?: boolean,
 * }} props
 */
export const Button = ({
    className,
    variant = 'primary',
    size = 'md',
    pill = true,
    type = 'button',
    loading = false,
    disabled,
    children,
    ...props
}) => (
    <button
        type={type}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        className={cn(
            'focus-ring inline-flex cursor-pointer items-center justify-center gap-2 font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:pointer-events-none disabled:opacity-50',
            pill ? 'rounded-full' : 'rounded-xl',
            variants[variant],
            sizes[size],
            className,
        )}
        {...props}
    >
        {loading ? (
            <Spinner
                size="sm"
                className={spinnerTone[variant]}
                label="جاري المعالجة..."
            />
        ) : null}
        {children}
    </button>
)
