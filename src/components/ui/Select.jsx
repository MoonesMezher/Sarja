import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/cn'

/**
 * @param {import('react').SelectHTMLAttributes<HTMLSelectElement> & {
 *   label?: string,
 *   error?: string,
 *   placeholder?: string,
 *   options: Array<{ value: string, label: string }>,
 * }} props
 */
export const Select = ({
    label,
    error,
    placeholder,
    options,
    className,
    id,
    value,
    onChange,
    ...props
}) => (
    <div className="w-full">
        {label && (
            <label htmlFor={id} className="mb-2 block text-start text-base font-medium text-dark">
                {label}
            </label>
        )}
        <div className="relative">
            <select
                id={id}
                value={value}
                onChange={onChange}
                className={cn(
                    'focus-ring w-full cursor-pointer appearance-none rounded-full border border-gold-border bg-white py-3.5 pe-10 ps-4 text-start text-base text-dark outline-none transition-colors focus:border-gold',
                    !value && placeholder && 'text-muted/60',
                    error && 'border-danger',
                    className,
                )}
                {...props}
            >
                {placeholder && (
                    <option value="" disabled hidden>
                        {placeholder}
                    </option>
                )}
                {options.map((opt) => (
                    <option key={opt.value || opt.label} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
            <ChevronDown
                className="pointer-events-none absolute inset-y-0 start-4 size-4 self-center text-muted"
                aria-hidden
            />
        </div>
        {error && <p className="mt-1.5 text-start text-sm text-danger">{error}</p>}
    </div>
)
