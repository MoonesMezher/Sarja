import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
    CarDetailsFields,
    LocationCascadeFields,
} from '@/components/listings/ListingFormFields'
import {
    CURRENCY_OPTIONS,
    buildListingPayload,
    resolveRealEstateFloorMode,
} from '@/components/listings/listingFormHelpers'
import { ListingImageField } from '@/components/listings/ListingImageField'
import { PostFormHeader } from '@/components/listings/PostFormHeader'
import { Button, Input, Select, Textarea, LoadingState } from '@/components/ui'
import { Container } from '@/components/ui/Container'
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
    canEditListing,
    categoryDisplayLabel,
    categorySelectOptions,
    flattenCategories,
    LISTING_TYPE_TO_OFFER,
    normalizeCarDetails,
    normalizeLocation,
    normalizePrice,
    normalizeRealEstateDetails,
    OFFER_TO_LISTING_TYPE,
    OWNERSHIP_LABELS,
    resolveCarCategoryId,
    resolveRealEstateCategoryIds,
} from '@/utils/listingMappers'
import { getApiErrorMessage } from '@/utils'
import { cn } from '@/lib/cn'

const fieldClass = 'rounded-2xl'
const offerFormOptions = OFFER_TYPE_OPTIONS.filter((o) => o.value)

/**
 * Edit-post form supporting both legacy listings and Sarja API v4.0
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
        const priceInfo = normalizePrice(raw?.price ?? listing.price)
        const carInfo = normalizeCarDetails(raw?.carDetail)
        const reInfo = normalizeRealEstateDetails(raw?.realEstateDetail)
        const locInfo = normalizeLocation(
            isCar ? raw?.carDetail : raw?.realEstateDetail,
            raw?.user,
        )

        return {
            title: listing.title ?? '',
            description: listing.description ?? '',
            price: priceInfo.value != null ? String(priceInfo.value) : '',
            currency: priceInfo.currency,
            offerType: offer,
            categoryId: isCar
                ? listing.categoryId || ''
                : reInfo.subCategoryId || listing.subCategoryId || '',
            ownershipId: reInfo.ownershipId || listing.ownershipId || '',
            governorateId: locInfo.governorateId ? String(locInfo.governorateId) : '',
            districtId: locInfo.districtId ? String(locInfo.districtId) : '',
            villageId: locInfo.villageId ? String(locInfo.villageId) : '',
            landmark: locInfo.landmark ?? '',
            street: locInfo.street ?? '',
            // car
            brandId: carInfo.brandId ?? '',
            modelId: carInfo.modelId ?? '',
            company: carInfo.company || listing.manufacturer || '',
            model: carInfo.model || listing.model || '',
            bodyType: carInfo.bodyType || '',
            fuelType: carInfo.fuelType || '',
            year: carInfo.year != null ? String(carInfo.year) : '',
            odometer: carInfo.odometer != null ? String(carInfo.odometer) : '',
            transmission: carInfo.transmission || 'automatic',
            registrationType: carInfo.registrationType || 'old',
            mechanicalCondition: carInfo.mechanicalCondition || 'clean',
            usedPartsDetails: carInfo.usedPartsDetails || '',
            // real estate
            areaLand: reInfo.areaLand != null ? String(reInfo.areaLand) : '',
            areaResidential:
                reInfo.areaResidential != null ? String(reInfo.areaResidential) : '',
            floorNumber:
                reInfo.floorNumber != null
                    ? String(reInfo.floorNumber)
                    : reInfo.floors != null
                      ? String(reInfo.floors)
                      : '',
            totalFloors: reInfo.totalFloors != null ? String(reInfo.totalFloors) : '',
            rooms: reInfo.rooms != null ? String(reInfo.rooms) : '',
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

    const floorMode = useMemo(
        () => resolveRealEstateFloorMode(categories, form.categoryId),
        [categories, form.categoryId],
    )

    const markDirty = () => setDirty(true)
    const patchForm = (patch) => {
        markDirty()
        setForm((prev) => ({ ...prev, ...patch }))
    }
    const update = (key) => (e) => patchForm({ [key]: e.target.value })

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

        try {
            let categoryId
            let subCategoryId
            let ownershipId

            if (isCar) {
                categoryId = resolveCarCategoryId(categories, form.categoryId)
                if (!categoryId) {
                    setApiError('لا توجد فئات سيارات متاحة. حاول لاحقاً.')
                    return
                }
            } else {
                const resolved = resolveRealEstateCategoryIds(categories, form.categoryId)
                categoryId = resolved.categoryId || listing.categoryId
                subCategoryId = resolved.subCategoryId
                ownershipId = form.ownershipId || ownershipOptions[0]?.value
                if (!categoryId || !subCategoryId || !ownershipId) {
                    setApiError('البيانات المرجعية غير مكتملة. حاول لاحقاً.')
                    return
                }
            }

            const payload = buildListingPayload({
                kind,
                form,
                listingType,
                categoryId,
                subCategoryId,
                ownershipId,
                floorMode,
                legacyRaw: raw,
            })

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

    const currencyUnit = form.currency === 'lira' ? 'ل.س' : 'دولار'
    const priceSuffix = form.offerType === 'rent' ? `${currencyUnit} / شهرياً` : currencyUnit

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

    if (listing?.status && !canEditListing(listing.status)) {
        return (
            <div className="min-h-screen bg-surface pb-10 pt-4 md:pb-14 md:pt-8">
                <Container narrow className="max-w-lg md:max-w-xl">
                    <PostFormHeader title="تعديل المنشور" showLogo onBack={onCancel} />
                    <div className="rounded-2xl border border-gold-border/60 bg-white p-6 text-center">
                        <p className="mb-4 text-base font-bold text-dark">
                            لا يمكن تعديل هذا الإعلان في حالته الحالية (
                            {listing.statusLabel || listing.status}).
                        </p>
                        <Link
                            to={ROUTES.dashboard}
                            className="inline-flex items-center justify-center rounded-xl bg-gold px-5 py-2.5 text-sm font-bold text-dark"
                        >
                            العودة إلى إعلاناتي
                        </Link>
                    </div>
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
                            <CarDetailsFields form={form} onPatch={patchForm} />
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

                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                {(floorMode === 'land' || floorMode === 'villa') && (
                                    <Input
                                        id="areaLand"
                                        label="مساحة الأرض (م²)"
                                        type="number"
                                        min="0"
                                        value={form.areaLand}
                                        onChange={update('areaLand')}
                                        className={fieldClass}
                                    />
                                )}
                                {floorMode !== 'land' && (
                                    <Input
                                        id="areaResidential"
                                        label="المساحة السكنية (م²)"
                                        type="number"
                                        min="0"
                                        value={form.areaResidential}
                                        onChange={update('areaResidential')}
                                        className={fieldClass}
                                    />
                                )}
                                {floorMode === 'unit' && (
                                    <Input
                                        id="floorNumber"
                                        label="رقم الطابق"
                                        type="number"
                                        value={form.floorNumber}
                                        onChange={update('floorNumber')}
                                        className={fieldClass}
                                    />
                                )}
                                {floorMode === 'villa' && (
                                    <Input
                                        id="totalFloors"
                                        label="عدد الطوابق"
                                        type="number"
                                        min="1"
                                        value={form.totalFloors}
                                        onChange={update('totalFloors')}
                                        className={fieldClass}
                                    />
                                )}
                                {floorMode !== 'land' && (
                                    <Input
                                        id="rooms"
                                        label="عدد الغرف"
                                        type="number"
                                        min="0"
                                        value={form.rooms}
                                        onChange={update('rooms')}
                                        className={fieldClass}
                                    />
                                )}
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

                            <Input
                                id="street"
                                label="الشارع (اختياري)"
                                value={form.street}
                                onChange={update('street')}
                                className={fieldClass}
                            />
                        </>
                    )}

                    <LocationCascadeFields
                        governorateId={form.governorateId}
                        districtId={form.districtId}
                        villageId={form.villageId}
                        landmark={form.landmark}
                        onChange={patchForm}
                    />

                    <Input
                        id="title"
                        label="عنوان الإعلان"
                        value={form.title}
                        onChange={update('title')}
                        className={fieldClass}
                        required
                    />

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <div className="sm:col-span-2">
                            <label
                                htmlFor="price"
                                className="mb-2 block text-start text-base font-bold text-dark"
                            >
                                السعر المطلوب
                            </label>
                            <div className="relative">
                                <span className="pointer-events-none absolute inset-y-0 end-3 flex max-w-[45%] items-center text-sm font-bold text-gold">
                                    {priceSuffix}
                                </span>
                                <input
                                    id="price"
                                    type="number"
                                    min="0"
                                    step="any"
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

                        <Select
                            id="currency"
                            label="العملة"
                            value={form.currency}
                            onChange={update('currency')}
                            options={CURRENCY_OPTIONS}
                            className={fieldClass}
                        />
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
