import { cn } from '@/lib/cn'

/**
 * @param {import('react').TextareaHTMLAttributes<HTMLTextAreaElement> & {
 *   label?: string,
 *   error?: string,
 * }} props
 */
export const Textarea = ({ label, error, className, id, ...props }) => (
    <div className="w-full">
        {label && (
            <label htmlFor={id} className="mb-2 block text-start text-base font-bold text-dark">
                {label}
            </label>
        )}
        <textarea
            id={id}
            className={cn(
                'w-full resize-y rounded-2xl border border-gold-border bg-white px-4 py-3.5 text-start text-base text-dark outline-none transition-colors placeholder:text-muted/60 focus:border-gold',
                error && 'border-danger',
                className,
            )}
            {...props}
        />
        {error && <p className="mt-1.5 text-start text-sm text-danger">{error}</p>}
    </div>
)
