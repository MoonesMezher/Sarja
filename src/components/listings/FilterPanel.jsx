import { Filter } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Select } from '@/components/ui/Select'
import {
    AREA_RANGE_OPTIONS,
    CAR_BODY_TYPE_OPTIONS,
    CAR_FUEL_TYPE_OPTIONS,
    CAR_MANUFACTURER_OPTIONS,
    CAR_TRANSMISSION_OPTIONS,
    CURRENCY_FILTER_OPTIONS,
    OFFER_TYPE_OPTIONS,
    PRICE_RANGE_OPTIONS,
    REAL_ESTATE_TYPE_OPTIONS,
} from '@/constants/filters'
import {
    useCarBrands,
    useCarClasses,
    useCarModels,
    useDistricts,
    useGovernorates,
} from '@/hooks/api'
import { BODY_TYPE_LABELS } from '@/utils/listingMappers'
import { cn } from '@/lib/cn'

/**
 * @param {{ label: string, options: Array<{ value: string, label: string }>, value: string, onChange: (value: string) => void }} props
 */
const ChipGroup = ({ label, options, value, onChange }) => (
    <div>
        <p className="mb-2 text-start text-base font-semibold text-dark">{label}</p>
        <div className="flex flex-wrap justify-start gap-2">
            {options.map((opt) => {
                const active = value === opt.value
                return (
                    <button
                        key={opt.value || opt.label}
                        type="button"
                        onClick={() => onChange(opt.value)}
                        className={cn(
                            'focus-ring cursor-pointer rounded-full px-3 py-1.5 text-sm font-medium transition-colors',
                            active
                                ? 'bg-gold/15 text-gold'
                                : 'bg-surface text-muted hover:bg-gold/10 hover:text-dark',
                        )}
                    >
                        {opt.label}
                    </button>
                )
            })}
        </div>
    </div>
)

/**
 * @param {{
 *   type?: 'cars' | 'real-estate',
 *   filters: Record<string, string>,
 *   onChange: (key: string, value: string) => void,
 *   onApply?: () => void,
 *   onReset?: () => void,
 *   showHeader?: boolean,
 *   showActions?: boolean,
 *   className?: string,
 * }} props
 */
