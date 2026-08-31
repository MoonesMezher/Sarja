import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ListingImageField } from '@/components/listings/ListingImageField'
import { PostFormHeader } from '@/components/listings/PostFormHeader'
import { Button, Input, Select, Textarea, LoadingState } from '@/components/ui'
import { Container } from '@/components/ui/Container'
import { SYRIAN_CITY_OPTIONS } from '@/constants/cities'
import { OFFER_TYPE_OPTIONS } from '@/constants/filters'
import { MAX_LISTING_IMAGES } from '@/constants/listings'
import { ROUTES, listingDetailPath } from '@/constants/routes'
import {
    useCategories,
    useDeleteImageMutation,
    useOwnershipStatuses,
    useUpdateListingMutation,
    useUploadImagesMutation,
} from '@/hooks/api'
import { useUnsavedChanges } from '@/hooks/useUnsavedChanges'
import {
    categoryDisplayLabel,
    categorySelectOptions,
    flattenCategories,
    LISTING_TYPE_TO_OFFER,
    OFFER_TO_LISTING_TYPE,
    OWNERSHIP_LABELS,
    resolveCarCategoryId,
    resolveRealEstateCategoryIds,
} from '@/utils/listingMappers'
import { getApiErrorMessage } from '@/utils'
import { cn } from '@/lib/cn'

const fieldClass = 'rounded-2xl'
const offerFormOptions = OFFER_TYPE_OPTIONS.filter((o) => o.value)

const parsePrice = (value) => Number(String(value).replace(/[^\d.]/g, '')) || 0

/**
 * Edit-post form matching edit-post PDF
 * @param {{
 *   kind: 'car' | 'real-estate',
 *   listing: Record<string, unknown>,
 * }} props
 */
