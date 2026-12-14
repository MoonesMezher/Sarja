export const ROUTES = {
    home: '/',
    search: '/search',
    cars: '/cars',
    carDetail: '/cars/:id',
    createCar: '/cars/new',
    editCar: '/cars/:id/edit',
    realEstate: '/real-estate',
    realEstateDetail: '/real-estate/:id',
    createRealEstate: '/real-estate/new',
    editRealEstate: '/real-estate/:id/edit',
    login: '/login',
    signup: '/signup',
    forgotPassword: '/forgot-password',
    dashboard: '/dashboard',
    profile: '/dashboard/profile',
    admin: '/admin',
    adminRequests: '/admin/requests',
    adminActive: '/admin/active',
    adminFeatured: '/admin/featured',
    adminArchived: '/admin/archived',
    adminUsers: '/admin/users',
    adminReviews: '/admin/reviews',
    adminCars: '/admin/cars',
    adminCategories: '/admin/categories',
    adminLoyalty: '/admin/loyalty',
    loyalty: '/loyalty',
    loyaltyWorker: '/loyalty/worker',
    privacyPolicy: '/privacy-policy',
    notFound: '/not-found',
}

/** @param {string} [query] */
export const searchPath = (query = '') => {
    const q = String(query ?? '').trim()
    return q ? `${ROUTES.search}?q=${encodeURIComponent(q)}` : ROUTES.search
}

/** @param {string} pattern @param {Record<string, string>} params */
export const buildPath = (pattern, params = {}) =>
    Object.entries(params).reduce(
        (path, [key, value]) => path.replace(`:${key}`, value),
        pattern,
    )

export const carDetailPath = (id) => buildPath(ROUTES.carDetail, { id })
export const realEstateDetailPath = (id) => buildPath(ROUTES.realEstateDetail, { id })
export const editCarPath = (id) => buildPath(ROUTES.editCar, { id })
export const editRealEstatePath = (id) => buildPath(ROUTES.editRealEstate, { id })

/**
 * Detail path for a listing by kind (`car` vs `real-estate` / `real_estate`).
 * @param {'car' | 'real-estate' | 'real_estate' | { kind?: string, id?: string }} kindOrListing
 * @param {string} [id]
 */
export const listingDetailPath = (kindOrListing, id) => {
    if (kindOrListing && typeof kindOrListing === 'object') {
        const kind = kindOrListing.kind
        const listingId = id ?? kindOrListing.id
        return kind === 'car' ? carDetailPath(listingId) : realEstateDetailPath(listingId)
    }
    return kindOrListing === 'car' ? carDetailPath(id) : realEstateDetailPath(id)
}

/**
 * Edit path for a listing by kind.
 * @param {'car' | 'real-estate' | 'real_estate' | { kind?: string, id?: string }} kindOrListing
 * @param {string} [id]
 */
export const listingEditPath = (kindOrListing, id) => {
    if (kindOrListing && typeof kindOrListing === 'object') {
        const kind = kindOrListing.kind
        const listingId = id ?? kindOrListing.id
        return kind === 'car' ? editCarPath(listingId) : editRealEstatePath(listingId)
    }
    return kindOrListing === 'car' ? editCarPath(id) : editRealEstatePath(id)
}
