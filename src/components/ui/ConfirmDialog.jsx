import { useEffect, useId, useRef } from 'react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/cn'

/**
 * @param {{
 *   open: boolean,
 *   onClose: () => void,
 *   onConfirm: () => void,
 *   title?: string,
 *   message?: string,
 *   confirmLabel?: string,
 *   cancelLabel?: string,
 *   variant?: 'danger' | 'default',
 * }} props
 */
export const ConfirmDialog = ({
    open,
    onClose,
    onConfirm,
    title = 'تأكيد',
    message,
    confirmLabel = 'تأكيد',
    cancelLabel = 'إلغاء',
    variant = 'default',
}) => {
    const titleId = useId()
    const dialogRef = useRef(null)

    useEffect(() => {
        if (!open) return undefined

        dialogRef.current?.querySelector('[data-confirm-cancel]')?.focus()

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                onClose()
                return
            }

            if (event.key !== 'Tab' || !dialogRef.current) return

            const focusable = dialogRef.current.querySelectorAll(
                'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
            )
            if (focusable.length === 0) return

            const first = focusable[0]
            const last = focusable[focusable.length - 1]

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault()
                last.focus()
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault()
                first.focus()
            }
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

    return (
        <div className="fixed inset-0 z-[100] flex items-end justify-center p-4 sm:items-center">
            <button
                type="button"
                className="absolute inset-0 cursor-pointer bg-black/50"
                onClick={onClose}
                aria-label="إغلاق"
            />
            <div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                dir="rtl"
                className={cn(
                    'relative w-full rounded-t-3xl border-gold-card bg-white p-5 shadow-card',
                    'sm:max-w-md sm:rounded-2xl sm:p-6',
                )}
            >
                <h2 id={titleId} className="text-start text-lg font-bold text-dark md:text-xl">
                    {title}
                </h2>
                {message && (
                    <p className="mt-3 text-start text-sm leading-relaxed text-muted md:text-base">
                        {message}
                    </p>
                )}
                <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end sm:gap-3">
                    <Button
                        data-confirm-cancel
                        variant="outline"
                        size="md"
                        className="w-full sm:w-auto"
                        onClick={onClose}
                    >
                        {cancelLabel}
                    </Button>
                    <Button
                        variant={variant === 'danger' ? 'danger' : 'primary'}
                        size="md"
                        className="w-full sm:w-auto"
                        onClick={onConfirm}
                    >
                        {confirmLabel}
                    </Button>
                </div>
            </div>
        </div>
    )
}
