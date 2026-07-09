import { FilterPanel } from '@/components/listings/FilterPanel'
import { cn } from '@/lib/cn'

/**
 * Sticky filter panel for list pages — visible lg+ only.
 * @param {{
 *   type?: 'cars' | 'real-estate',
 *   filters: Record<string, string>,
 *   onChange: (key: string, value: string) => void,
 *   onApply?: () => void,
 *   onReset?: () => void,
 *   className?: string,
 * }} props
 */
export const FilterSidebar = ({
    type = 'cars',
    filters,
    onChange,
    onApply,
    onReset,
    className,
}) => (
    <aside className={cn('hidden lg:block', className)} aria-label="تصفية النتائج">
        <div className="sticky top-24 rounded-2xl border-gold-card bg-white p-5 shadow-card">
            <FilterPanel
                type={type}
                filters={filters}
                onChange={onChange}
                onApply={onApply}
                onReset={onReset}
            />
        </div>
    </aside>
)
