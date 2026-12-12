import { REAL_ESTATE_TYPE_LABELS } from '@/constants/listings'
import { CATEGORY_LABELS } from '@/constants/mockData'
import { listingDetailPath } from '@/constants/routes'
import { cleanQueryParams } from '@/utils/queryParams'
import {
    buildPricePayload,
    canDeleteListing,
    canEditListing,
    canResubmitListing,
    formatPriceLabel,
    normalizeCarDetails,
    normalizeLocation,
    normalizePrice,
    normalizeRealEstateDetails,
} from '@/utils/listingNormalizers'

export {
    buildPricePayload,
    canDeleteListing,
    canEditListing,
    canResubmitListing,
    formatPriceLabel,
    normalizeCarDetails,
    normalizeLocation,
    normalizePrice,
    normalizeRealEstateDetails,
}

const formatNumber = (value) =>
    new Intl.NumberFormat('ar-SY', { numberingSystem: 'latn' }).format(
        Number(value) || 0,
    )

/** UI offer type ↔ API listingType */
export const OFFER_TO_LISTING_TYPE = {
    sale: 'buy',
    rent: 'rental',
    investment: 'investment',
}

export const LISTING_TYPE_TO_OFFER = {
    buy: 'sale',
    rental: 'rent',
    investment: 'investment',
}

export const STATUS_LABELS = {
    pending: 'قيد المراجعة',
    approved: 'منشور',
    rejected: 'مرفوض',
    archived: 'مؤرشف',
}

export const TRANSMISSION_LABELS = {
    automatic: 'أوتوماتيك',
    manual: 'يدوي',
}

export const REGISTRATION_LABELS = {
    new: 'نمرة جديدة',
    old: 'نمرة قديمة',
}

export const MECHANICAL_LABELS = {
    clean: 'خالية',
    used_parts: 'قطع مستبدلة',
}

export const OWNERSHIP_LABELS = {
    owned: 'سند تمليك',
    rent: 'إيجار',
    shared: 'ملكية مشتركة',
}

/** Post kind (car vs real estate) → Arabic label for admin cards */
export const POST_TYPE_LABELS = {
    car: 'سيارة',
    'real-estate': 'عقار',
    real_estate: 'عقار',
}

export const FUEL_TYPE_LABELS = {
    gasoline: 'بنزين',
    electric: 'كهرباء',
    diesel: 'ديزل',
    hybrid: 'هجين',
}

export const BODY_TYPE_LABELS = {
    sedan: 'سيدان',
    suv: 'SUV',
    hatchback: 'هاتشباك',
    coupe: 'كوبيه',
    pickup: 'بيك أب',
    van: 'فان',
    convertible: 'كشف',
}

/**
 * Resolve listing post kind from category.type or detail payloads.
 * @param {Record<string, unknown>} listing
 * @returns {'car' | 'real-estate'}
 */
export const resolveListingKind = (listing) => {
    const type = listing?.category?.type
    if (type === 'car') return 'car'
    if (type === 'real_estate') return 'real-estate'
    if (listing?.carDetail) return 'car'
    if (listing?.realEstateDetail) return 'real-estate'
    return 'real-estate'
}

/**
 * Split "First Middle Last" into API name parts.
 * @param {string} fullName
 */
export const splitFullName = (fullName) => {
    const parts = String(fullName || '')
        .trim()
        .split(/\s+/)
        .filter(Boolean)
    if (parts.length === 0) {
        return { firstName: '', middleName: '', lastName: '' }
    }
    if (parts.length === 1) {
        return { firstName: parts[0], middleName: '', lastName: parts[0] }
    }
    if (parts.length === 2) {
        return { firstName: parts[0], middleName: '', lastName: parts[1] }
    }
    return {
        firstName: parts[0],
        middleName: parts.slice(1, -1).join(' '),
        lastName: parts[parts.length - 1],
    }
}

/**
 * @param {{ firstName?: string, middleName?: string | null, lastName?: string }} user
 */
export const formatUserName = (user) => {
    if (!user) return ''
    return [user.firstName, user.middleName, user.lastName].filter(Boolean).join(' ').trim()
}

/**
 * Map API user to UI-friendly user shape.
 * @param {Record<string, unknown>} apiUser
 */
export const mapUser = (apiUser) => {
    if (!apiUser) return null
    return {
        id: apiUser.id,
        firstName: apiUser.firstName ?? '',
        middleName: apiUser.middleName ?? '',
        lastName: apiUser.lastName ?? '',
        fullName: formatUserName(apiUser),
        email: apiUser.email ?? '',
        phone: apiUser.phone ?? '',
        location: apiUser.location ?? '',
        address: apiUser.location ?? '',
        role: apiUser.role ?? 'user',
        status: apiUser.status ?? 'active',
        createdAt: apiUser.createdAt,
        updatedAt: apiUser.updatedAt,
    }
}