export const EditPostForm = ({ kind, listing }) => {
    const navigate = useNavigate()
    const { data: categories = [], isLoading: categoriesLoading } = useCategories()
    const { data: ownershipStatuses = [], isLoading: ownershipLoading } = useOwnershipStatuses()
    const updateMutation = useUpdateListingMutation()
    const uploadMutation = useUploadImagesMutation()
    const deleteImageMutation = useDeleteImageMutation()

    const raw = listing?.raw ?? listing
    const isCar = kind === 'car'

    const initialImages = useMemo(() => {
        const items = listing?.imageItems ?? raw?.images ?? []
        return (Array.isArray(items) ? items : [])
            .map((img) => ({
                id: img.id,
                url: img.imageUrl || img.url,
                isExisting: true,
            }))
            .filter((img) => img.url)
    }, [listing, raw])

    const [dirty, setDirty] = useState(false)
    const [apiError, setApiError] = useState('')
    const [images, setImages] = useState(initialImages)
    const [removedExistingIds, setRemovedExistingIds] = useState([])

    const [form, setForm] = useState(() => {
        const offer = LISTING_TYPE_TO_OFFER[listing.listingType] ?? 'sale'
        const city =
            listing.region ||
            (typeof listing.location === 'string' ? listing.location.split(' . ')[0] : '') ||
            ''
        return {
            title: listing.title ?? '',
            description: listing.description ?? '',
            price: listing.price != null ? String(listing.price) : '',
            offerType: offer,
            city,
            location: listing.location ?? '',
            categoryId: isCar
                ? listing.categoryId || ''
                : listing.subCategoryId || '',
            ownershipId: listing.ownershipId || '',
            area: listing.areaSqm ? String(listing.areaSqm) : '',
            rooms:
                raw?.realEstateDetail?.rooms != null
                    ? String(raw.realEstateDetail.rooms)
                    : '',
            manufacturer: listing.manufacturer ?? '',
            model: listing.model ?? '',
            year: listing.year != null ? String(listing.year) : '',
            odometer: listing.odometer != null ? String(listing.odometer) : '',
            region: listing.region ?? '',
            village: listing.village ?? '',
            street: listing.street ?? '',
        }
    })

    useUnsavedChanges(
        dirty &&
            !updateMutation.isPending &&
            !uploadMutation.isPending &&
            !deleteImageMutation.isPending,
    )

    useEffect(() => {
        setImages(initialImages)
    }, [initialImages])

    const reCategoryOptions = useMemo(() => {
        const opts = categorySelectOptions(categories, 'real_estate')
        const selectedId = form.categoryId
        if (selectedId && !opts.some((o) => o.value === selectedId)) {
            const node = flattenCategories(categories).find((c) => c.id === selectedId)
            if (node && node.level !== 'main') {
                return [
                    { value: node.id, label: categoryDisplayLabel(node.name) },
                    ...opts,
                ]
            }
        }
        return opts
    }, [categories, form.categoryId])
    const carCategoryOptions = useMemo(
        () => categorySelectOptions(categories, 'car'),
        [categories],
    )
    const ownershipOptions = ownershipStatuses.map((s) => ({
        value: s.id,
        label: OWNERSHIP_LABELS[s.name] ?? s.name,
    }))

    const markDirty = () => setDirty(true)
    const update = (key) => (e) => {
        markDirty()
        setForm((prev) => ({ ...prev, [key]: e.target.value }))
    }

    const onAddFiles = (fileList) => {
        const incoming = Array.from(fileList).slice(0, MAX_LISTING_IMAGES - images.length)
        if (!incoming.length) return
        markDirty()
        const next = incoming.map((file) => ({
            url: URL.createObjectURL(file),
            file,
            isExisting: false,
        }))
        setImages((prev) => [...prev, ...next].slice(0, MAX_LISTING_IMAGES))
    }

    const onRemoveImage = (index) => {
        markDirty()
        setImages((prev) => {
            const target = prev[index]
            if (target?.isExisting && target.id) {
                setRemovedExistingIds((ids) => [...ids, target.id])
            }
            if (target?.url?.startsWith('blob:')) URL.revokeObjectURL(target.url)
            return prev.filter((_, i) => i !== index)
        })
    }

    const onCancel = () => {
        navigate(listingDetailPath(kind, listing.id))
    }

    const onSubmit = async (e) => {
        e.preventDefault()
        setApiError('')

        const listingType = OFFER_TO_LISTING_TYPE[form.offerType] || 'buy'
        const price = parsePrice(form.price)

        try {
            /** @type {Record<string, unknown>} */
            let payload

            if (isCar) {
                const categoryId = resolveCarCategoryId(categories, form.categoryId)
                if (!categoryId) {
                    setApiError('لا توجد فئات سيارات متاحة. حاول لاحقاً.')
                    return
                }
                payload = {
                    title: form.title,
                    description: form.description || form.title,
                    price,
                    listingType,
                    categoryId,
                    carDetail: {
                        company: form.manufacturer || form.title,
                        model: form.model || '—',
                        year: Number(form.year) || new Date().getFullYear(),
                        odometer: Number(form.odometer) || 0,
                        registrationType: raw?.carDetail?.registrationType || 'old',
                        transmission: raw?.carDetail?.transmission || 'automatic',
                        mechanicalCondition: raw?.carDetail?.mechanicalCondition || 'clean',
                        ...(raw?.carDetail?.carClass
                            ? { carClass: raw.carDetail.carClass }
                            : {}),
                    },
                }
            } else {
                const resolved = resolveRealEstateCategoryIds(categories, form.categoryId)
                const categoryId = resolved.categoryId || listing.categoryId
                const subCategoryId = resolved.subCategoryId
                const ownershipId = form.ownershipId || ownershipOptions[0]?.value
                if (!categoryId || !subCategoryId || !ownershipId) {
                    setApiError('البيانات المرجعية غير مكتملة. حاول لاحقاً.')
                    return
                }
                const locationParts = (form.location || form.city || '')
                    .split(/\s*[.·]\s*/)
                    .map((p) => p.trim())
                    .filter(Boolean)
                payload = {
                    title: form.title,
                    description: form.description || form.title,
                    price,
                    listingType,
                    categoryId,
                    realEstateDetail: {
                        subCategoryId,
                        ownershipId,
                        areaResidential: Number(form.area) || undefined,
                        rooms: Number(form.rooms) || undefined,
                        floors: raw?.realEstateDetail?.floors,
                        region: form.region || locationParts[0] || form.city || '—',
                        village: form.village || locationParts[1] || '—',
                        street: form.street || locationParts[2] || '—',
                    },
                }
            }

            await updateMutation.mutateAsync({ id: listing.id, payload })

            for (const imageId of removedExistingIds) {
                await deleteImageMutation.mutateAsync({
                    listingId: listing.id,
                    imageId,
                })
            }

            const newFiles = images.map((img) => img.file).filter(Boolean)
            if (newFiles.length > 0) {
                await uploadMutation.mutateAsync({
                    listingId: listing.id,
                    files: newFiles,
                })
            }

            setDirty(false)
            navigate(ROUTES.dashboard)
        } catch (err) {
            setApiError(getApiErrorMessage(err) || 'فشل حفظ التعديلات')
        }
    }

    const loading = categoriesLoading || (!isCar && ownershipLoading)
    const submitting =
        updateMutation.isPending ||
        uploadMutation.isPending ||
        deleteImageMutation.isPending

    const priceSuffix =
        form.offerType === 'rent' ? 'دولار / شهرياً' : 'دولار'

    if (loading) {
        return (
            <div className="min-h-screen bg-surface pb-10 pt-4">
                <Container narrow className="max-w-lg md:max-w-xl">
                    <PostFormHeader title="تعديل المنشور" showLogo />
                    <LoadingState label="جاري تحميل البيانات..." />
                </Container>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-surface pb-10 pt-4 md:pb-14 md:pt-8">
            <Container narrow className="max-w-lg md:max-w-xl lg:max-w-2xl">
                <PostFormHeader title="تعديل المنشور" showLogo onBack={onCancel} />

                <form className="space-y-5 md:space-y-6" onSubmit={onSubmit}>
                    <ListingImageField
                        mode="edit"
                        images={images}
                        onAddFiles={onAddFiles}
                        onRemove={onRemoveImage}
                        uploading={uploadMutation.isPending}
                    />

                    {isCar ? (
                        <>
                            {carCategoryOptions.length > 0 && (
                                <Select
                                    id="categoryId"
                                    label="نوع السيارة"
                                    placeholder="اختر النوع"
                                    value={form.categoryId}
                                    onChange={update('categoryId')}
                                    options={carCategoryOptions}
                                    className={fieldClass}
                                />
                            )}
                            <Select
                                id="offerType"
                                label="نوع العرض"
                                value={form.offerType}
                                onChange={update('offerType')}
                                options={offerFormOptions}
                                className={fieldClass}
                            />
                            <Select
                                id="city"
                                label="الموقع"
                                placeholder="اختر المدينة"
                                value={form.city}
                                onChange={update('city')}
                                options={SYRIAN_CITY_OPTIONS}
                                className={fieldClass}
                            />
                            <div className="grid grid-cols-2 gap-3">
                                <Input
                                    id="year"
                                    label="السنة"
                                    type="number"
                                    value={form.year}
                                    onChange={update('year')}
                                    className={fieldClass}
                                />
                                <Input
                                    id="odometer"
                                    label="العداد (كم)"
                                    type="number"
                                    value={form.odometer}
                                    onChange={update('odometer')}
                                    className={fieldClass}
                                />
                            </div>
                            <Input
                                id="manufacturer"
                                label="الشركة"
                                value={form.manufacturer}
                                onChange={update('manufacturer')}
                                className={fieldClass}
                            />
                            <Input
                                id="model"
                                label="الموديل"
                                value={form.model}
                                onChange={update('model')}
                                className={fieldClass}
                            />
                        </>
                    ) : (
                        <>
                            {reCategoryOptions.length > 0 && (
                                <Select
                                    id="categoryId"
                                    label="نوع العقار"
                                    placeholder="اختر نوع العقار"
                                    value={form.categoryId}
                                    onChange={update('categoryId')}
                                    options={reCategoryOptions}
                                    className={fieldClass}
                                />
                            )}
                            <Select
                                id="offerType"
                                label="نوع العرض"
                                value={form.offerType}
                                onChange={update('offerType')}
                                options={offerFormOptions}
                                className={fieldClass}
                            />
                            <Input
                                id="location"
                                label="الموقع"
                                placeholder="ريف دمشق . قدسيا . الضاحية"
                                value={form.location}
                                onChange={update('location')}
                                className={fieldClass}
                            />
                            <div className="grid grid-cols-2 gap-3">
                                <Input
                                    id="area"
                                    label="المساحة"
                                    placeholder="180 م²"
                                    value={form.area}
                                    onChange={update('area')}
                                    className={fieldClass}
                                />
                                <Input
                                    id="rooms"
                                    label="عدد الغرف"
                                    type="number"
                                    value={form.rooms}
                                    onChange={update('rooms')}
                                    className={fieldClass}
                                />
                            </div>
                            {ownershipOptions.length > 0 && (
                                <Select
                                    id="ownershipId"
                                    label="حالة التملك"
                                    value={form.ownershipId}
                                    onChange={update('ownershipId')}
                                    options={ownershipOptions}
                                    className={fieldClass}
                                />
                            )}
                        </>
                    )}

                    <Input
                        id="title"
                        label="عنوان الإعلان"
                        value={form.title}
                        onChange={update('title')}
                        className={fieldClass}
                        required
                    />

                    <div className="w-full">
                        <label
                            htmlFor="price"
                            className="mb-2 block text-start text-base font-bold text-dark"
                        >
                            السعر المطلّوب
                        </label>
                        <div className="relative">
                            <span className="pointer-events-none absolute inset-y-0 end-3 flex max-w-[45%] items-center text-sm font-bold text-gold">
                                {priceSuffix}
                            </span>
                            <input
                                id="price"
                                type="text"
                                inputMode="decimal"
                                dir="ltr"
                                value={form.price}
                                onChange={update('price')}
                                required
                                className={cn(
                                    'w-full rounded-2xl border border-gold-border bg-white py-3.5 pe-28 ps-4 text-start text-base text-dark outline-none transition-colors focus:border-gold',
                                )}
                            />
                        </div>
                    </div>

                    <Textarea
                        id="description"
                        label="الوصف"
                        value={form.description}
                        onChange={update('description')}
                        rows={5}
                        required
                    />

                    {apiError && (
                        <p className="text-start text-sm text-danger" role="alert">
                            {apiError}
                        </p>
                    )}

                    <div className="space-y-3 pt-2">
                        <Button
                            type="submit"
                            size="lg"
                            className="min-h-12 w-full text-base font-bold"
                            loading={submitting}
                            disabled={submitting}
                        >
                            {submitting ? 'جاري الحفظ...' : 'حفظ التعديلات'}
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            size="lg"
                            className="min-h-12 w-full border-2 border-gold text-base font-bold text-gold"
                            onClick={onCancel}
                            disabled={submitting}
                        >
                            إلغاء
                        </Button>
                    </div>
                </form>
            </Container>
        </div>
    )
}
