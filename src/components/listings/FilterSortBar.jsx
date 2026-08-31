import { ChevronDown, Filter } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { CountBadge } from '@/components/ui/CountBadge'
import { cn } from '@/lib/cn'

/**
 * @param {{
 *   sortLabel?: string,
 *   resultCount?: number,
 *   onFilterClick?: () => void,
 *   onSortClick?: () => void,
 *   className?: string,
 * }} props
 */
export const FilterSortBar = ({
    sortLabel = 'الأحدث',
    resultCount,
    onFilterClick,
    onSortClick,
    className,
}) => (
    <div
        className={cn(
            'flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between',
            className,
        )}
    >
        <div className="flex flex-col gap-2 sm:flex-row">
            <Button
                variant="pale"
                size="sm"
                className="min-h-10 flex-1 sm:flex-none sm:px-6 lg:hidden"
                onClick={onFilterClick}
            >
                <Filter className="size-4" aria-hidden />
                تصفية
            </Button>
            <Button
                variant="pale"
                size="sm"
                className="min-h-10 flex-1 sm:flex-none sm:px-6"
                onClick={onSortClick}
            >
                {sortLabel}
                <ChevronDown className="size-4" aria-hidden />
            </Button>
        </div>
        <div className="flex justify-start">
            {typeof resultCount === 'number' ? (
                <CountBadge
                    count={resultCount}
                    label={resultCount === 1 ? 'نتيجة' : 'نتائج'}
                    size="sm"
                />
            ) : (
                <p className="text-start text-sm font-medium text-muted">عرض جميع النتائج</p>
            )}
        </div>
    </div>
)
