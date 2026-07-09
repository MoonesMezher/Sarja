/** @typedef {import('@/constants/filters').SortOption} SortOption */

/**
 * @param {number} price
 * @param {string} range
 */
export const matchesPriceRange = (price, range) => {
    if (!range) return true
    if (range === 'under10k') return price < 10000
    if (range === '10k-30k') return price >= 10000 && price <= 30000
    if (range === 'over30k') return price > 30000
    return true
}

/**
 * @param {number} areaSqm
 * @param {string} range
 */
export const matchesAreaRange = (areaSqm, range) => {
    if (!range || !areaSqm) return !range
    if (range === 'under100') return areaSqm < 100
    if (range === '100-200') return areaSqm >= 100 && areaSqm <= 200
    if (range === 'over200') return areaSqm > 200
    return true
}

/**
 * @param {{ transmission?: string, specs?: string }} car
 * @param {string} transmission
 */
export const matchesTransmission = (car, transmission) => {
    if (!transmission) return true
    const text = `${car.transmission ?? ''} ${car.specs ?? ''}`
    if (transmission === 'automatic') return /أ?وت?وماتيك|automatic/i.test(text)
    if (transmission === 'manual') return /يدوي|manual/i.test(text)
    return true
}

/**
 * @param {Array<{ category?: string, manufacturer?: string, price?: number, transmission?: string, specs?: string, bodyType?: string }>} cars
 * @param {ReturnType<import('@/constants/filters').createDefaultCarFilters>} filters
 */
export const filterCars = (cars, filters) =>
    cars.filter((car) => {
        if (filters.offerType && car.category !== filters.offerType) return false
        if (filters.manufacturer && car.manufacturer !== filters.manufacturer) return false
        if (filters.transmission && !matchesTransmission(car, filters.transmission)) return false
        if (filters.bodyType && car.bodyType !== filters.bodyType) return false
        if (filters.priceRange && !matchesPriceRange(car.price ?? 0, filters.priceRange)) return false
        return true
    })

/**
 * @param {Array<{ category?: string, propertyType?: string, areaSqm?: number, price?: number }>} properties
 * @param {ReturnType<import('@/constants/filters').createDefaultRealEstateFilters>} filters
 */
export const filterProperties = (properties, filters) =>
    properties.filter((property) => {
        if (filters.offerType && property.category !== filters.offerType) return false
        if (filters.propertyType && property.propertyType !== filters.propertyType) return false
        if (filters.priceRange && !matchesPriceRange(property.price ?? 0, filters.priceRange)) return false
        if (filters.areaRange && !matchesAreaRange(property.areaSqm ?? 0, filters.areaRange)) return false
        return true
    })

/**
 * @template {{ price?: number, createdAt?: string, id?: string }} T
 * @param {T[]} items
 * @param {SortOption} sortBy
 */
export const sortListings = (items, sortBy) => {
    const sorted = [...items]
    if (sortBy === 'price-asc') {
        return sorted.sort((a, b) => (a.price ?? 0) - (b.price ?? 0))
    }
    if (sortBy === 'price-desc') {
        return sorted.sort((a, b) => (b.price ?? 0) - (a.price ?? 0))
    }
    return sorted.sort((a, b) => {
        const dateA = a.createdAt ? Date.parse(a.createdAt) : 0
        const dateB = b.createdAt ? Date.parse(b.createdAt) : 0
        if (dateA !== dateB) return dateB - dateA
        return String(b.id).localeCompare(String(a.id))
    })
}

/**
 * @param {Record<string, string>} filters
 */
export const hasActiveFilters = (filters) => Object.values(filters).some(Boolean)
