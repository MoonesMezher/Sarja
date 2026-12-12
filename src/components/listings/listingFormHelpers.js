import {
    FUEL_TYPE_LABELS,
    MECHANICAL_LABELS,
    REGISTRATION_LABELS,
    TRANSMISSION_LABELS,
    buildPricePayload,
    flattenCategories,
} from '../../utils/listingMappers.js'

export const CURRENCY_OPTIONS = [
    { value: 'Dollar', label: 'دولار ($)' },
    { value: 'lira', label: 'ليرة سورية (ل.س)' },
]

export const FUEL_TYPE_OPTIONS = Object.entries(FUEL_TYPE_LABELS).map(([value, label]) => ({
    value,
    label,
}))

export const TRANSMISSION_OPTIONS = Object.entries(TRANSMISSION_LABELS).map(([value, label]) => ({
    value,
    label,
}))

export const REGISTRATION_OPTIONS = Object.entries(REGISTRATION_LABELS).map(([value, label]) => ({
    value,
    label,
}))

export const MECHANICAL_OPTIONS = Object.entries(MECHANICAL_LABELS).map(([value, label]) => ({
    value,
    label,
}))

/**
 * Determine which real-estate area/floor fields apply based on selected category name.
 * @param {Array<Record<string, any>>} categories
 * @param {string} categoryId
 * @returns {'land' | 'villa' | 'unit'}
 */
export const resolveRealEstateFloorMode = (categories, categoryId) => {
    if (!categoryId) return 'unit'
    const node = flattenCategories(categories).find((c) => c.id === categoryId)
    const name = String(node?.name ?? '').toLowerCase()
    if (/(land|agricult|farm|barren|planted|reclaimed|أرض|زراع|مزرع)/.test(name)) {
        return 'land'
    }
    if (/(villa|house|building|chalet|فيلا|منزل|مبنى|شاليه)/.test(name)) {
        return 'villa'
    }
    return 'unit'
}

/**
 * Build v4.0 create/update listing payload while preserving legacy fields when editing.
 */
export const buildListingPayload = ({
    kind,
    form,
    listingType,
    categoryId,
    subCategoryId,
    ownershipId,
    floorMode,
    legacyRaw,
}) => {
    const price = buildPricePayload(form.price, form.currency)
    const govId = form.governorateId ? Number(form.governorateId) : undefined
    const distId = form.districtId ? Number(form.districtId) : undefined
    const vilId = form.villageId ? Number(form.villageId) : undefined

    if (kind === 'car') {
        const titleParts = String(form.title || '').trim().split(/\s+/).filter(Boolean)
        const mech = form.mechanicalCondition || legacyRaw?.carDetail?.mechanicalCondition || 'clean'
        const usedParts =
            mech === 'used_parts' ? String(form.usedPartsDetails || '').trim() || undefined : undefined

        return {
            title: form.title,
            description: form.description || form.title,
            ...(price ? { price } : {}),
            listingType,
            categoryId,
            carDetail: {
                company: form.company || titleParts[0] || legacyRaw?.carDetail?.company || 'غير محدد',
                model:
                    form.model ||
                    titleParts.slice(1).join(' ') ||
                    titleParts[0] ||
                    legacyRaw?.carDetail?.model ||
                    'غير محدد',
                ...(form.brandId ? { brandId: form.brandId } : {}),
                ...(form.modelId ? { modelId: form.modelId } : {}),
                ...(form.bodyType ? { bodyType: form.bodyType } : {}),
                ...(form.fuelType ? { fuelType: form.fuelType } : {}),
                year: Number(form.year) || legacyRaw?.carDetail?.year || new Date().getFullYear(),
                odometer:
                    form.odometer !== '' && form.odometer != null
                        ? Number(form.odometer)
                        : (legacyRaw?.carDetail?.odometer ?? 0),
                registrationType:
                    form.registrationType || legacyRaw?.carDetail?.registrationType || 'old',
                transmission: form.transmission || legacyRaw?.carDetail?.transmission || 'automatic',
                mechanicalCondition: mech,
                ...(usedParts ? { usedPartsDetails: usedParts } : {}),
                ...(govId ? { governorateId: govId } : {}),
                ...(distId ? { districtId: distId } : {}),
                ...(vilId ? { villageId: vilId } : {}),
                ...(form.landmark ? { landmark: form.landmark } : {}),
            },
        }
    }

    const areaResidentialNum = form.areaResidential ? Number(form.areaResidential) : undefined
    const areaLandNum = form.areaLand ? Number(form.areaLand) : undefined
    const floorNumberNum =
        floorMode === 'unit' && form.floorNumber !== '' && form.floorNumber != null
            ? Number(form.floorNumber)
            : undefined
    const totalFloorsNum =
        floorMode === 'villa' && form.totalFloors !== '' && form.totalFloors != null
            ? Number(form.totalFloors)
            : undefined
    const roomsNum =
        floorMode !== 'land' && form.rooms !== '' && form.rooms != null
            ? Number(form.rooms)
            : undefined

    const legacyRe = legacyRaw?.realEstateDetail

    return {
        title: form.title,
        description: form.description || form.title,
        ...(price ? { price } : {}),
        listingType,
        categoryId,
        realEstateDetail: {
            subCategoryId,
            ownershipId,
            ...(areaResidentialNum ? { areaResidential: areaResidentialNum } : {}),
            ...(areaLandNum ? { areaLand: areaLandNum } : {}),
            ...(floorNumberNum != null ? { floorNumber: floorNumberNum } : {}),
            ...(totalFloorsNum != null ? { totalFloors: totalFloorsNum } : {}),
            ...(roomsNum != null ? { rooms: roomsNum } : {}),
            ...(govId ? { governorateId: govId } : {}),
            ...(distId ? { districtId: distId } : {}),
            ...(vilId ? { villageId: vilId } : {}),
            ...(form.landmark ? { landmark: form.landmark } : {}),
            ...(form.street ? { street: form.street } : {}),
            ...(!govId && legacyRe?.region ? { region: legacyRe.region } : {}),
            ...(!vilId && legacyRe?.village ? { village: legacyRe.village } : {}),
            ...(floorNumberNum == null && totalFloorsNum == null && legacyRe?.floors != null
                ? { floors: legacyRe.floors }
                : {}),
        },
    }
}