/**
 * @param {Record<string, unknown>} listing
 */
export const mapListingToCard = (listing) => {
    if (!listing) return null

    const offer = LISTING_TYPE_TO_OFFER[listing.listingType] ?? 'sale'
    const rawCar = listing.carDetail
    const rawRe = listing.realEstateDetail
    const car = rawCar ? normalizeCarDetails(rawCar) : null
    const re = rawRe ? normalizeRealEstateDetails(rawRe) : null
    const loc = normalizeLocation(rawRe ?? rawCar, listing.user)
    const normalizedPrice = normalizePrice(listing.price)

    const images = Array.isArray(listing.images) ? listing.images : []
    const sortedImages = [...images].sort(
        (a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0),
    )
    const imageUrl =
        sortedImages[0]?.imageUrl ||
        listing.thumbnail ||
        'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80'

    let specs = ''
    if (car) {
        specs = [
            TRANSMISSION_LABELS[car.transmission] ?? car.transmission,
            BODY_TYPE_LABELS[car.bodyType?.toLowerCase?.()] ?? car.bodyType,
            car.year,
        ]
            .filter(Boolean)
            .join(' . ')
    } else if (re) {
        const area = re.areaResidential ?? re.areaLand
        specs = [
            area ? `${formatNumber(area)} م²` : null,
            re.rooms ? `${re.rooms} غرف` : null,
        ]
            .filter(Boolean)
            .join(' . ')
    }

    const kind = resolveListingKind(listing)
    const detailPath = listingDetailPath(kind, listing.id)

    return {
        id: listing.id,
        title: listing.title,
        description: listing.description,
        category: offer,
        categoryLabel: CATEGORY_LABELS[offer] ?? offer,
        listingType: listing.listingType,
        price: normalizedPrice.value ?? 0,
        priceValue: normalizedPrice.value,
        currency: normalizedPrice.currency,
        priceLabel: formatPriceLabel(listing.price, listing.listingType, {
            priceOnCall: Boolean(listing.priceOnCall),
        }),
        isNegotiable: Boolean(listing.isNegotiable),
        priceOnCall: Boolean(listing.priceOnCall),
        image: imageUrl,
        images: sortedImages.map((img) => img.imageUrl).filter(Boolean),
        imageItems: sortedImages,
        categoryId: listing.categoryId ?? listing.category?.id ?? '',
        subCategoryId: re?.subCategoryId ?? '',
        location: loc.label,
        governorateId: loc.governorateId,
        districtId: loc.districtId,
        villageId: loc.villageId,
        landmark: loc.landmark,
        specs,
        status: listing.status,
        statusLabel: STATUS_LABELS[listing.status] ?? listing.status,
        featured: Boolean(listing.isFeatured),
        reserved: Boolean(listing.isReserved),
        createdAt: listing.createdAt,
        updatedAt: listing.updatedAt,
        kind,
        detailPath,
        postTypeLabel: POST_TYPE_LABELS[kind] ?? 'عقار',
        contactPhone: listing.user?.phone ?? '',
        sellerName: formatUserName(listing.user) || 'البائع',
        categoryMeta: listing.category ?? null,
        // car fields
        brandId: car?.brandId,
        modelId: car?.modelId,
        manufacturer: car?.company ?? '',
        model: car?.model ?? '',
        year: car?.year,
        mileage: car?.odometer != null ? `${formatNumber(car.odometer)} كم` : '',
        odometer: car?.odometer,
        bodyType: BODY_TYPE_LABELS[car?.bodyType?.toLowerCase?.()] ?? car?.bodyType ?? '',
        bodyTypeRaw: car?.bodyType ?? '',
        fuelType: FUEL_TYPE_LABELS[car?.fuelType] ?? car?.fuelType ?? '',
        fuelTypeRaw: car?.fuelType,
        transmission: TRANSMISSION_LABELS[car?.transmission] ?? car?.transmission ?? '',
        transmissionRaw: car?.transmission,
        entryType: REGISTRATION_LABELS[car?.registrationType] ?? car?.registrationType ?? '',
        mechanicalCondition:
            MECHANICAL_LABELS[car?.mechanicalCondition] ?? car?.mechanicalCondition ?? '',
        usedPartsDetails: car?.usedPartsDetails ?? '',
        parts: car?.parts ?? [],
        // real estate fields
        propertyType: categoryDisplayLabel(listing.category?.name),
        type: categoryDisplayLabel(listing.category?.name),
        offer: CATEGORY_LABELS[offer] ?? offer,
        ownership: OWNERSHIP_LABELS[re?.ownershipName] ?? re?.ownershipName ?? '',
        ownershipId: re?.ownershipId,
        area: re?.areaResidential
            ? `${formatNumber(re.areaResidential)} م²`
            : re?.areaLand
              ? `${formatNumber(re.areaLand)} م²`
              : '',
        areaSqm: re?.areaSqm ?? 0,
        floor: re?.floorLabel ?? '',
        floorNumber: re?.floorNumber,
        totalFloors: re?.totalFloors,
        rooms: re?.rooms != null ? `${re.rooms} غرف` : '',
        region: loc.region,
        village: loc.village,
        street: loc.street,
        raw: listing,
    }
}

