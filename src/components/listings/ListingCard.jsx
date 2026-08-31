import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { PriceText } from '@/components/ui/PriceText'
import { CATEGORY_LABELS } from '@/constants/mockData'
import { cn } from '@/lib/cn'

/** Latin-heavy listing titles (e.g. BMW E39) read better in an LTR isolate. */
const isLatinTitle = (title) => /^[\x20-\x7E]+$/.test(String(title || '').trim())

/** No `block` here — it fights line-clamp's display (-webkit-box / flow-root). */
const titleTextClass =
    'line-clamp-2 w-full min-w-0 overflow-hidden text-ellipsis wrap-anywhere'

/**
 * @param {{
 *   title: string,
 *   location?: string,
 *   specs?: string,
 *   priceLabel: string,
 *   image: string,
 *   category?: string,
 *   to?: string,
 *   className?: string,
 *   compact?: boolean,
 *   horizontal?: boolean,
 * }} props
 */
export const ListingCard = ({
    title,
    location,
    specs,
    priceLabel,
    image,
    category = 'sale',
    to,
    className,
    compact = false,
    horizontal = false,
}) => {
    const latin = isLatinTitle(title)

    const content = (
        <article
            className={cn(
                'h-full w-full min-w-0 max-w-full overflow-hidden rounded-2xl border-gold-card bg-white shadow-card transition-all duration-200',
                to && 'card-interactive',
                /* CSS grid (not flex+%): image track capped, text track minmax(0,1fr) cannot inflate card */
                horizontal
                    ? 'grid grid-cols-1 sm:grid-cols-[minmax(0,10.5rem)_minmax(0,1fr)] md:grid-cols-[minmax(0,11.5rem)_minmax(0,1fr)] lg:grid-cols-[minmax(0,13rem)_minmax(0,1fr)]'
                    : 'flex flex-col',
                className,
            )}
        >
            <div
                className={cn(
                    'relative min-w-0 overflow-hidden',
                    horizontal
                        ? 'h-44 w-full sm:h-auto sm:min-h-[9.5rem]'
                        : 'w-full shrink-0',
                )}
            >
                <img
                    src={image}
                    alt={title}
                    className={cn(
                        'listing-image-zoom max-w-full object-cover',
                        horizontal
                            ? 'h-full w-full sm:absolute sm:inset-0'
                            : 'h-40 w-full md:h-44 lg:h-48 xl:h-52',
                    )}
                    loading="lazy"
                />
                <Badge variant={category} className="absolute start-3 top-3">
                    {CATEGORY_LABELS[category] ?? category}
                </Badge>
            </div>
            <div
                className={cn(
                    'flex min-w-0 w-full flex-col justify-center overflow-hidden p-3 text-start md:p-4',
                    compact && 'p-2.5',
                    horizontal && 'sm:min-w-0 sm:p-4 lg:p-5',
                    !horizontal && 'flex-1',
                )}
            >
                <h3
                    className={cn(
                        'min-w-0 w-full overflow-hidden text-base font-bold text-dark transition-colors duration-200 md:text-lg lg:text-xl',
                        to && 'group-hover:text-gold',
                    )}
                >
                    <span
                        dir={latin ? 'ltr' : undefined}
                        className={cn(titleTextClass, latin && 'ltr-isolate text-start')}
                    >
                        {title}
                    </span>
                </h3>
                {location && (
                    <p
                        dir="rtl"
                        className="mt-1 flex min-w-0 flex-row items-center justify-start gap-1 overflow-hidden text-start text-sm text-muted md:text-base"
                    >
                        <MapPin className="size-3 shrink-0" aria-hidden />
                        <span className="min-w-0 flex-1 truncate text-start">{location}</span>
                    </p>
                )}
                {specs && (
                    <p className="mt-1 line-clamp-2 min-w-0 overflow-hidden wrap-anywhere text-sm text-muted md:text-base">
                        {specs}
                    </p>
                )}
                <PriceText className="mt-2 block min-w-0 max-w-full truncate text-base font-bold text-gold md:text-lg lg:mt-3">
                    {priceLabel}
                </PriceText>
            </div>
        </article>
    )

    return to ? (
        <Link
            to={to}
            className="group focus-ring block h-full w-full min-w-0 max-w-full overflow-hidden rounded-2xl"
        >
            {content}
        </Link>
    ) : (
        content
    )
}
