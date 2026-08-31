import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CategoryKindPicker } from '@/components/listings/CategoryKindPicker'
import { ListingImageField } from '@/components/listings/ListingImageField'
import { PostFormHeader } from '@/components/listings/PostFormHeader'
import { Button, Input, Select, Textarea, LoadingState } from '@/components/ui'
import { Container } from '@/components/ui/Container'
import { SYRIAN_CITY_OPTIONS } from '@/constants/cities'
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

const parsePrice = (value) => Number(String(value).replace(/[^\d.]/g, '')) || 0

/**
 * Create-post form matching create-post-screen.pdf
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
        city: '',
        phone: user?.phone ?? '',
        categoryId: '',
        ownershipId: '',
        offerType: 'sale',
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

    const markDirty = () => setDirty(true)

    const update = (key) => (e) => {
        markDirty()
        setForm((prev) => ({ ...prev, [key]: e.target.value }))
    }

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

        const price = parsePrice(form.price)
        const listingType = OFFER_TO_LISTING_TYPE[form.offerType] || 'buy'

        try {
            let payload

            if (kind === 'car') {
                const categoryId = resolveCarCategoryId(categories, form.categoryId)
                if (!categoryId) {
                    setApiError('لا توجد فئات سيارات متاحة. حاول لاحقاً.')
                    return
                }
                const titleParts = form.title.trim().split(/\s+/).filter(Boolean)
                payload = {
                    title: form.title,
                    description: form.description || form.title,
                    price,
                    listingType,
                    categoryId,
                    carDetail: {
                        company: titleParts[0] || 'غير محدد',
                        model: titleParts.slice(1).join(' ') || titleParts[0] || 'غير محدد',
                        year: new Date().getFullYear(),
                        odometer: 0,
                        registrationType: 'old',
                        transmission: 'automatic',
                        mechanicalCondition: 'clean',
                    },
                }
            } else {
                const { categoryId, subCategoryId } = resolveRealEstateCategoryIds(
                    categories,
                    form.categoryId,
                )
                const ownershipId = form.ownershipId || ownershipOptions[0]?.value
                if (!categoryId || !subCategoryId || !ownershipId) {
                    setApiError('البيانات المرجعية غير مكتملة. حاول لاحقاً.')
                    return
                }
                payload = {
                    title: form.title,
                    description: form.description || form.title,
                    price,
                    listingType,
                    categoryId,
                    realEstateDetail: {
                        subCategoryId,
                        ownershipId,
                        region: form.city || 'غير محدد',
                        village: form.city || 'غير محدد',
                        street: '—',
                    },
                }
            }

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

    return (
        <div className="min-h-screen bg-surface pb-10 pt-4 md:pb-14 md:pt-8">
            <Container narrow className="max-w-lg md:max-w-xl lg:max-w-2xl">
                <PostFormHeader title="إعلان جديد" />

                <form className="space-y-5 md:space-y-6" onSubmit={onSubmit}>
                    <CategoryKindPicker value={kind} onChange={onKindChange} />

                    <Input
                        id="title"
                        label="عنوان الإعلان"
                        placeholder="مثال: شقة سكنية مميزة للبيع"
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

                    <div className="w-full">
                        <label
                            htmlFor="price"
                            className="mb-2 block text-start text-base font-bold text-dark"
                        >
                            السعر
                        </label>
                        <div className="relative">
                            <span className="pointer-events-none absolute inset-y-0 end-4 flex items-center text-lg font-bold text-gold">
                                $
                            </span>
                            <input
                                id="price"
                                type="text"
                                inputMode="decimal"
                                dir="ltr"
                                placeholder="0.00"
                                value={form.price}
                                onChange={update('price')}
                                required
                                className={cn(
                                    'w-full rounded-2xl border border-gold-border bg-white py-3.5 pe-10 ps-4 text-start text-base text-dark outline-none transition-colors placeholder:text-muted/60 focus:border-gold',
                                )}
                            />
                        </div>
                    </div>

                    <Select
                        id="city"
                        label="المدينة"
                        placeholder="اختر المدينة"
                        value={form.city}
                        onChange={update('city')}
                        options={SYRIAN_CITY_OPTIONS}
                        className={fieldClass}
                        required
                    />

                    <Input
                        id="phone"
                        label="رقم الهاتف"
                        type="tel"
                        placeholder="+964 7xx xxxx xxx"
                        value={form.phone}
                        onChange={update('phone')}
                        className={fieldClass}
                        required
                    />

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

                    {kind === 'real-estate' && ownershipOptions.length > 0 && (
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
