import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { cn } from '@/lib/cn'

const LTR_INPUT_TYPES = new Set(['tel', 'email', 'url', 'number'])

/** English / ASCII placeholders should stay LTR in RTL forms. */
const isAsciiPlaceholder = (placeholder) =>
    typeof placeholder === 'string' && /^[\x20-\x7E]+$/.test(placeholder)

/**
 * @param {import('react').InputHTMLAttributes<HTMLInputElement> & {
 *   label?: string,
 *   error?: string,
 *   startIcon?: import('react').ReactNode,
 *   endIcon?: import('react').ReactNode,
 *   showPasswordToggle?: boolean,
 * }} props
 */
export const Input = ({
    label,
    error,
    startIcon,
    endIcon,
    showPasswordToggle,
    className,
    type = 'text',
    id,
    placeholder,
    dir: dirProp,
    ...props
}) => {
    const [showPassword, setShowPassword] = useState(false)
    const inputType = showPasswordToggle ? (showPassword ? 'text' : 'password') : type
    const useLtr =
        dirProp === 'ltr' ||
        LTR_INPUT_TYPES.has(type) ||
        isAsciiPlaceholder(placeholder)

    return (
        <div className="w-full">
            {label && (
                <label htmlFor={id} className="mb-2 block text-start text-base font-medium text-dark">
                    {label}
                </label>
            )}
            <div className="relative">
                {startIcon && (
                    <span className="pointer-events-none absolute inset-y-0 start-4 flex items-center text-muted">
                        {startIcon}
                    </span>
                )}
                <input
                    id={id}
                    type={inputType}
                    placeholder={placeholder}
                    dir={dirProp ?? (useLtr ? 'ltr' : undefined)}
                    className={cn(
                        'w-full rounded-full border border-gold-border bg-white py-3.5 text-base text-dark outline-none transition-colors placeholder:text-muted/60 focus:border-gold',
                        'text-start',
                        startIcon ? 'ps-12 pe-4' : 'px-4',
                        (endIcon || showPasswordToggle) && 'pe-12',
                        error && 'border-danger',
                        className,
                    )}
                    {...props}
                />
                {showPasswordToggle && (
                    <button
                        type="button"
                        tabIndex={-1}
                        onClick={() => setShowPassword((v) => !v)}
                        className="absolute inset-y-0 end-4 flex cursor-pointer items-center text-muted"
                        aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                    >
                        {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                )}
                {!showPasswordToggle && endIcon && (
                    <span className="pointer-events-none absolute inset-y-0 end-4 flex items-center text-muted">
                        {endIcon}
                    </span>
                )}
            </div>
            {error && <p className="mt-1.5 text-start text-sm text-danger">{error}</p>}
        </div>
    )
}