export const FilterPanel = ({
    type = 'cars',
    filters,
    onChange,
    onApply,
    onReset,
    showHeader = true,
    showActions = true,
    className,
}) => {
    const { data: brands = [] } = useCarBrands({ enabled: type === 'cars' })
    const { data: models = [] } = useCarModels(
        filters.brandId,
        filters.bodyType,
        { enabled: type === 'cars' && Boolean(filters.brandId) },
    )
    const { data: classes = [] } = useCarClasses({ enabled: type === 'cars' })
    const { data: governorates = [] } = useGovernorates()
    const { data: districts = [] } = useDistricts(
        filters.governorateId,
        {},
        { enabled: type === 'real-estate' && Boolean(filters.governorateId) },
    )

    const brandOptions =
        brands.length > 0
            ? [
                  { value: '', label: 'جميع الشركات' },
                  ...brands.map((b) => ({ value: b.id, label: b.name })),
              ]
            : CAR_MANUFACTURER_OPTIONS

    const modelOptions = [
        { value: '', label: 'جميع الموديلات' },
        ...models.map((m) => ({ value: m.id, label: m.name })),
    ]

    const bodyTypeOptions =
        classes.length > 0
            ? [
                  { value: '', label: 'جميع أنواع الهيكل' },
                  ...classes.map((c) => ({ value: c, label: BODY_TYPE_LABELS[c] ?? c })),
              ]
            : CAR_BODY_TYPE_OPTIONS

    const govOptions = [
        { value: '', label: 'جميع المحافظات' },
        ...governorates.map((g) => ({ value: String(g.id), label: g.name })),
    ]

    const districtOptions = [
        { value: '', label: 'جميع المناطق' },
        ...districts.map((d) => ({ value: String(d.id), label: d.name })),
    ]

    return (
        <div className={className}>
            {showHeader && (
                <div className="mb-5 flex items-center justify-start gap-2 border-b border-dark/5 pb-4">
                    <h2 className="text-start text-base font-bold text-dark">تصفية</h2>
                    <Filter className="size-4 text-gold" aria-hidden />
                </div>
            )}

            <div className="space-y-5">
                <ChipGroup
                    label="نوع العرض"
                    options={OFFER_TYPE_OPTIONS}
                    value={filters.offerType ?? ''}
                    onChange={(v) => onChange('offerType', v)}
                />

                <ChipGroup
                    label="العملة"
                    options={CURRENCY_FILTER_OPTIONS}
                    value={filters.currency ?? ''}
                    onChange={(v) => onChange('currency', v)}
                />

                <ChipGroup
                    label="السعر"
                    options={PRICE_RANGE_OPTIONS}
                    value={filters.priceRange ?? ''}
                    onChange={(v) => onChange('priceRange', v)}
                />

                {govOptions.length > 1 && (
                    <Select
                        id="filter-governorate"
                        label="المحافظة"
                        value={filters.governorateId ?? ''}
                        onChange={(e) => {
                            onChange('governorateId', e.target.value)
                            if (type === 'real-estate') {
                                onChange('districtId', '')
                            }
                        }}
                        options={govOptions}
                    />
                )}

                {type === 'cars' && (
                    <>
                        {brands.length > 0 ? (
                            <>
                                <Select
                                    id="filter-brand"
                                    label="الشركة المصنعة"
                                    value={filters.brandId ?? ''}
                                    onChange={(e) => {
                                        onChange('brandId', e.target.value)
                                        onChange('modelId', '')
                                    }}
                                    options={brandOptions}
                                />
                                {filters.brandId && (
                                    <Select
                                        id="filter-model"
                                        label="الموديل"
                                        value={filters.modelId ?? ''}
                                        onChange={(e) => onChange('modelId', e.target.value)}
                                        options={modelOptions}
                                    />
                                )}
                            </>
                        ) : (
                            <ChipGroup
                                label="الشركة المصنعة"
                                options={CAR_MANUFACTURER_OPTIONS}
                                value={filters.manufacturer ?? ''}
                                onChange={(v) => onChange('manufacturer', v)}
                            />
                        )}

                        <Select
                            id="filter-transmission"
                            label="ناقل الحركة"
                            value={filters.transmission ?? ''}
                            onChange={(e) => onChange('transmission', e.target.value)}
                            options={CAR_TRANSMISSION_OPTIONS}
                        />

                        <Select
                            id="filter-fuel-type"
                            label="نوع الوقود"
                            value={filters.fuelType ?? ''}
                            onChange={(e) => onChange('fuelType', e.target.value)}
                            options={CAR_FUEL_TYPE_OPTIONS}
                        />

                        <Select
                            id="filter-body-type"
                            label="نوع الهيكل"
                            value={filters.bodyType ?? ''}
                            onChange={(e) => onChange('bodyType', e.target.value)}
                            options={bodyTypeOptions}
                        />
                    </>
                )}

                {type === 'real-estate' && (
                    <>
                        {filters.governorateId && districtOptions.length > 1 && (
                            <Select
                                id="filter-district"
                                label="المنطقة"
                                value={filters.districtId ?? ''}
                                onChange={(e) => onChange('districtId', e.target.value)}
                                options={districtOptions}
                            />
                        )}

                        <Select
                            id="filter-property-type"
                            label="نوع العقار"
                            value={filters.propertyType ?? ''}
                            onChange={(e) => onChange('propertyType', e.target.value)}
                            options={REAL_ESTATE_TYPE_OPTIONS}
                        />

                        <ChipGroup
                            label="المساحة"
                            options={AREA_RANGE_OPTIONS}
                            value={filters.areaRange ?? ''}
                            onChange={(v) => onChange('areaRange', v)}
                        />
                    </>
                )}
            </div>

            {showActions && (
                <div className="mt-6 flex flex-col gap-2">
                    {onApply && (
                        <Button className="w-full" size="md" onClick={onApply}>
                            تطبيق التصفية
                        </Button>
                    )}
                    {onReset && (
                        <Button variant="ghost" className="w-full" size="sm" onClick={onReset}>
                            إعادة تعيين
                        </Button>
                    )}
                </div>
            )}
        </div>
    )
}
