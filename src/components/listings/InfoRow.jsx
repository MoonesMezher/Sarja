import { cn } from '@/lib/cn'
import { LtrText } from '@/components/ui/LtrText'
import { hasDisplayValue } from '@/utils/hasDisplayValue'

/**
 * @param {{ label: string, value: unknown, icon?: import('react').ReactNode, className?: string, ltrValue?: boolean }} props
 */
export const InfoRow = ({ label, value, icon, className, ltrValue = false }) => {
    if (!hasDisplayValue(value)) return null

    const ValueTag = ltrValue ? LtrText : 'span'

    return (
        <div
            className={cn(
                'flex items-center justify-between gap-3 border-b border-dark/5 py-3 last:border-0',
                className,
            )}
        >
            <ValueTag className="text-base font-semibold text-dark">{value}</ValueTag>
            <div className="flex shrink-0 items-center gap-2 text-muted">
                <span className="text-sm">{label}</span>
                {icon && <span className="text-gold">{icon}</span>}
            </div>
        </div>
    )
}

/**
 * @param {{ items: { label: string, value: unknown, icon?: import('react').ReactNode, ltrValue?: boolean }[], className?: string }} props
 */
export const InfoGrid = ({ items, className }) => {
    const visible = (items ?? []).filter((item) => hasDisplayValue(item?.value))
    if (visible.length === 0) return null

    return (
        <div
            className={cn(
                'info-grid grid grid-cols-2 divide-x divide-x-reverse divide-dark/5 border-t border-dark/5',
                className,
            )}
        >
            {visible.map((item, i) => {
                const ValueTag = item.ltrValue ? LtrText : 'span'

                return (
                    <div
                        key={item.label}
                        className={cn(
                            'flex flex-col items-start gap-1 p-3 text-start',
                            i >= 2 && 'border-t border-dark/5',
                            visible.length % 2 === 1 &&
                                i === visible.length - 1 &&
                                'col-span-2 border-t',
                        )}
                    >
                        {item.icon && (
                            <div className="flex items-center gap-1.5 text-gold">{item.icon}</div>
                        )}
                        <span className="text-xs text-muted md:text-sm">{item.label}</span>
                        <ValueTag className="text-base font-bold text-dark">{item.value}</ValueTag>
                    </div>
                )
            })}
        </div>
    )
}