/**
 * Map UI car filters → API query params.
 * @param {ReturnType<import('@/constants/filters').createDefaultCarFilters>} filters
 * @param {{ search?: string, categoryId?: string, isFeatured?: boolean }} [extra]
 */
export const carFiltersToParams = (filters = {}, extra = {}) => {
    const params = { ...extra }

    if (filters.offerType && OFFER_TO_LISTING_TYPE[filters.offerType]) {
        params.listingType = OFFER_TO_LISTING_TYPE[filters.offerType]
    }
    if (filters.currency) params.currency = filters.currency
    if (filters.brandId) params.brandId = filters.brandId
    if (filters.modelId) params.modelId = filters.modelId
    if (filters.manufacturer) params.company = filters.manufacturer
    if (filters.transmission) params.transmission = filters.transmission
    if (filters.fuelType) params.fuelType = filters.fuelType
    if (filters.governorateId) params.governorateId = Number(filters.governorateId)
    if (filters.bodyType) {
        const legacyBodyMap = {
            سيدان: 'sedan',
            SUV: 'suv',
            هاتشباك: 'hatchback',
            'بيك أب': 'pickup',
        }
        params.bodyType = legacyBodyMap[filters.bodyType] ?? filters.bodyType
    }
    if (filters.priceRange === 'under10k') {
        params.maxPrice = 9999
    } else if (filters.priceRange === '10k-30k') {
        params.minPrice = 10000
        params.maxPrice = 30000
    } else if (filters.priceRange === 'over30k') {
        params.minPrice = 30001
    }

    return cleanQueryParams(params)
}

/**
 * @param {ReturnType<import('@/constants/filters').createDefaultRealEstateFilters>} filters
 * @param {{ search?: string, categoryId?: string, isFeatured?: boolean }} [extra]
 */
export const realEstateFiltersToParams = (filters = {}, extra = {}) => {
    const params = { ...extra }

    if (filters.offerType && OFFER_TO_LISTING_TYPE[filters.offerType]) {
        params.listingType = OFFER_TO_LISTING_TYPE[filters.offerType]
    }
    if (filters.currency) params.currency = filters.currency
    if (filters.governorateId) params.governorateId = Number(filters.governorateId)
    if (filters.districtId) params.districtId = Number(filters.districtId)
    if (filters.priceRange === 'under10k') {
        params.maxPrice = 9999
    } else if (filters.priceRange === '10k-30k') {
        params.minPrice = 10000
        params.maxPrice = 30000
    } else if (filters.priceRange === 'over30k') {
        params.minPrice = 30001
    }
    if (filters.areaRange === 'under100') {
        params.maxArea = 99
    } else if (filters.areaRange === '100-200') {
        params.minArea = 100
        params.maxArea = 200
    } else if (filters.areaRange === 'over200') {
        params.minArea = 201
    }

    return cleanQueryParams(params)
}

/** Known GET /categories English names → Arabic UI labels */
const CATEGORY_NAME_LABELS = {
    ...REAL_ESTATE_TYPE_LABELS,
    'real estate': 'عقارات',
    real_estate: 'عقارات',
    cars: 'سيارات',
    car: 'سيارات',
    residential: 'سكني',
    commercial: 'تجاري',
    agricultural: 'زراعي',
    apartment: 'شقة',
    apartments: 'شقق',
    house: 'منزل',
    houses: 'منازل',
    villa: 'فيلا',
    land: 'أرض',
    'barren land': 'أرض بور',
    planted: 'مزروعة',
    'reclaimed land': 'أرض مستصلحة',
    unplanted: 'غير مزروعة',
    roof: 'روف',
    office: 'مكتب',
    shop: 'محل',
    farm: 'مزرعة',
    warehouse: 'مستودع',
    studio: 'استوديو',
    building: 'مبنى',
    chalet: 'شاليه',
}

