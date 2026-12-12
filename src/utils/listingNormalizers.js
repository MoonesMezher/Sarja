const formatLatnNumber = (value) =>
    new Intl.NumberFormat('ar-SY', { numberingSystem: 'latn' }).format(
        Number(value) || 0,
    )

/**
 * Normalize price from either legacy scalar (`number | string`) or v4.0 object
 * (`{ Currency: 'Dollar' | 'lira', Value: number }`).
 * Missing or invalid values return `value: null` rather than silently defaulting to `0`.
 *
 * @param {unknown} rawPrice
 * @returns {{ value: number | null, currency: 'Dollar' | 'lira' }}
 */
export const normalizePrice = (rawPrice) => {
    if (rawPrice && typeof rawPrice === 'object') {
        const obj = /** @type {Record<string, unknown>} */ (rawPrice)
        const rawCurrency = obj.Currency ?? obj.currency
        const currency = rawCurrency === 'lira' ? 'lira' : 'Dollar'
        const rawValue = obj.Value ?? obj.value
        if (rawValue === null || rawValue === undefined || rawValue === '') {
            return { value: null, currency }
        }
        const num = Number(rawValue)
        return { value: Number.isFinite(num) ? num : null, currency }
    }

    if (rawPrice === null || rawPrice === undefined || rawPrice === '') {
        return { value: null, currency: 'Dollar' }
    }

    const num = Number(rawPrice)
    return {
        value: Number.isFinite(num) ? num : null,
        currency: 'Dollar',
    }
}

/**
 * Build v4.0 API price object `{ Currency, Value }`.
 * Returns `undefined` when value is not a finite number.
 *
 * @param {unknown} value
 * @param {'Dollar' | 'lira' | string} [currency='Dollar']
 * @returns {{ Currency: 'Dollar' | 'lira', Value: number } | undefined}
 */
export const buildPricePayload = (value, currency = 'Dollar') => {
    if (value === null || value === undefined || value === '') return undefined
    const num = Number(value)
    if (!Number.isFinite(num)) return undefined
    return {
        Currency: currency === 'lira' ? 'lira' : 'Dollar',
        Value: num,
    }
}

/**
 * Format a price (legacy scalar or v4.0 object) for Arabic UI display.
 *
 * @param {unknown} rawPrice
 * @param {string} [listingType]
 * @param {{ priceOnCall?: boolean }} [options]
 * @returns {string}
 */
export const formatPriceLabel = (rawPrice, listingType, options = {}) => {
    if (options.priceOnCall) return 'السعر عند الاتصال'
    const { value, currency } = normalizePrice(rawPrice)
    if (value === null) return ''
    const symbol = currency === 'lira' ? ' ل.س' : '$'
    const formatted = `${formatLatnNumber(value)}${symbol}`
    if (listingType === 'rental' || listingType === 'rent') {
        return `${formatted}/شهرياً`
    }
    return formatted
}

/**
 * Normalize location fields from either legacy `region`/`village`/`street` strings
 * or v4.0 `governorateId`/`districtId`/`villageId` (and optional nested objects).
 *
 * @param {Record<string, any> | null | undefined} detail
 * @param {Record<string, any> | null | undefined} [user]
 */
export const normalizeLocation = (detail, user) => {
    const d = detail && typeof detail === 'object' ? detail : null

    const governorateId = d?.governorateId ?? d?.governorate?.id ?? undefined
    const districtId = d?.districtId ?? d?.district?.id ?? undefined
    const villageId = d?.villageId ?? d?.villageObj?.id ?? (typeof d?.village === 'object' ? d?.village?.id : undefined)

    const governorateName = d?.governorate?.name ?? d?.governorateName ?? ''
    const districtName = d?.district?.name ?? d?.districtName ?? ''
    const villageName =
        (typeof d?.village === 'object' ? d?.village?.name : undefined) ??
        d?.villageName ??
        ''

    const region = typeof d?.region === 'string' ? d.region : ''
    const village = typeof d?.village === 'string' ? d.village : ''
    const street = typeof d?.street === 'string' ? d.street : ''
    const landmark = typeof d?.landmark === 'string' ? d.landmark : ''

    const latitude = d?.latitude ?? undefined
    const longitude = d?.longitude ?? undefined

    const parts = [
        governorateName || region,
        districtName,
        villageName || village,
        street && street !== '—' ? street : '',
    ].filter(Boolean)

    if (parts.length === 0 && user?.location) {
        parts.push(String(user.location))
    }

    return {
        governorateId,
        districtId,
        villageId,
        governorateName,
        districtName,
        villageName,
        region,
        village,
        street,
        landmark,
        latitude,
        longitude,
        parts,
        label: parts.join(' . '),
    }
}

