import { useEffect, useRef, useState } from 'react'
import { Share2 } from 'lucide-react'
import { cn } from '@/lib/cn'

/**
 * Share listing via Web Share API, or copy URL with brief Arabic feedback.
 * @param {{
 *   title: string,
 *   text?: string,
 *   url?: string,
 *   className?: string,
 * }} props
 */
export const ShareButton = ({ title, text, url, className }) => {
    const [copied, setCopied] = useState(false)
    const timeoutRef = useRef(null)

    useEffect(
        () => () => {
            if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
        },
        [],
    )

    const resolveUrl = () => url || (typeof window !== 'undefined' ? window.location.href : '')

    const handleShare = async () => {
        const shareUrl = resolveUrl()
        const payload = {
            title,
            text: text || title,
            url: shareUrl,
        }

        try {
            if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
                await navigator.share(payload)
                return
            }
        } catch (err) {
            // User cancelled share sheet — don't fall through to clipboard.
            if (err?.name === 'AbortError') return
        }

        try {
            if (navigator?.clipboard?.writeText) {
                await navigator.clipboard.writeText(shareUrl)
            } else {
                const input = document.createElement('input')
                input.value = shareUrl
                input.setAttribute('readonly', '')
                input.style.position = 'absolute'
                input.style.left = '-9999px'
                document.body.appendChild(input)
                input.select()
                document.execCommand('copy')
                document.body.removeChild(input)
            }
            setCopied(true)
            if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
            timeoutRef.current = window.setTimeout(() => setCopied(false), 2000)
        } catch {
            // Clipboard unavailable — stay silent rather than break the page.
        }
    }

    return (
        <div className="relative shrink-0">
            <button
                type="button"
                aria-label="مشاركة"
                onClick={handleShare}
                className={cn(
                    'focus-ring cursor-pointer rounded-lg p-1 text-gold transition-colors hover:bg-gold/10',
                    className,
                )}
            >
                <Share2 className="size-5 md:size-6" aria-hidden />
            </button>
            {copied && (
                <span
                    role="status"
                    className="absolute end-0 top-full z-10 mt-1 whitespace-nowrap rounded-md bg-dark px-2 py-1 text-xs font-medium text-white shadow-card"
                >
                    تم نسخ الرابط
                </span>
            )}
        </div>
    )
}