/**
 * @param {string | null | undefined} name
 */
export const categoryDisplayLabel = (name) => {
    if (!name) return ''
    const key = String(name).trim().toLowerCase()
    const spaced = key.replace(/[_-]+/g, ' ')
    const underscored = key.replace(/[\s-]+/g, '_')
    return (
        CATEGORY_NAME_LABELS[key] ??
        CATEGORY_NAME_LABELS[spaced] ??
        CATEGORY_NAME_LABELS[underscored] ??
        name
    )
}

/**
 * Walk `children` and return a flat list. Nested nodes inherit `type` from ancestors.
 * Safe on a tree or an already-flat list (`children: []`).
 * @param {Array<Record<string, unknown>>} categories
 * @param {{ type?: string, parentId?: string }} [inherited]
 * @returns {Array<Record<string, unknown>>}
 */
export const flattenCategories = (categories, inherited = {}) => {
    const result = []
    for (const node of categories || []) {
        if (!node || typeof node !== 'object') continue
        const type = node.type ?? inherited.type
        const parentId = node.parentId ?? inherited.parentId ?? null
        result.push({ ...node, type, parentId })
        const children = Array.isArray(node.children) ? node.children : []
        if (children.length > 0) {
            result.push(
                ...flattenCategories(children, {
                    type,
                    parentId: node.id ?? parentId,
                }),
            )
        }
    }
    return result
}

/**
 * @param {Array<Record<string, unknown>>} categories
 * @param {'car' | 'real_estate'} type
 */
export const findMainCategory = (categories, type) =>
    flattenCategories(categories).find((c) => c.type === type && c.level === 'main')

/**
 * @param {Array<Record<string, unknown>>} categories
 * @param {'car' | 'real_estate'} type
 */
export const findMainCategoryId = (categories, type) => findMainCategory(categories, type)?.id

/**
 * @param {Array<Record<string, unknown>>} categories
 * @param {'car' | 'real_estate'} type
 * @param {'main' | 'sub' | 'detail'} [level]
 */
export const categoriesByType = (categories, type, level) =>
    flattenCategories(categories).filter(
        (c) => c.type === type && (!level || c.level === level),
    )

/**
 * Leaf options for a type: `detail` if any exist, else `sub`.
 * Cars currently have no children — returns [] (use main id instead).
 * @param {Array<Record<string, unknown>>} categories
 * @param {'car' | 'real_estate'} type
 * @returns {Array<{ value: string, label: string }>}
 */
export const categorySelectOptions = (categories, type) => {
    const flat = flattenCategories(categories)
    const byId = Object.fromEntries(flat.filter((c) => c.id).map((c) => [c.id, c]))
    const details = flat.filter((c) => c.type === type && c.level === 'detail' && c.id)
    const subs = flat.filter((c) => c.type === type && c.level === 'sub' && c.id)
    const picks = details.length > 0 ? details : subs
    return picks.map((c) => {
        const parent = byId[c.parentId]
        const name = categoryDisplayLabel(c.name)
        const parentLabel =
            parent && parent.level !== 'main' ? categoryDisplayLabel(parent.name) : ''
        return {
            value: c.id,
            label: parentLabel ? `${parentLabel} — ${name}` : name,
        }
    })
}

/**
 * Cars: selected sub/detail, else first child, else the main Cars id.
 * @param {Array<Record<string, unknown>>} categories
 * @param {string} [selectedId]
 */
export const resolveCarCategoryId = (categories, selectedId) => {
    const flat = flattenCategories(categories).filter((c) => c.type === 'car' && c.id)
    if (selectedId && flat.some((c) => c.id === selectedId)) return selectedId
    const details = flat.filter((c) => c.level === 'detail')
    const subs = flat.filter((c) => c.level === 'sub')
    const main = flat.find((c) => c.level === 'main')
    return details[0]?.id ?? subs[0]?.id ?? main?.id
}

/**
 * Real estate: listing `categoryId` is the main node; `subCategoryId` is detail (or sub).
 * @param {Array<Record<string, unknown>>} categories
 * @param {string} [selectedId]
 * @returns {{ categoryId?: string, subCategoryId?: string }}
 */
export const resolveRealEstateCategoryIds = (categories, selectedId) => {
    const categoryId = findMainCategoryId(categories, 'real_estate')
    const options = categorySelectOptions(categories, 'real_estate')
    const flat = flattenCategories(categories).filter((c) => c.type === 'real_estate' && c.id)
    const selected = selectedId
        ? flat.find((c) => c.id === selectedId && c.level !== 'main')
        : null
    const subCategoryId = selected?.id || options[0]?.value
    return { categoryId, subCategoryId }
}
