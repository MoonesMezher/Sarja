import { useEffect, useRef, useState } from 'react'

const OBSERVER_OPTIONS = {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px',
}

/**
 * Observes an element and flips `isVisible` once it enters the viewport.
 * Animation runs once — does not re-hide on scroll up.
 *
 * @returns {{ ref: import('react').RefObject<HTMLElement | null>, isVisible: boolean }}
 */
export function useInView() {
    const ref = useRef(null)
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        const el = ref.current
        if (!el || isVisible) return undefined

        if (typeof IntersectionObserver === 'undefined') {
            setIsVisible(true)
            return undefined
        }

        const observer = new IntersectionObserver(([entry]) => {
            if (entry?.isIntersecting) {
                setIsVisible(true)
                observer.disconnect()
            }
        }, OBSERVER_OPTIONS)

        observer.observe(el)
        return () => observer.disconnect()
    }, [isVisible])

    return { ref, isVisible }
}