/**
 * Normalize car detail fields from legacy (`company`, `model`, `carClass`)
 * and v4.0 (`brandId`, `modelId`, `bodyType`, `fuelType`, `usedPartsDetails`).
 *
 * @param {Record<string, any> | null | undefined} car
 */
export const normalizeCarDetails = (car) => {
    if (!car || typeof car !== 'object') {
        return {
            brandId: undefined,
            modelId: undefined,
            company: '',
            model: '',
            bodyType: '',
            carClass: '',
            fuelType: undefined,
            year: undefined,
            odometer: undefined,
            registrationType: undefined,
            transmission: undefined,
            mechanicalCondition: undefined,
            usedPartsDetails: '',
            parts: [],
        }
    }

    const brandName = typeof car.brand === 'object' ? car.brand?.name : undefined
    const modelObjName = typeof car.model === 'object' ? car.model?.name : undefined
    const company = brandName || (typeof car.company === 'string' ? car.company : '')
    const model =
        modelObjName ||
        car.modelName ||
        (typeof car.model === 'string' ? car.model : '')

    const bodyType = car.bodyType ?? car.carClass ?? ''

    return {
        brandId: car.brandId ?? car.brand?.id ?? undefined,
        modelId: car.modelId ?? (typeof car.model === 'object' ? car.model?.id : undefined) ?? undefined,
        company,
        model,
        bodyType,
        carClass: car.carClass ?? bodyType,
        fuelType: car.fuelType ?? undefined,
        year: car.year ?? undefined,
        odometer: car.odometer ?? undefined,
        registrationType: car.registrationType ?? undefined,
        transmission: car.transmission ?? undefined,
        mechanicalCondition: car.mechanicalCondition ?? undefined,
        usedPartsDetails: car.usedPartsDetails ?? '',
        parts: Array.isArray(car.parts) ? car.parts : [],
    }
}

/**
 * Normalize real estate detail fields from legacy (`floors`) and v4.0
 * (`floorNumber`, `totalFloors`).
 *
 * @param {Record<string, any> | null | undefined} re
 */
export const normalizeRealEstateDetails = (re) => {
    if (!re || typeof re !== 'object') {
        return {
            subCategoryId: undefined,
            ownershipId: undefined,
            ownershipName: '',
            areaResidential: undefined,
            areaLand: undefined,
            areaSqm: 0,
            rooms: undefined,
            floorNumber: undefined,
            totalFloors: undefined,
            floors: undefined,
            floorLabel: '',
        }
    }

    const floorNumber = re.floorNumber ?? undefined
    const totalFloors = re.totalFloors ?? undefined
    const floors = re.floors ?? undefined

    let floorLabel = ''
    if (floorNumber != null) {
        floorLabel = `طابق ${floorNumber}`
    } else if (totalFloors != null) {
        floorLabel = `${totalFloors} طوابق`
    } else if (floors != null) {
        floorLabel = `طابق ${floors}`
    }

    return {
        subCategoryId: re.subCategoryId ?? undefined,
        ownershipId: re.ownershipId ?? undefined,
        ownershipName: re.ownership?.name ?? '',
        areaResidential: re.areaResidential ?? undefined,
        areaLand: re.areaLand ?? undefined,
        areaSqm: re.areaResidential ?? re.areaLand ?? 0,
        rooms: re.rooms ?? undefined,
        floorNumber,
        totalFloors,
        floors,
        floorLabel,
    }
}

/**
 * Verified listing status permissions:
 * - Edit: allowed for `approved` and `rejected`
 * - Delete: allowed for `pending` and `approved`
 * - Resubmit: allowed for `rejected`
 */
export const canEditListing = (status) =>
    status === 'approved' || status === 'rejected'

export const canDeleteListing = (status) =>
    status === 'pending' || status === 'approved'

export const canResubmitListing = (status) => status === 'rejected'
