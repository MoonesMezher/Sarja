import { Input, Select, Textarea } from '@/components/ui'
import {
    useCarBrands,
    useCarClasses,
    useCarModels,
    useDistricts,
    useGovernorates,
    useVillages,
} from '@/hooks/api'
import {
    FUEL_TYPE_OPTIONS,
    MECHANICAL_OPTIONS,
    REGISTRATION_OPTIONS,
    TRANSMISSION_OPTIONS,
} from '@/components/listings/listingFormHelpers'
import { BODY_TYPE_LABELS } from '@/utils/listingMappers'

const fieldClass = 'rounded-2xl'
const DEFAULT_BODY_TYPES = ['sedan', 'suv', 'hatchback', 'coupe', 'pickup', 'van', 'convertible']

/**
 * Cascading Governorate -> District -> Village selectors + optional landmark.
 */
export const LocationCascadeFields = ({
    governorateId,
    districtId,
    villageId,
    landmark,
    onChange,
    required = false,
}) => {
    const { data: governorates = [], isLoading: govLoading } = useGovernorates()
    const { data: districts = [], isLoading: distLoading } = useDistricts(governorateId)
    const { data: villages = [], isLoading: vilLoading } = useVillages(districtId)

    const govOptions = governorates.map((g) => ({ value: String(g.id), label: g.name }))
    const distOptions = districts.map((d) => ({ value: String(d.id), label: d.name }))
    const vilOptions = villages.map((v) => ({ value: String(v.id), label: v.name }))

    return (
        <div className="space-y-4">
            <Select
                id="governorateId"
                label="المحافظة"
                placeholder={govLoading ? 'جاري التحميل...' : 'اختر المحافظة'}
                value={governorateId ? String(governorateId) : ''}
                onChange={(e) => {
                    onChange({
                        governorateId: e.target.value,
                        districtId: '',
                        villageId: '',
                    })
                }}
                options={govOptions}
                className={fieldClass}
                required={required}
                disabled={govLoading}
            />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Select
                    id="districtId"
                    label="المنطقة"
                    placeholder={
                        !governorateId
                            ? 'اختر المحافظة أولاً'
                            : distLoading
                              ? 'جاري التحميل...'
                              : 'اختر المنطقة'
                    }
                    value={districtId ? String(districtId) : ''}
                    onChange={(e) => {
                        onChange({
                            districtId: e.target.value,
                            villageId: '',
                        })
                    }}
                    options={distOptions}
                    className={fieldClass}
                    required={required && Boolean(governorateId)}
                    disabled={!governorateId || distLoading}
                />

                <Select
                    id="villageId"
                    label="القرية / الحي"
                    placeholder={
                        !districtId
                            ? 'اختر المنطقة أولاً'
                            : vilLoading
                              ? 'جاري التحميل...'
                              : 'اختر القرية أو الحي'
                    }
                    value={villageId ? String(villageId) : ''}
                    onChange={(e) => onChange({ villageId: e.target.value })}
                    options={vilOptions}
                    className={fieldClass}
                    disabled={!districtId || vilLoading}
                />
            </div>

            <Input
                id="landmark"
                label="أقرب معلم (اختياري)"
                placeholder="مثال: قرب دوار الباسل"
                value={landmark ?? ''}
                onChange={(e) => onChange({ landmark: e.target.value })}
                className={fieldClass}
            />
        </div>
    )
}

/**
 * Car-specific fields for v4.0: brandId, modelId, bodyType, fuelType,
 * transmission, registrationType, year, odometer, mechanicalCondition & usedPartsDetails.
 */
