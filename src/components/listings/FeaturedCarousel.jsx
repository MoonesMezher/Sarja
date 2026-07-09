import { useState, useRef, useCallback, useEffect, useLayoutEffect, Children } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/cn'

const SWIPE_THRESHOLD = 48

function useSlidesPerView() {
    const [slidesPerView, setSlidesPerView] = useState(1)

    useEffect(() => {
        const queries = [
            window.matchMedia('(min-width: 1024px)'),
            window.matchMedia('(min-width: 768px)'),
        ]

        const update = () => {
            if (queries[0].matches) setSlidesPerView(3)
            else if (queries[1].matches) setSlidesPerView(2)
            else setSlidesPerView(1)
        }

        update()
        for (const query of queries) {
            query.addEventListener('change', update)
        }
        return () => {
            for (const query of queries) {
                query.removeEventListener('change', update)
            }
        }
    }, [])

    return slidesPerView
}

/**
 * Featured listings carousel with RTL-aware navigation, dots, and touch swipe.
 * @param {{ children: import('react').ReactNode, className?: string, autoplay?: boolean, autoplayMs?: number }} props
 */
export const FeaturedCarousel = ({
    children,
    className,
    autoplay = false,
    autoplayMs = 5000,
}) => {
    const slides = Children.toArray(children)
    const slidesPerView = useSlidesPerView()
    const [index, setIndex] = useState(0)
    const [slideStep, setSlideStep] = useState(0)
    const [rtl, setRtl] = useState(true)
    const trackRef = useRef(null)
    const viewportRef = useRef(null)
    const touchStartX = useRef(null)
    const pausedRef = useRef(false)

    const maxIndex = Math.max(0, slides.length - slidesPerView)
    const pageCount = maxIndex + 1

    const goTo = useCallback(
        (nextIndex) => {
            setIndex(Math.max(0, Math.min(nextIndex, maxIndex)))
        },
        [maxIndex],
    )

    const prev = useCallback(() => goTo(index - 1), [goTo, index])
    const next = useCallback(() => goTo(index + 1), [goTo, index])

    useEffect(() => {
        setRtl(document.documentElement.dir === 'rtl')
    }, [])

    useEffect(() => {
        setIndex((current) => Math.min(current, maxIndex))
    }, [maxIndex])

    useLayoutEffect(() => {
        const track = trackRef.current
        const firstSlide = track?.firstElementChild
        if (!track || !firstSlide) {
            setSlideStep(0)
            return
        }

        const measure = () => {
            const gap = Number.parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0
            setSlideStep(firstSlide.getBoundingClientRect().width + gap)
        }

        measure()

        const observer = new ResizeObserver(measure)
        observer.observe(track)
        if (firstSlide instanceof Element) {
            observer.observe(firstSlide)
        }

        return () => observer.disconnect()
    }, [slides.length, slidesPerView])

    useEffect(() => {
        if (!autoplay || pageCount <= 1) return undefined

        const timer = window.setInterval(() => {
            if (pausedRef.current) return
            setIndex((current) => (current >= maxIndex ? 0 : current + 1))
        }, autoplayMs)

        return () => window.clearInterval(timer)
    }, [autoplay, autoplayMs, maxIndex, pageCount])

    const handleTouchStart = (event) => {
        touchStartX.current = event.touches[0]?.clientX ?? null
    }

    const handleTouchEnd = (event) => {
        const startX = touchStartX.current
        touchStartX.current = null
        if (startX == null) return

        const endX = event.changedTouches[0]?.clientX
        if (endX == null) return

        const delta = endX - startX
        if (Math.abs(delta) < SWIPE_THRESHOLD) return

        if (rtl) {
            if (delta > 0) next()
            else prev()
        } else if (delta > 0) {
            prev()
        } else {
            next()
        }
    }

    const offset = slideStep > 0 ? index * slideStep : 0
    const translateX = rtl ? offset : -offset

    const navButtonClass =
        'focus-ring flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-gold/50 bg-white text-gold shadow-card transition-colors hover:border-gold hover:bg-gold/10 disabled:cursor-not-allowed disabled:opacity-40 md:size-10'

    return (
        <div
            className={cn('relative', className)}
            onMouseEnter={() => {
                pausedRef.current = true
            }}
            onMouseLeave={() => {
                pausedRef.current = false
            }}
        >
            <div
                ref={viewportRef}
                className="overflow-hidden"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
            >
                <div
                    ref={trackRef}
                    className="flex gap-3 transition-transform duration-300 ease-out md:gap-4"
                    style={{
                        transform: slideStep > 0 ? `translate3d(${translateX}px, 0, 0)` : undefined,
                    }}
                >
                    {slides.map((slide, slideIndex) => (
                        <div
                            key={slideIndex}
                            className="min-w-0 shrink-0 grow-0 basis-full md:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-2rem)/3)]"
                        >
                            {slide}
                        </div>
                    ))}
                </div>
            </div>

            {pageCount > 1 && (
                <>
                    <button
                        type="button"
                        onClick={prev}
                        disabled={index === 0}
                        className={cn(
                            navButtonClass,
                            'absolute top-1/2 z-10 hidden -translate-y-1/2 md:flex',
                            'end-0 translate-x-1/2 lg:translate-x-0 lg:-end-5',
                        )}
                        aria-label="الشريحة السابقة"
                    >
                        <ChevronRight className="size-5" aria-hidden />
                    </button>
                    <button
                        type="button"
                        onClick={next}
                        disabled={index >= maxIndex}
                        className={cn(
                            navButtonClass,
                            'absolute top-1/2 z-10 hidden -translate-y-1/2 md:flex',
                            'start-0 -translate-x-1/2 lg:translate-x-0 lg:-start-5',
                        )}
                        aria-label="الشريحة التالية"
                    >
                        <ChevronLeft className="size-5" aria-hidden />
                    </button>

                    <div className="mt-4 flex items-center justify-center gap-3 md:mt-5">
                        <button
                            type="button"
                            onClick={prev}
                            disabled={index === 0}
                            className={cn(navButtonClass, 'md:hidden')}
                            aria-label="الشريحة السابقة"
                        >
                            <ChevronRight className="size-4" aria-hidden />
                        </button>

                        <div className="flex items-center gap-1.5" role="tablist" aria-label="شرائح العرض">
                            {Array.from({ length: pageCount }).map((_, dotIndex) => (
                                <button
                                    key={dotIndex}
                                    type="button"
                                    role="tab"
                                    aria-selected={dotIndex === index}
                                    aria-label={`الشريحة ${dotIndex + 1}`}
                                    onClick={() => goTo(dotIndex)}
                                    className={cn(
                                        'focus-ring size-2 cursor-pointer rounded-full transition-colors md:size-2.5',
                                        dotIndex === index ? 'bg-gold' : 'bg-gold/30 hover:bg-gold/50',
                                    )}
                                />
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={next}
                            disabled={index >= maxIndex}
                            className={cn(navButtonClass, 'md:hidden')}
                            aria-label="الشريحة التالية"
                        >
                            <ChevronLeft className="size-4" aria-hidden />
                        </button>
                    </div>
                </>
            )}
        </div>
    )
}
