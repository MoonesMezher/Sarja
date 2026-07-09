export const ROUTES = {
    home: '/',
    cars: '/cars',
    carDetail: '/cars/:id',
    createCar: '/cars/new',
    realEstate: '/real-estate',
    realEstateDetail: '/real-estate/:id',
    createRealEstate: '/real-estate/new',
    login: '/login',
    signup: '/signup',
    dashboard: '/dashboard',
    notifications: '/dashboard/notifications',
    admin: '/admin',
    adminNotifications: '/admin/notifications',
    adminRequests: '/admin/requests',
    adminActive: '/admin/active',
    adminFeatured: '/admin/featured',
    adminArchived: '/admin/archived',
    notFound: '/not-found',
}

/** @param {string} pattern @param {Record<string, string>} params */
export const buildPath = (pattern, params = {}) =>
    Object.entries(params).reduce(
        (path, [key, value]) => path.replace(`:${key}`, value),
        pattern,
    )

export const carDetailPath = (id) => buildPath(ROUTES.carDetail, { id })
export const realEstateDetailPath = (id) => buildPath(ROUTES.realEstateDetail, { id })
