import { useEffect, useRef, useState } from 'react'
import { Camera, X } from 'lucide-react'
import { Button } from './Button'

/**
 * Reusable camera-based QR scanner modal with automatic stream cleanup.
 * Falls back gracefully when camera permissions are denied or BarcodeDetector is unsupported.
 * @param {{ open: boolean, onClose: () => void, onScan: (qrCodeData: string) => void, title?: string }} props
 */
export const QrScannerModal = ({
    open,
    onClose,
    onScan,
    title = 'مسح رمز QR بالكاميرا',
}) => {
    const videoRef = useRef(null)
    const streamRef = useRef(null)
    const scannedRef = useRef(false)
    const [error, setError] = useState('')

    useEffect(() => {
        if (!open) return undefined
        scannedRef.current = false
        let cancelled = false
        let rafId = 0

        const stopStream = () => {
            if (rafId) cancelAnimationFrame(rafId)
            if (streamRef.current) {
                streamRef.current.getTracks().forEach((track) => track.stop())
                streamRef.current = null
            }
        }

        const startScanner = async () => {
            setError('')
            if (!navigator.mediaDevices?.getUserMedia) {
                setError('الكاميرا غير مدعومة في هذا المتصفح. يرجى استخدام الإدخال اليدوي.')
                return
            }
            if (typeof window.BarcodeDetector !== 'function') {
                setError('مسح QR التلقائي غير مدعوم في هذا المتصفح. يرجى استخدام الإدخال اليدوي.')
                return
            }

            try {
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: { facingMode: 'environment' },
                })
                if (cancelled) {
                    stream.getTracks().forEach((track) => track.stop())
                    return
                }
                streamRef.current = stream
                if (videoRef.current) {
                    videoRef.current.srcObject = stream
                    await videoRef.current.play()
                }

                const detector = new window.BarcodeDetector({ formats: ['qr_code'] })
                const tick = async () => {
                    if (cancelled || scannedRef.current) return
                    const video = videoRef.current
                    if (video && video.readyState >= 2) {
                        try {
                            const codes = await detector.detect(video)
                            const raw = codes?.[0]?.rawValue
                            if (raw && !scannedRef.current) {
                                scannedRef.current = true
                                stopStream()
                                onScan(raw)
                                onClose()
                                return
                            }
                        } catch {
                            // Ignore transient frame detection errors
                        }
                    }
                    rafId = requestAnimationFrame(tick)
                }
                rafId = requestAnimationFrame(tick)
            } catch {
                if (!cancelled) {
                    setError('تعذر الوصول إلى الكاميرا أو تم رفض الإذن. يرجى استخدام الإدخال اليدوي.')
                }
            }
        }

        startScanner()
        return () => {
            cancelled = true
            stopStream()
        }
    }, [open, onScan, onClose])

    if (!open) return null

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="qr-scanner-title"
        >
            <div className="w-full max-w-md rounded-2xl border border-gold/25 bg-white p-5 shadow-card">
                <div className="mb-4 flex items-center justify-between">
                    <h2 id="qr-scanner-title" className="flex items-center gap-2 text-lg font-bold text-dark">
                        <Camera className="size-5 text-gold-dark" aria-hidden />
                        {title}
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        className="focus-ring cursor-pointer rounded-lg p-1 text-muted hover:bg-dark/5 hover:text-dark"
                        aria-label="إغلاق"
                    >
                        <X className="size-5" aria-hidden />
                    </button>
                </div>

                {error ? (
                    <div className="rounded-xl border border-danger/20 bg-danger/5 p-4 text-center text-sm text-danger">
                        {error}
                    </div>
                ) : (
                    <div className="overflow-hidden rounded-xl bg-black">
                        <video
                            ref={videoRef}
                            className="aspect-square w-full object-cover"
                            playsInline
                            muted
                        />
                    </div>
                )}

                <div className="mt-4 flex justify-end">
                    <Button type="button" variant="ghost" onClick={onClose}>
                        إغلاق
                    </Button>
                </div>
            </div>
        </div>
    )
}
