/** @typedef {'sale' | 'rent' | 'investment'} OfferTypeFilter */

/** @typedef {'under10k' | '10k-30k' | 'over30k'} PriceRangeFilter */

/** @typedef {'under100' | '100-200' | 'over200'} AreaRangeFilter */

/** @typedef {'newest' | 'price-asc' | 'price-desc'} SortOption */

export const SORT_OPTIONS = [
    { value: 'newest', label: 'الأحدث' },
    { value: 'price-asc', label: 'السعر: من الأقل للأعلى' },
    { value: 'price-desc', label: 'السعر: من الأعلى للأقل' },
]

export const OFFER_TYPE_OPTIONS = [
    { value: '', label: 'الكل' },
    { value: 'sale', label: 'بيع' },
    { value: 'rent', label: 'إيجار' },
    { value: 'investment', label: 'استثمار' },
]

export const CURRENCY_FILTER_OPTIONS = [
    { value: '', label: 'الكل' },
    { value: 'Dollar', label: 'دولار ($)' },
    { value: 'lira', label: 'ليرة سورية' },
]

export const PRICE_RANGE_OPTIONS = [
    { value: '', label: 'أي سعر' },
    { value: 'under10k', label: 'أقل من 10,000$' },
    { value: '10k-30k', label: '10,000$ - 30,000$' },
    { value: 'over30k', label: 'أكثر من 30,000$' },
]

export const CAR_MANUFACTURER_OPTIONS = [
    { value: '', label: 'جميع الشركات' },
    { value: 'BMW', label: 'BMW' },
    { value: 'Mercedes', label: 'Mercedes' },
    { value: 'Toyota', label: 'Toyota' },
]

export const CAR_TRANSMISSION_OPTIONS = [
    { value: '', label: 'جميع أنواع ناقل الحركة' },
    { value: 'automatic', label: 'أوتوماتيك' },
    { value: 'manual', label: 'يدوي' },
]

export const CAR_FUEL_TYPE_OPTIONS = [
    { value: '', label: 'جميع أنواع الوقود' },
    { value: 'gasoline', label: 'بنزين' },
    { value: 'electric', label: 'كهرباء' },
    { value: 'diesel', label: 'ديزل' },
    { value: 'hybrid', label: 'هجين' },
]

export const CAR_BODY_TYPE_OPTIONS = [
    { value: '', label: 'جميع أنواع الهيكل' },
    { value: 'sedan', label: 'سيدان' },
    { value: 'suv', label: 'SUV' },
    { value: 'hatchback', label: 'هاتشباك' },
    { value: 'coupe', label: 'كوبيه' },
    { value: 'pickup', label: 'بيك أب' },
    { value: 'van', label: 'فان' },
    { value: 'convertible', label: 'كشف' },
]

export const REAL_ESTATE_TYPE_OPTIONS = [
    { value: '', label: 'جميع الأنواع' },
    { value: 'residential', label: 'سكني' },
    { value: 'commercial', label: 'تجاري' },
    { value: 'agricultural', label: 'زراعي' },
]

export const AREA_RANGE_OPTIONS = [
    { value: '', label: 'أي مساحة' },
    { value: 'under100', label: 'أقل من 100 م²' },
    { value: '100-200', label: '100 - 200 م²' },
    { value: 'over200', label: 'أكثر من 200 م²' },
]

export const createDefaultCarFilters = () => ({
    offerType: '',
    currency: '',
    manufacturer: '',
    brandId: '',
    modelId: '',
    priceRange: '',
    transmission: '',
    bodyType: '',
    fuelType: '',
    governorateId: '',
})

export const createDefaultRealEstateFilters = () => ({
    offerType: '',
    currency: '',
    propertyType: '',
    priceRange: '',
    areaRange: '',
    governorateId: '',
    districtId: '',
})
