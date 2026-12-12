import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CategoryKindPicker } from '@/components/listings/CategoryKindPicker'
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
import { ROUTES } from '@/constants/routes'
import { useAuth } from '@/context/AuthContext'
import {
    useCategories,
    useCreateListingMutation,
    useOwnershipStatuses,
} from '@/hooks/api'
import { useUnsavedChanges } from '@/hooks/useUnsavedChanges'
import {
    categorySelectOptions,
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
 * Create-post form supporting Sarja API v4.0
 * @param {{ kind: 'car' | 'real-estate' }} props
 */
export const CreatePostForm = ({ kind: initialKind }) => {
    const navigate = useNavigate()
    const { user } = useAuth()
    const { data: categories = [], isLoading: categoriesLoading } = useCategories()
    const { data: ownershipStatuses = [], isLoading: ownershipLoading } = useOwnershipStatuses()
    const createMutation = useCreateListingMutation()

    const [kind, setKind] = useState(initialKind)
    const [dirty, setDirty] = useState(false)
    const [apiError, setApiError] = useState('')
    const [images, setImages] = useState([])
    const [form, setForm] = useState({
        title: '',
        description: '',
        price: '',
        currency: 'Dollar',
        phone: user?.phone ?? '',
        categoryId: '',
        ownershipId: '',
        offerType: 'sale',
        governorateId: '',
        districtId: '',
        villageId: '',
        landmark: '',
        street: '',
        // car
        brandId: '',
        modelId: '',
        company: '',
        model: '',
        bodyType: '',
        fuelType: 'gasoline',
        year: String(new Date().getFullYear()),
        odometer: '',
        transmission: 'automatic',
        registrationType: 'old',
        mechanicalCondition: 'clean',
        usedPartsDetails: '',
        // real estate
        areaLand: '',
        areaResidential: '',
        floorNumber: '',
        totalFloors: '',
        rooms: '',
    })

    useUnsavedChanges(dirty && !createMutation.isPending)

    useEffect(() => {
        setKind(initialKind)
    }, [initialKind])

    useEffect(() => {
        if (user?.phone && !form.phone) {
            setForm((prev) => ({ ...prev, phone: user.phone }))
        }
    }, [user?.phone, form.phone])

    const reCategoryOptions = useMemo(
        () => categorySelectOptions(categories, 'real_estate'),
        [categories],
    )
    const carCategoryOptions = useMemo(
        () => categorySelectOptions(categories, 'car'),
        [categories],
    )
    const ownershipOptions = ownershipStatuses.map((s) => ({
        value: s.id,
        label: OWNERSHIP_LABELS[s.name] ?? s.name,
    }))

    const floorMode = useMemo(() => {
        const selectedId = form.categoryId || reCategoryOptions[0]?.value
        return resolveRealEstateFloorMode(categories, selectedId)
    }, [categories, form.categoryId, reCategoryOptions])

    const markDirty = () => setDirty(true)

    const patchForm = (patch) => {
        markDirty()
        setForm((prev) => ({ ...prev, ...patch }))
    }

    const update = (key) => (e) => patchForm({ [key]: e.target.value })

    const onKindChange = (next) => {
        if (next === kind) return
        markDirty()
        setKind(next)
        setForm((prev) => ({ ...prev, categoryId: '', ownershipId: '' }))
        navigate(next === 'car' ? ROUTES.createCar : ROUTES.createRealEstate, { replace: true })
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
            if (target?.url?.startsWith('blob:')) URL.revokeObjectURL(target.url)
            return prev.filter((_, i) => i !== index)
        })
    }

    const onSubmit = async (e) => {
        e.preventDefault()
        setApiError('')

        const listingType = OFFER_TO_LISTING_TYPE[form.offerType] || 'buy'

        try {
            let categoryId
            let subCategoryId
            let ownershipId

            if (kind === 'car') {
                categoryId = resolveCarCategoryId(categories, form.categoryId)
                if (!categoryId) {
                    setApiError('لا توجد فئات سيارات متاحة. حاول لاحقاً.')
                    return
                }
            } else {
                const resolved = resolveRealEstateCategoryIds(categories, form.categoryId)
                categoryId = resolved.categoryId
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
            })

            const files = images.map((img) => img.file).filter(Boolean)
            await createMutation.mutateAsync({ payload, files })

            setDirty(false)
            navigate(ROUTES.dashboard)
        } catch (err) {
            setApiError(getApiErrorMessage(err) || 'فشل نشر الإعلان')
        }
    }

    const loading = categoriesLoading || (kind === 'real-estate' && ownershipLoading)
    const submitting = createMutation.isPending

    if (loading) {
        return (
            <div className="min-h-screen bg-surface pb-10 pt-4">
                <Container narrow className="max-w-lg md:max-w-xl">
                    <PostFormHeader title="إعلان جديد" />
                    <LoadingState label="جاري تحميل البيانات..." />
                </Container>
            </div>
        )
    }

    const kindCategoryOptions = kind === 'car' ? carCategoryOptions : reCategoryOptions
    const currencySymbol = form.currency === 'lira' ? 'ل.س' : '$'

    return (
        <div className="min-h-screen bg-surface pb-10 pt-4 md:pb-14 md:pt-8">
            <Container narrow className="max-w-lg md:max-w-xl lg:max-w-2xl">
                <PostFormHeader title="إعلان جديد" />

                <form className="space-y-5 md:space-y-6" onSubmit={onSubmit}>
                    <CategoryKindPicker value={kind} onChange={onKindChange} />

                    <Input
                        id="title"
                        label="عنوان الإعلان"
                        placeholder={
                            kind === 'car'
                                ? 'مثال: كيا سيراتو 2018'
                                : 'مثال: شقة سكنية مميزة للبيع'
                        }
                        value={form.title}
                        onChange={update('title')}
                        className={fieldClass}
                        required
                    />

                    <Textarea
                        id="description"
                        label="وصف الإعلان"
                        placeholder="اكتب تفاصيل العقار أو السيارة هنا بشكل مفصل..."
                        value={form.description}
                        onChange={update('description')}
                        rows={4}
                        required
                    />

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <div className="sm:col-span-2">
                            <label
                                htmlFor="price"
                                className="mb-2 block text-start text-base font-bold text-dark"
                            >
                                السعر
                            </label>
                            <div className="relative">
                                <span className="pointer-events-none absolute inset-y-0 end-4 flex items-center text-sm font-bold text-gold">
                                    {currencySymbol}
                                </span>
                                <input
                                    id="price"
                                    type="number"
                                    min="0"
                                    step="any"
                                    inputMode="decimal"
                                    dir="ltr"
                                    placeholder="0"
                                    value={form.price}
                                    onChange={update('price')}
                                    required
                                    className={cn(
                                        'w-full rounded-2xl border border-gold-border bg-white py-3.5 pe-14 ps-4 text-start text-base text-dark outline-none transition-colors placeholder:text-muted/60 focus:border-gold',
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

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <Select
                            id="offerType"
                            label="نوع العرض"
                            value={form.offerType}
                            onChange={update('offerType')}
                            options={offerFormOptions}
                            className={fieldClass}
                        />

                        <Input
                            id="phone"
                            label="رقم الهاتف"
                            type="tel"
                            placeholder="0999123456"
                            value={form.phone}
                            onChange={update('phone')}
                            className={fieldClass}
                            required
                        />
                    </div>

                    {kindCategoryOptions.length > 0 && (
                        <Select
                            id="categoryId"
                            label={kind === 'car' ? 'فئة السيارة' : 'نوع العقار'}
                            placeholder={kind === 'car' ? 'اختر الفئة' : 'اختر نوع العقار'}
                            value={form.categoryId}
                            onChange={update('categoryId')}
                            options={kindCategoryOptions}
                            className={fieldClass}
                        />
                    )}

                    {kind === 'car' ? (
                        <CarDetailsFields form={form} onPatch={patchForm} />
                    ) : (
                        <div className="space-y-4">
                            {ownershipOptions.length > 0 && (
                                <Select
                                    id="ownershipId"
                                    label="حالة التملك"
                                    placeholder="اختر حالة التملك"
                                    value={form.ownershipId}
                                    onChange={update('ownershipId')}
                                    options={ownershipOptions}
                                    className={fieldClass}
                                />
                            )}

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
                                        label="المساحة السكنية / البناء (م²)"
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

                            <Input
                                id="street"
                                label="الشارع (اختياري)"
                                placeholder="مثال: شارع النصر"
                                value={form.street}
                                onChange={update('street')}
                                className={fieldClass}
                            />
                        </div>
                    )}

                    <LocationCascadeFields
                        governorateId={form.governorateId}
                        districtId={form.districtId}
                        villageId={form.villageId}
                        landmark={form.landmark}
                        onChange={patchForm}
                    />

                    <ListingImageField
                        mode="create"
                        images={images}
                        onAddFiles={onAddFiles}
                        onRemove={onRemoveImage}
                        uploading={createMutation.isPending}
                    />

                    {apiError && (
                        <p className="text-start text-sm text-danger" role="alert">
                            {apiError}
                        </p>
                    )}

                    <Button
                        type="submit"
                        size="lg"
                        className="min-h-12 w-full text-base font-bold"
                        loading={submitting}
                        disabled={submitting}
                    >
                        {submitting ? 'جاري النشر...' : 'نشر الإعلان +'}
                    </Button>
                </form>
            </Container>
        </div>
    )
}
