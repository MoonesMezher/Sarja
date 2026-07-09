/** @type {import('@/types').ListingCategory[]} */
export const LISTING_CATEGORIES = ['sale', 'rent', 'investment']

/** @type {Record<import('@/types').ListingCategory, string>} */
export const LISTING_CATEGORY_LABELS = {
    sale: 'بيع',
    rent: 'إيجار',
    investment: 'استثمار',
}

/** @type {import('@/types').RealEstateType[]} */
export const REAL_ESTATE_TYPES = ['commercial', 'residential', 'agricultural']

/** @type {Record<import('@/types').RealEstateType, string>} */
export const REAL_ESTATE_TYPE_LABELS = {
    commercial: 'تجاري',
    residential: 'سكني',
    agricultural: 'زراعي',
}

export const MAX_LISTING_IMAGES = 20

export const CAR_TRANSMISSIONS = ['manual', 'automatic']
export const CAR_BODY_TYPES = ['sedan', 'suv', 'hatchback', 'pickup', 'coupe', 'van']
