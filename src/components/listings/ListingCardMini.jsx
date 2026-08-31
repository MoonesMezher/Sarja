import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { LtrText } from '@/components/ui/LtrText'
import { PriceText } from '@/components/ui/PriceText'
import { CATEGORY_LABELS } from '@/constants/mockData'
import { cn } from '@/lib/cn'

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
 * }} props
 */
export const ListingCardMini = ({
    title,
    location,
    specs,
    priceLabel,
    image,
    category = 'sale',
    to,
    className,
}) => {
    const content = (
        <article
            className={cn(
                'w-44 shrink-0 overflow-hidden rounded-xl border-gold-card bg-white shadow-card transition-all duration-200 md:w-full',
                to && 'card-interactive',
                className,
            )}
        >
            <div className="relative overflow-hidden">
                <img
                    src={image}
                    alt={title}
                    className="listing-image-zoom h-24 w-full object-cover md:h-32 lg:h-36"
                    loading="lazy"
                />
                <Badge variant={category} className="absolute start-2 top-2">
                    {CATEGORY_LABELS[category] ?? category}
                </Badge>
            </div>
            <div className="min-w-0 p-2.5 text-start md:p-3">
                <h4
                    className={cn(
                        'wrap-break-word text-base font-bold leading-snug text-dark transition-colors duration-200 md:text-lg',
                        to && 'group-hover:text-gold',
                    )}
                >
                    {isLatinTitle(title) ? (
                        <LtrText className="block w-full whitespace-normal">{title}</LtrText>
                    ) : (
                        title
                    )}
                </h4>
                {location && (
                    <p
                        dir="rtl"
                        className="mt-0.5 flex min-w-0 flex-row items-start justify-start gap-0.5 text-start text-xs leading-snug text-muted md:text-sm"
                    >
                        <MapPin className="mt-0.5 size-2.5 shrink-0" aria-hidden />
                        <span className="min-w-0 flex-1 wrap-break-word text-start">{location}</span>
                    </p>
                )}
                {specs && (
                    <p className="mt-0.5 min-w-0 wrap-break-word text-xs leading-snug text-muted md:text-sm">
                        {specs}
                    </p>
                )}
                <PriceText className="mt-1 block wrap-break-word text-base font-bold leading-snug text-gold md:text-lg">
                    {priceLabel}
                </PriceText>
            </div>
        </article>
    )

    return to ? (
        <Link to={to} className="group focus-ring block shrink-0 cursor-pointer rounded-xl md:shrink">
            {content}
        </Link>
    ) : (
        content
    )
}
