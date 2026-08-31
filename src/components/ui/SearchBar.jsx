import { forwardRef } from 'react'
import { Search } from 'lucide-react'
import { cn } from '@/lib/cn'

/**
 * @param {import('react').InputHTMLAttributes<HTMLInputElement> & { className?: string }} props
 */
export const SearchBar = forwardRef(function SearchBar(
    { className, placeholder = 'ابحث...', ...props },
    ref,
) {
    return (
        <div className={cn('relative', className)}>
            <Search className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-gold" />
            <input
                ref={ref}
                type="search"
                placeholder={placeholder}
                className="w-full rounded-full border-2 border-gold-border bg-white py-3.5 pe-4 ps-12 text-start text-base text-dark shadow-card outline-none placeholder:text-muted/70 focus:border-gold md:py-4 md:text-lg lg:max-w-none"
                {...props}
            />
        </div>
    )
})