export const CarDetailsFields = ({ form, onPatch }) => {
    const { data: brands = [], isLoading: brandsLoading } = useCarBrands()
    const { data: models = [], isLoading: modelsLoading } = useCarModels(
        form.brandId,
        form.bodyType,
    )
    const { data: classes = [] } = useCarClasses()

    const bodyTypes = classes.length > 0 ? classes : DEFAULT_BODY_TYPES
    const bodyTypeOptions = bodyTypes.map((bt) => ({
        value: bt,
        label: BODY_TYPE_LABELS[bt] ?? bt,
    }))

    const brandOptions = brands.map((b) => ({ value: b.id, label: b.name }))
    const modelOptions = models.map((m) => ({ value: m.id, label: m.name }))

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Select
                    id="bodyType"
                    label="نوع الهيكل"
                    placeholder="اختر نوع الهيكل"
                    value={form.bodyType ?? ''}
                    onChange={(e) => onPatch({ bodyType: e.target.value })}
                    options={bodyTypeOptions}
                    className={fieldClass}
                />

                <Select
                    id="fuelType"
                    label="نوع الوقود"
                    placeholder="اختر نوع الوقود"
                    value={form.fuelType ?? ''}
                    onChange={(e) => onPatch({ fuelType: e.target.value })}
                    options={FUEL_TYPE_OPTIONS}
                    className={fieldClass}
                />
            </div>

            {brandOptions.length > 0 ? (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Select
                        id="brandId"
                        label="الشركة المصنعة"
                        placeholder={brandsLoading ? 'جاري التحميل...' : 'اختر الشركة'}
                        value={form.brandId ?? ''}
                        onChange={(e) => {
                            const selected = brands.find((b) => b.id === e.target.value)
                            onPatch({
                                brandId: e.target.value,
                                company: selected?.name ?? form.company ?? '',
                                modelId: '',
                                model: '',
                            })
                        }}
                        options={brandOptions}
                        className={fieldClass}
                    />

                    <Select
                        id="modelId"
                        label="الموديل"
                        placeholder={
                            !form.brandId
                                ? 'اختر الشركة أولاً'
                                : modelsLoading
                                  ? 'جاري التحميل...'
                                  : 'اختر الموديل'
                        }
                        value={form.modelId ?? ''}
                        onChange={(e) => {
                            const selected = models.find((m) => m.id === e.target.value)
                            onPatch({
                                modelId: e.target.value,
                                model: selected?.name ?? form.model ?? '',
                            })
                        }}
                        options={modelOptions}
                        className={fieldClass}
                        disabled={!form.brandId || modelsLoading}
                    />
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Input
                        id="company"
                        label="الشركة المصنعة"
                        value={form.company ?? ''}
                        onChange={(e) => onPatch({ company: e.target.value })}
                        className={fieldClass}
                    />
                    <Input
                        id="model"
                        label="الموديل"
                        value={form.model ?? ''}
                        onChange={(e) => onPatch({ model: e.target.value })}
                        className={fieldClass}
                    />
                </div>
            )}

            <div className="grid grid-cols-2 gap-3">
                <Input
                    id="year"
                    label="سنة الصنع"
                    type="number"
                    value={form.year ?? ''}
                    onChange={(e) => onPatch({ year: e.target.value })}
                    className={fieldClass}
                />
                <Input
                    id="odometer"
                    label="العداد (كم)"
                    type="number"
                    value={form.odometer ?? ''}
                    onChange={(e) => onPatch({ odometer: e.target.value })}
                    className={fieldClass}
                />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <Select
                    id="transmission"
                    label="ناقل الحركة"
                    value={form.transmission ?? 'automatic'}
                    onChange={(e) => onPatch({ transmission: e.target.value })}
                    options={TRANSMISSION_OPTIONS}
                    className={fieldClass}
                />
                <Select
                    id="registrationType"
                    label="نوع التسجيل"
                    value={form.registrationType ?? 'old'}
                    onChange={(e) => onPatch({ registrationType: e.target.value })}
                    options={REGISTRATION_OPTIONS}
                    className={fieldClass}
                />
                <Select
                    id="mechanicalCondition"
                    label="الحالة الميكانيكية"
                    value={form.mechanicalCondition ?? 'clean'}
                    onChange={(e) => {
                        const next = e.target.value
                        onPatch({
                            mechanicalCondition: next,
                            ...(next === 'clean' ? { usedPartsDetails: '' } : {}),
                        })
                    }}
                    options={MECHANICAL_OPTIONS}
                    className={fieldClass}
                />
            </div>

            {form.mechanicalCondition === 'used_parts' && (
                <Textarea
                    id="usedPartsDetails"
                    label="تفاصيل القطع المستبدلة"
                    placeholder="اذكر القطع التي تم استبدالها أو صيانتها..."
                    value={form.usedPartsDetails ?? ''}
                    onChange={(e) => onPatch({ usedPartsDetails: e.target.value })}
                    rows={3}
                    required
                />
            )}
        </div>
    )
}
