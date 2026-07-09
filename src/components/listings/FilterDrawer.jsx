import { useEffect, useId, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { FilterPanel } from '@/components/listings/FilterPanel'
import { cn } from '@/lib/cn'

/**
 * Mobile bottom-sheet filter drawer.
 * @param {{
 *   open: boolean,
 *   onClose: () => void,
 *   type?: 'cars' | 'real-estate',
 *   filters: Record<string, string>,
 *   onApply: (filters: Record<string, string>) => void,
 *   onReset: () => void,
 * }} props
 */
export const FilterDrawer = ({ open, onClose, type, filters, onApply, onReset }) => {
    const titleId = useId()
    const drawerRef = useRef(null)
    const [draft, setDraft] = useState(filters)

    useEffect(() => {
        if (open) setDraft(filters)
    }, [open, filters])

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

    const handleChange = (key, value) => {
        setDraft((prev) => ({ ...prev, [key]: value }))
    }

    const handleApply = () => {
        onApply(draft)
        onClose()
    }

    const handleReset = () => {
        onReset()
        onClose()
    }

    return (
        <div className="fixed inset-0 z-[90] flex items-end justify-center lg:hidden">
            <button
                type="button"
                className="absolute inset-0 cursor-pointer bg-black/50"
                onClick={onClose}
                aria-label="إغلاق التصفية"
            />
            <div
                ref={drawerRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className={cn(
                    'relative flex max-h-[85vh] w-full flex-col rounded-t-3xl border-gold-card bg-white shadow-card',
                )}
            >
                <div className="flex shrink-0 items-center justify-between border-b border-dark/5 px-5 py-4">
                    <button
                        type="button"
                        onClick={onClose}
                        className="focus-ring rounded-full p-1.5 text-muted transition-colors hover:bg-surface hover:text-dark"
                        aria-label="إغلاق"
                    >
                        <X className="size-5" aria-hidden />
                    </button>
                    <h2 id={titleId} className="text-start text-base font-bold text-dark">
                        تصفية النتائج
                    </h2>
                </div>

                <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">
                    <FilterPanel
                        type={type}
                        filters={draft}
                        onChange={handleChange}
                        showHeader={false}
                        showActions={false}
                    />
                </div>

                <div className="shrink-0 space-y-2 border-t border-dark/5 px-5 py-4">
                    <Button className="w-full" size="md" onClick={handleApply}>
                        تطبيق التصفية
                    </Button>
                    <Button variant="outline" className="w-full" size="md" onClick={handleReset}>
                        مسح التصفية
                    </Button>
                </div>
            </div>
        </div>
    )
}
