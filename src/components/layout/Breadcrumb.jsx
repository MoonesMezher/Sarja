import { Link } from 'react-router-dom'
import { Home, ChevronLeft } from 'lucide-react'
import { cn } from '@/lib/cn'

/**
 * @param {{ items: { label: string, to?: string }[], className?: string }} props
 */
export const Breadcrumb = ({ items, className }) => (
    <nav
        aria-label="مسار التنقل"
        className={cn('flex flex-wrap items-center justify-start gap-1 text-sm text-muted', className)}
    >
        <Link to="/" className="cursor-pointer text-gold" aria-label="الرئيسية">
            <Home className="size-4" aria-hidden />
        </Link>
        {items.map((item) => (
            <span key={item.label} className="flex items-center gap-1">
                <ChevronLeft className="size-3" aria-hidden />
                {item.to ? (
                    <Link to={item.to} className="cursor-pointer hover:text-gold">
                        {item.label}
                    </Link>
                ) : (
                    <span>{item.label}</span>
                )}
            </span>
        ))}
    </nav>
)
