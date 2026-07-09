import { useEffect, useId, useRef } from 'react'
import { Check, X } from 'lucide-react'
import { SORT_OPTIONS } from '@/constants/filters'
import { cn } from '@/lib/cn'

/**
 * Sort options bottom sheet / modal.
 * @param {{
 *   open: boolean,
 *   onClose: () => void,
 *   value: string,
 *   onChange: (value: string) => void,
 * }} props
 */
export const SortSheet = ({ open, onClose, value, onChange }) => {
    const titleId = useId()
    const sheetRef = useRef(null)

    useEffect(() => {
        if (!open) return undefined

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') onClose()
        }

        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        document.addEventListener('keydown', handleKeyDown)

        return () => {
            document.removeEventListener('keydown', handleKeyDown)
            document.body.style.overflow = previousOverflow
        }
    }, [open, onClose])

    if (!open) return null

    const handleSelect = (optionValue) => {
        onChange(optionValue)
        onClose()
    }

    return (
        <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-4">
            <button
                type="button"
                className="absolute inset-0 cursor-pointer bg-black/50"
                onClick={onClose}
                aria-label="إغلاق"
            />
            <div
                ref={sheetRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className={cn(
                    'relative w-full rounded-t-3xl border-gold-card bg-white p-5 shadow-card',
                    'sm:max-w-sm sm:rounded-2xl',
                )}
            >
                <div className="mb-4 flex items-center justify-between">
                    <button
                        type="button"
                        onClick={onClose}
                        className="focus-ring rounded-full p-1.5 text-muted transition-colors hover:bg-surface hover:text-dark"
                        aria-label="إغلاق"
                    >
                        <X className="size-5" aria-hidden />
                    </button>
                    <h2 id={titleId} className="text-start text-base font-bold text-dark">
                        ترتيب النتائج
                    </h2>
                </div>

                <ul className="list-none space-y-1" role="listbox" aria-label="خيارات الترتيب">
                    {SORT_OPTIONS.map((opt) => {
                        const active = value === opt.value
                        return (
                            <li key={opt.value}>
                                <button
                                    type="button"
                                    role="option"
                                    aria-selected={active}
                                    onClick={() => handleSelect(opt.value)}
                                    className={cn(
                                        'focus-ring flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-3 text-start text-sm font-medium transition-colors',
                                        active
                                            ? 'bg-gold/10 text-gold'
                                            : 'text-dark hover:bg-surface',
                                    )}
                                >
                                    {active && <Check className="size-4 shrink-0" aria-hidden />}
                                    <span>{opt.label}</span>
                                </button>
                            </li>
                        )
                    })}
                </ul>
            </div>
        </div>
    )
}
