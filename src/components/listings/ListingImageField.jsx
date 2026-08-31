import { useRef } from 'react'
import { Camera, X } from 'lucide-react'
import { MAX_LISTING_IMAGES } from '@/constants/listings'
import { cn } from '@/lib/cn'
import { Spinner } from '@/components/ui/Spinner'

/**
 * @typedef {{ id?: string, url: string, file?: File, isExisting?: boolean }} ListingImageItem
 */

/**
 * Create: dashed upload zone. Edit: hero preview + change-photos pill.
 * @param {{
 *   mode?: 'create' | 'edit',
 *   images: ListingImageItem[],
 *   onAddFiles: (files: FileList | File[]) => void,
 *   onRemove: (index: number) => void,
 *   max?: number,
 *   uploading?: boolean,
 *   className?: string,
 * }} props
 */
export const ListingImageField = ({
    mode = 'create',
    images = [],
    onAddFiles,
    onRemove,
    max = MAX_LISTING_IMAGES,
    uploading = false,
    className,
}) => {
    const inputRef = useRef(null)
    const remaining = Math.max(0, max - images.length)
    const canAdd = remaining > 0 && !uploading

    const openPicker = () => {
        if (!canAdd) return
        inputRef.current?.click()
    }

    const onInputChange = (e) => {
        const files = e.target.files
        if (files?.length) onAddFiles(files)
        e.target.value = ''
    }

    const fileInput = (
        <input
            ref={inputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={onInputChange}
        />
    )

    if (mode === 'edit') {
        const cover = images[0]?.url
        return (
            <div className={cn('w-full', className)}>
                {fileInput}
                <div className="relative overflow-hidden rounded-2xl bg-dark-700">
                    {cover ? (
                        <img
                            src={cover}
                            alt="صورة الإعلان"
                            className="aspect-[4/3] w-full object-cover"
                        />
                    ) : (
                        <div className="flex aspect-[4/3] w-full items-center justify-center bg-dark-800 text-sm text-surface/70">
                            لا توجد صور
                        </div>
                    )}
                    <button
                        type="button"
                        onClick={openPicker}
                        disabled={!canAdd}
                        className="focus-ring absolute bottom-4 left-1/2 flex -translate-x-1/2 cursor-pointer items-center gap-2 rounded-full bg-dark/75 px-5 py-2.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-dark/90 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {uploading ? (
                            <Spinner size="sm" className="border-white/30 border-t-white" />
                        ) : (
                            <Camera className="size-4" aria-hidden />
                        )}
                        تغيير الصور
                    </button>
                </div>
                {images.length > 0 && (
                    <ul className="mt-3 flex gap-2 overflow-x-auto pb-1">
                        {images.map((img, index) => (
                            <li key={img.id ?? `${img.url}-${index}`} className="relative shrink-0">
                                <img
                                    src={img.url}
                                    alt=""
                                    className="size-16 rounded-xl object-cover"
                                />
                                <button
                                    type="button"
                                    onClick={() => onRemove(index)}
                                    className="focus-ring absolute -top-1.5 -end-1.5 flex size-6 cursor-pointer items-center justify-center rounded-full bg-danger text-white shadow"
                                    aria-label="حذف الصورة"
                                >
                                    <X className="size-3.5" aria-hidden />
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
                <p className="mt-2 text-start text-xs text-muted">
                    يمكنك رفع حتى {max} صور كحد أقصى
                </p>
            </div>
        )
    }

    return (
        <div className={cn('w-full', className)}>
            <p className="mb-3 text-start text-base font-bold text-dark">إضافة صور الإعلان</p>
            {fileInput}
            <button
                type="button"
                onClick={openPicker}
                disabled={!canAdd}
                className={cn(
                    'focus-ring flex w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-gold bg-white px-4 py-10 transition hover:bg-gold/5 disabled:cursor-not-allowed disabled:opacity-60',
                )}
            >
                <span className="flex size-14 items-center justify-center rounded-full bg-gold/15">
                    {uploading ? (
                        <Spinner size="sm" className="border-gold/25 border-t-gold" />
                    ) : (
                        <Camera className="size-7 text-gold" aria-hidden />
                    )}
                </span>
                <span className="text-base font-bold text-dark">اضغط هنا لرفع الصور</span>
                <span className="text-sm text-muted">
                    يمكنك رفع حتى {max} صور كحد أقصى
                </span>
            </button>
            {images.length > 0 && (
                <ul className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-5">
                    {images.map((img, index) => (
                        <li key={img.id ?? `${img.url}-${index}`} className="relative">
                            <img
                                src={img.url}
                                alt=""
                                className="aspect-square w-full rounded-xl object-cover"
                            />
                            <button
                                type="button"
                                onClick={() => onRemove(index)}
                                className="focus-ring absolute -top-1.5 -end-1.5 flex size-6 cursor-pointer items-center justify-center rounded-full bg-danger text-white shadow"
                                aria-label="حذف الصورة"
                            >
                                <X className="size-3.5" aria-hidden />
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}
