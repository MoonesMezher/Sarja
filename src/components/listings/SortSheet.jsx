import { useEffect, useId, useRef, useState } from 'react'
import { Check, X } from 'lucide-react'
import { SORT_OPTIONS } from '@/constants/filters'
import { cn } from '@/lib/cn'

const SHEET_TRANSITION_MS = 300

/**
 * Keeps the sheet mounted through open/close animation.
 * @param {boolean} open
 * @param {number} [durationMs]
 */
const useSheetPresence = (open, durationMs = SHEET_TRANSITION_MS) => {
    const [mounted, setMounted] = useState(open)
    const [visible, setVisible] = useState(open)

    useEffect(() => {
        if (open) {
            setMounted(true)
            const id = requestAnimationFrame(() => {
                requestAnimationFrame(() => setVisible(true))
            })
            return () => cancelAnimationFrame(id)
        }

        setVisible(false)
        const timer = setTimeout(() => setMounted(false), durationMs)
        return () => clearTimeout(timer)
    }, [open, durationMs])

    return { mounted, visible }
}

/**
 * Sort options bottom sheet / centered modal.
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
    const { mounted, visible } = useSheetPresence(open)

    useEffect(() => {
        if (!mounted) return undefined

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') onClose()
        }

        const previousOverflow = document.body.style.overflow
        const previousPaddingEnd = document.body.style.paddingInlineEnd
        const scrollbarGap = window.innerWidth - document.documentElement.clientWidth
        document.body.style.overflow = 'hidden'
        if (scrollbarGap > 0) {
            document.body.style.paddingInlineEnd = `${scrollbarGap}px`
        }
        document.addEventListener('keydown', handleKeyDown)

        sheetRef.current?.querySelector('[data-sort-close]')?.focus()

        return () => {
            document.removeEventListener('keydown', handleKeyDown)
            document.body.style.overflow = previousOverflow
            document.body.style.paddingInlineEnd = previousPaddingEnd
        }
    }, [mounted, onClose])

    if (!mounted) return null

    const handleSelect = (optionValue) => {
        onChange(optionValue)
        onClose()
    }

    return (
        <div
            className="fixed inset-0 z-[90] flex items-end justify-center md:items-center md:p-4"
            aria-hidden={!visible}
        >
            <button
                type="button"
                className={cn(
                    'absolute inset-0 cursor-pointer bg-black/50 transition-opacity duration-300 ease-out',
                    visible ? 'opacity-100' : 'opacity-0',
                )}
                onClick={onClose}
                aria-label="إغلاق"
                tabIndex={visible ? 0 : -1}
            />
            <div
                ref={sheetRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                dir="rtl"
                className={cn(
                    'relative w-full border-gold-card bg-white shadow-card',
                    'rounded-t-3xl md:max-w-sm md:rounded-2xl',
                    'pb-[env(safe-area-inset-bottom)] md:pb-0',
                    'transition-[transform,opacity] duration-300 ease-out',
                    'md:origin-center',
                    visible
                        ? 'translate-y-0 opacity-100 md:scale-100'
                        : 'translate-y-full opacity-0 md:translate-y-0 md:scale-95',
                )}
            >
                {/* Drag handle — mobile bottom sheet */}
                <div className="flex justify-center pt-3 md:hidden" aria-hidden>
                    <span className="h-1 w-10 rounded-full bg-dark/15" />
                </div>

                <div className="px-5 pb-5 pt-3 md:p-6">
                    <div className="mb-4 flex items-center justify-between gap-3 border-b border-dark/5 pb-4">
                        <h2
                            id={titleId}
                            className="text-start text-base font-bold text-dark md:text-lg"
                        >
                            ترتيب النتائج
                        </h2>
                        <button
                            type="button"
                            data-sort-close
                            onClick={onClose}
                            className="focus-ring -me-1.5 rounded-full p-1.5 text-muted transition-colors hover:bg-surface hover:text-dark"
                            aria-label="إغلاق"
                        >
                            <X className="size-5" aria-hidden />
                        </button>
                    </div>

                    <ul
                        className="list-none space-y-2 p-0"
                        role="listbox"
                        aria-label="خيارات الترتيب"
                    >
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
                                            'focus-ring flex min-h-12 w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-start text-sm font-medium transition-colors duration-200',
                                            active
                                                ? 'border-gold bg-gold/10 text-gold shadow-sm'
                                                : 'border-transparent bg-surface text-dark hover:border-gold/30 hover:bg-gold/5',
                                        )}
                                    >
                                        <span className="min-w-0 flex-1 text-start leading-snug">
                                            {opt.label}
                                        </span>
                                        <span
                                            className={cn(
                                                'flex size-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
                                                active
                                                    ? 'border-gold bg-gold text-white'
                                                    : 'border-dark/20 bg-white',
                                            )}
                                            aria-hidden
                                        >
                                            {active && <Check className="size-3 stroke-[3]" />}
                                        </span>
                                    </button>
                                </li>
                            )
                        })}
                    </ul>
                </div>
            </div>
        </div>
    )
}
