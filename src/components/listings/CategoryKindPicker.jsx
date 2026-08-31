import { Car, Building2 } from 'lucide-react'
import { cn } from '@/lib/cn'

/**
 * Create-post category cards — matches create-post-screen.pdf
 * @param {{
 *   value: 'car' | 'real-estate',
 *   onChange: (kind: 'car' | 'real-estate') => void,
 *   className?: string,
 * }} props
 */
export const CategoryKindPicker = ({ value, onChange, className }) => {
    const options = [
        { kind: 'real-estate', label: 'عقارات', Icon: Building2 },
        { kind: 'car', label: 'سيارات', Icon: Car },
    ]

    return (
        <div className={cn('w-full', className)}>
            <p className="mb-3 text-start text-base font-bold text-dark">اختر الفئة</p>
            <div className="grid grid-cols-2 gap-3">
                {options.map(({ kind, label, Icon }) => {
                    const selected = value === kind
                    return (
                        <button
                            key={kind}
                            type="button"
                            onClick={() => onChange(kind)}
                            className={cn(
                                'focus-ring flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 bg-white px-4 py-6 transition-all duration-200',
                                selected
                                    ? 'border-gold shadow-sm'
                                    : 'border-gold-border/40 hover:border-gold/50',
                            )}
                            aria-pressed={selected}
                        >
                            <span
                                className={cn(
                                    'flex size-14 items-center justify-center rounded-full',
                                    selected ? 'bg-gold/15' : 'bg-gold-pale/50',
                                )}
                            >
                                <Icon
                                    className={cn(
                                        'size-7',
                                        selected ? 'text-gold' : 'text-gold/70',
                                    )}
                                    aria-hidden
                                />
                            </span>
                            <span
                                className={cn(
                                    'text-base font-bold',
                                    selected ? 'text-gold' : 'text-dark',
                                )}
                            >
                                {label}
                            </span>
                        </button>
                    )
                })}
            </div>
        </div>
    )
}
