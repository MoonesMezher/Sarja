import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { LtrText } from '@/components/ui/LtrText'
import { PriceText } from '@/components/ui/PriceText'
import { CATEGORY_LABELS } from '@/constants/mockData'
import { cn } from '@/lib/cn'

/** Latin-heavy listing titles (e.g. BMW E39) read better in an LTR isolate. */
const isLatinTitle = (title) => /^[\x20-\x7E]+$/.test(title.trim())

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
    const content = (
        <article
            className={cn(
                'h-full overflow-hidden rounded-2xl border-gold-card bg-white shadow-card transition-all duration-200',
                to && 'card-interactive',
                horizontal && 'lg:flex lg:flex-row',
                className,
            )}
        >
            <div className={cn('relative overflow-hidden', horizontal && 'lg:w-2/5 lg:shrink-0')}>
                <img
                    src={image}
                    alt={title}
                    className={cn(
                        'listing-image-zoom w-full object-cover',
                        horizontal
                            ? 'h-40 md:h-44 lg:h-full lg:min-h-[10rem]'
                            : 'h-40 md:h-44 lg:h-48 xl:h-52',
                    )}
                    loading="lazy"
                />
                <Badge variant={category} className="absolute start-3 top-3">
                    {CATEGORY_LABELS[category] ?? category}
                </Badge>
            </div>
            <div
                className={cn(
                    'p-3 text-start md:p-4',
                    compact && 'p-2.5',
                    horizontal && 'lg:flex lg:flex-1 lg:flex-col lg:justify-center lg:p-5',
                )}
            >
                <h3
                    className={cn(
                        'truncate text-base font-bold text-dark transition-colors duration-200 md:text-lg lg:text-xl',
                        to && 'group-hover:text-gold',
                    )}
                >
                    {isLatinTitle(title) ? <LtrText>{title}</LtrText> : title}
                </h3>
                {location && (
                    <p className="mt-1 flex items-center justify-start gap-1 text-sm text-muted md:text-base">
                        <span className="line-clamp-2">{location}</span>
                        <MapPin className="size-3 shrink-0" aria-hidden />
                    </p>
                )}
                {specs && <p className="mt-1 text-sm text-muted md:text-base">{specs}</p>}
                <PriceText className="mt-2 block text-base font-bold text-gold md:text-lg lg:mt-3">
                    {priceLabel}
                </PriceText>
            </div>
        </article>
    )

    return to ? (
        <Link to={to} className="group focus-ring block h-full min-w-0 cursor-pointer rounded-2xl">
            {content}
        </Link>
    ) : (
        content
    )
}
