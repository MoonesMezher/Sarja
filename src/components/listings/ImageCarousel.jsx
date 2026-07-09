import { useState } from 'react'
import { BackButton } from '@/components/ui/BackButton'
import { cn } from '@/lib/cn'

/**
 * @param {{
 *   images: string[],
 *   title?: string,
 *   className?: string,
 *   showBack?: boolean,
 *   variant?: 'hero' | 'detail',
 * }} props
 */
export const ImageCarousel = ({
    images,
    title,
    className,
    showBack = true,
    variant = 'hero',
}) => {
    const [active, setActive] = useState(0)
    const total = images.length || 1
    const isDetail = variant === 'detail'

    return (
        <div className={cn(isDetail ? 'w-full min-w-0' : 'relative w-full min-w-0 overflow-hidden', className)}>
            {/* Main image */}
            <div
                className={cn(
                    'relative w-full min-w-0 overflow-hidden',
                    isDetail
                        ? 'rounded-2xl lg:rounded-3xl'
                        : 'h-56 sm:h-64 md:h-80 lg:h-96',
                    isDetail && 'aspect-[4/3] md:aspect-[16/10] lg:aspect-[4/3]',
                )}
            >
                <img
                    src={images[active] ?? images[0]}
                    alt={title ?? ''}
                    className={cn(
                        'h-full w-full object-cover',
                        !isDetail && 'h-56 sm:h-64 md:h-80 lg:h-96',
                    )}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/30" />

                {!isDetail && (
                    <>
                        <div className="content-max absolute inset-x-0 top-0 flex items-center justify-between pt-3">
                            {showBack ? (
                                <BackButton className="text-white hover:bg-white/20 md:hidden" />
                            ) : (
                                <span />
                            )}
                            {title && (
                                <h1 className="text-lg font-bold text-white md:text-xl lg:text-2xl">
                                    {title}
                                </h1>
                            )}
                            <span className="w-9 md:hidden" />
                        </div>

                        <div className="content-max absolute inset-x-0 bottom-3 flex items-center justify-between">
                            <span />
                            <div className="flex gap-1.5">
                                {Array.from({ length: Math.min(total, 5) }).map((_, i) => (
                                    <button
                                        key={i}
                                        type="button"
                                        onClick={() => setActive(i)}
                                        className={cn(
                                            'focus-ring size-2 cursor-pointer rounded-full transition-colors md:size-2.5',
                                            i === active ? 'bg-white' : 'bg-white/40',
                                        )}
                                        aria-label={`صورة ${i + 1}`}
                                    />
                                ))}
                            </div>
                            <span className="rounded-full bg-black/50 px-2 py-0.5 text-xs text-white">
                                {active + 1}/{total}
                            </span>
                        </div>
                    </>
                )}

                {isDetail && (
                    <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3 md:hidden">
                        {showBack ? (
                            <BackButton className="text-white hover:bg-white/20" />
                        ) : (
                            <span />
                        )}
                        <span className="rounded-full bg-black/50 px-2 py-0.5 text-xs text-white">
                            {active + 1}/{total}
                        </span>
                    </div>
                )}
            </div>

            {/* Thumbnail strip — md+ for detail, lg+ always visible */}
            {isDetail && total > 1 && (
                <div
                    className="mt-3 hidden gap-2 md:grid md:grid-cols-5 lg:mt-4 lg:gap-3"
                    role="tablist"
                    aria-label="معرض الصور"
                >
                    {images.slice(0, 5).map((src, i) => (
                        <button
                            key={i}
                            type="button"
                            role="tab"
                            aria-selected={i === active}
                            aria-label={`صورة ${i + 1}`}
                            onClick={() => setActive(i)}
                            className={cn(
                                'focus-ring aspect-[4/3] cursor-pointer overflow-hidden rounded-xl border-2 transition-all',
                                i === active
                                    ? 'border-gold shadow-card'
                                    : 'border-transparent opacity-70 hover:border-gold/40 hover:opacity-100',
                            )}
                        >
                            <img src={src} alt="" className="h-full w-full object-cover" />
                        </button>
                    ))}
                </div>
            )}

            {/* Mobile dots for detail variant */}
            {isDetail && total > 1 && (
                <div className="mt-3 flex justify-center gap-1.5 md:hidden">
                    {Array.from({ length: Math.min(total, 5) }).map((_, i) => (
                        <button
                            key={i}
                            type="button"
                            onClick={() => setActive(i)}
                            className={cn(
                                'focus-ring size-2 cursor-pointer rounded-full transition-colors',
                                i === active ? 'bg-gold' : 'bg-gold/30',
                            )}
                            aria-label={`صورة ${i + 1}`}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}
