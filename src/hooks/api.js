import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as authApi from '@/services/api/auth'
import * as listingsApi from '@/services/api/listings'
import * as categoriesApi from '@/services/api/categories'
import * as ownershipApi from '@/services/api/ownership'
import * as imagesApi from '@/services/api/images'
import * as reviewsApi from '@/services/api/reviews'
import * as adminListingsApi from '@/services/api/adminListings'
import * as adminUsersApi from '@/services/api/adminUsers'
import * as adminReviewsApi from '@/services/api/adminReviews'
import * as carsApi from '@/services/api/cars'
import * as locationsApi from '@/services/api/locations'
import { queryKeys } from '@/lib/query-keys'
import { mapListingToCard, mapUser } from '@/utils/listingMappers'

const mapListingsPayload = (data) => {
    const listings = (data?.listings ?? []).map(mapListingToCard).filter(Boolean)
    return { listings, pagination: data?.pagination ?? null, raw: data }
}

/** Profile / me */
export const useMe = (options = {}) =>
    useQuery({
        queryKey: queryKeys.me,
        queryFn: async () => {
            const data = await authApi.getProfile()
            return mapUser(data?.user ?? data)
        },
        retry: false,
        ...options,
    })

export const useAdminDashboardStats = (options = {}) =>
    useQuery({
        queryKey: queryKeys.adminDashboardStats,
        queryFn: () => authApi.getAdminDashboardStats(),
        staleTime: 30_000,
        ...options,
    })

/** Public listings with filters (general endpoint) */
export const useListings = (params = {}, options = {}) =>
    useQuery({
        queryKey: queryKeys.listings(params),
        queryFn: async () => mapListingsPayload(await listingsApi.getListings(params)),
        ...options,
    })

/** Preferred: GET /listings/cars */
export const useCarListings = (params = {}, options = {}) =>
    useQuery({
        queryKey: queryKeys.carListings(params),
        queryFn: async () => mapListingsPayload(await listingsApi.getCarListings(params)),
        ...options,
    })

/** Preferred: GET /listings/real-estate */
export const useRealEstateListings = (params = {}, options = {}) =>
    useQuery({
        queryKey: queryKeys.realEstateListings(params),
        queryFn: async () =>
            mapListingsPayload(await listingsApi.getRealEstateListings(params)),
        ...options,
    })

export const useFeaturedListings = (params = {}, options = {}) =>
    useListings({ ...params, isFeatured: true, limit: params.limit ?? 8 }, options)

export const useFeaturedCarListings = (params = {}, options = {}) =>
    useCarListings({ ...params, isFeatured: true, limit: params.limit ?? 8 }, options)

export const useFeaturedRealEstateListings = (params = {}, options = {}) =>
    useRealEstateListings({ ...params, isFeatured: true, limit: params.limit ?? 8 }, options)

export const useListing = (id, options = {}) =>
    useQuery({
        queryKey: queryKeys.listing(id),
        queryFn: async () => {
            const data = await listingsApi.getListingById(id)
            const listing = data?.listing ?? data
            return mapListingToCard(listing)
        },
        enabled: Boolean(id),
        ...options,
    })

export const useMyListings = (options = {}) =>
    useQuery({
        queryKey: queryKeys.myListings,
        queryFn: async () => {
            const data = await listingsApi.getMyListings()
            const listings = (data?.listings ?? data ?? []).map(mapListingToCard).filter(Boolean)
            return listings
        },
        ...options,
    })

/** Returns the category tree roots from GET /categories (`data.categories`). */
export const useCategories = (options = {}) =>
    useQuery({
        queryKey: queryKeys.categories,
        queryFn: async () => {
            const data = await categoriesApi.getCategories()
            const roots = data?.categories ?? data ?? []
            return Array.isArray(roots) ? roots : []
        },
        staleTime: 5 * 60_000,
        ...options,
    })

export const useOwnershipStatuses = (options = {}) =>
    useQuery({
        queryKey: queryKeys.ownershipStatuses,
        queryFn: async () => {
            const data = await ownershipApi.getOwnershipStatuses()
            return data?.statuses ?? data ?? []
        },
        staleTime: 5 * 60_000,
        ...options,
    })

export const useListingReviews = (listingId, options = {}) =>
    useQuery({
        queryKey: queryKeys.listingReviews(listingId),
        queryFn: async () => {
            const data = await reviewsApi.getListingReviews(listingId)
            return data?.reviews ?? data ?? []
        },
        enabled: Boolean(listingId),
        ...options,
    })

/**
 * Admin listings — prefers typed endpoints (`/admin/listings/cars` + `/real-estate`)
 * unless `params.endpoint === 'general'` (uses GET /admin/listings).
 */
export const useAdminListings = (params = {}, options = {}) =>
    useQuery({
        queryKey: queryKeys.adminListings(params),
        queryFn: async () => {
            const { endpoint, ...rest } = params
            const data =
                endpoint === 'general'
                    ? await adminListingsApi.getAdminListings(rest)
                    : await adminListingsApi.getAdminListingsByType(rest)
            const listings = (data?.listings ?? []).map(mapListingToCard).filter(Boolean)
            return { listings, raw: data }
        },
        ...options,
    })

export const useAdminCarListings = (params = {}, options = {}) =>
    useAdminListings({ ...params, kind: 'car' }, options)

export const useAdminRealEstateListings = (params = {}, options = {}) =>
    useAdminListings({ ...params, kind: 'real_estate' }, options)

export const useAdminUsers = (params = {}, options = {}) =>
    useQuery({
        queryKey: queryKeys.adminUsers(params),
        queryFn: async () => {
            const data = await adminUsersApi.getAdminUsers(params)
            return data?.users ?? data ?? []
        },
        ...options,
    })

export const usePendingAdminReviews = (options = {}) =>
    useQuery({
        queryKey: queryKeys.adminPendingReviews,
        queryFn: async () => {
            const data = await adminReviewsApi.getPendingAdminReviews()
            return data?.reviews ?? data ?? []
        },
        ...options,
    })

const invalidateListingQueries = (qc) => {
    qc.invalidateQueries({ queryKey: ['listings'] })
    qc.invalidateQueries({ queryKey: ['carListings'] })
    qc.invalidateQueries({ queryKey: ['realEstateListings'] })
    qc.invalidateQueries({ queryKey: ['featuredListings'] })
    qc.invalidateQueries({ queryKey: ['myListings'] })
    qc.invalidateQueries({ queryKey: ['adminListings'] })
    qc.invalidateQueries({ queryKey: ['listing'] })
    qc.invalidateQueries({ queryKey: ['adminDashboardStats'] })
}

const invalidateReviewQueries = (qc, listingId) => {
    if (listingId) qc.invalidateQueries({ queryKey: queryKeys.listingReviews(listingId) })
    qc.invalidateQueries({ queryKey: queryKeys.adminPendingReviews })
}

export const useCreateListingMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: (input) => {
            if (input && typeof input === 'object' && 'payload' in input) {
                return listingsApi.createListing(input.payload, input.files ?? [])
            }
            return listingsApi.createListing(input, [])
        },
        onSuccess: () => invalidateListingQueries(qc),
    })
}

export const useUpdateListingMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: ({ id, payload }) => listingsApi.updateListing(id, payload),
        onSuccess: () => invalidateListingQueries(qc),
    })
}

export const useDeleteListingMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: listingsApi.deleteListing,
        onSuccess: () => invalidateListingQueries(qc),
    })
}

export const useUploadImagesMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: ({ listingId, files }) => imagesApi.uploadListingImages(listingId, files),
        onSuccess: () => invalidateListingQueries(qc),
    })
}

export const useReplaceImagesMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: ({ listingId, imageIds, files }) =>
            imagesApi.replaceListingImages(listingId, { imageIds, files }),
        onSuccess: () => invalidateListingQueries(qc),
    })
}

export const useDeleteImageMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: ({ listingId, imageId }) =>
            imagesApi.deleteListingImage(listingId, imageId),
        onSuccess: () => invalidateListingQueries(qc),
    })
}

export const useApproveListingMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: adminListingsApi.approveListing,
        onSuccess: () => invalidateListingQueries(qc),
    })
}

export const useRejectListingMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: (id) => adminListingsApi.rejectListing(id),
        onSuccess: () => invalidateListingQueries(qc),
    })
}

export const useArchiveListingMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: adminListingsApi.archiveListing,
        onSuccess: () => invalidateListingQueries(qc),
    })
}

export const useRestoreListingMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: adminListingsApi.restoreListing,
        onSuccess: () => invalidateListingQueries(qc),
    })
}

export const useToggleFeaturedMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: adminListingsApi.toggleFeatured,
        onSuccess: () => invalidateListingQueries(qc),
    })
}

export const useAdminDeleteListingMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: adminListingsApi.adminDeleteListing,
        onSuccess: () => invalidateListingQueries(qc),
    })
}

export const useSubmitListingMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: listingsApi.submitListing,
        onSuccess: () => invalidateListingQueries(qc),
    })
}

export const useUpdateProfileMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: authApi.updateProfile,
        onSuccess: (data) => {
            const mapped = mapUser(data?.user ?? data)
            if (mapped) qc.setQueryData(queryKeys.me, mapped)
        },
    })
}

export const useChangePasswordMutation = () =>
    useMutation({
        mutationFn: authApi.changePassword,
    })

export const useDeleteAccountMutation = () =>
    useMutation({
        mutationFn: authApi.deleteAccount,
    })

export const useUpdateUserStatusMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: ({ id, status }) => adminUsersApi.updateUserStatus(id, { status }),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['adminUsers'] })
        },
    })
}

export const useCreateReviewMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: ({ listingId, rating, comment }) =>
            reviewsApi.createReview(listingId, { rating, comment }),
        onSuccess: (_data, vars) => invalidateReviewQueries(qc, vars.listingId),
    })
}

export const useUpdateReviewMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: ({ id, listingId: _listingId, rating, comment }) =>
            reviewsApi.updateReview(id, { rating, comment }),
        onSuccess: (_data, vars) => invalidateReviewQueries(qc, vars.listingId),
    })
}

export const useDeleteReviewMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: ({ id }) => reviewsApi.deleteReview(id),
        onSuccess: (_data, vars) => invalidateReviewQueries(qc, vars.listingId),
    })
}

export const useUpdateAdminReviewStatusMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: ({ id, status }) => adminReviewsApi.updateAdminReviewStatus(id, { status }),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: queryKeys.adminPendingReviews })
        },
    })
}

export const useAdminCreateReviewMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: adminReviewsApi.adminCreateReview,
        onSuccess: (_data, vars) => invalidateReviewQueries(qc, vars.listingId),
    })
}

/** Cars reference data */
export const useCarBrands = (options = {}) =>
    useQuery({
        queryKey: queryKeys.carBrands,
        queryFn: () => carsApi.getCarBrands(),
        staleTime: 10 * 60_000,
        ...options,
    })

export const useCarModels = (brandId, bodyType, options = {}) =>
    useQuery({
        queryKey: queryKeys.carModels(brandId, bodyType),
        queryFn: () =>
            carsApi.getCarModelsByBrand(brandId, bodyType ? { bodyType } : {}),
        enabled: Boolean(brandId),
        staleTime: 10 * 60_000,
        ...options,
    })

export const useCarClasses = (options = {}) =>
    useQuery({
        queryKey: queryKeys.carClasses,
        queryFn: () => carsApi.getCarClasses(),
        staleTime: 10 * 60_000,
        ...options,
    })

/** Locations hierarchy */
export const useGovernorates = (params = {}, options = {}) =>
    useQuery({
        queryKey: queryKeys.governorates(params),
        queryFn: () => locationsApi.getGovernorates(params),
        staleTime: 10 * 60_000,
        ...options,
    })

export const useDistricts = (governorateId, params = {}, options = {}) =>
    useQuery({
        queryKey: queryKeys.districts(governorateId, params),
        queryFn: async () => {
            const res = await locationsApi.getDistrictsByGovernorate(governorateId, params)
            return res.districts
        },
        enabled: Boolean(governorateId),
        staleTime: 10 * 60_000,
        ...options,
    })

export const useVillages = (districtId, params = {}, options = {}) =>
    useQuery({
        queryKey: queryKeys.villages(districtId, params),
        queryFn: async () => {
            const res = await locationsApi.getVillagesByDistrict(districtId, params)
            return res.villages
        },
        enabled: Boolean(districtId),
        staleTime: 10 * 60_000,
        ...options,
    })

export const useCreateCarBrandMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: (payload) => carsApi.createCarBrand(payload),
        onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.carBrands }),
    })
}

export const useUpdateCarBrandMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: ({ id, name }) => carsApi.updateCarBrand(id, { name }),
        onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.carBrands }),
    })
}

export const useDeleteCarBrandMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: (id) => carsApi.deleteCarBrand(id),
        onSuccess: (_data, id) => {
            qc.invalidateQueries({ queryKey: queryKeys.carBrands })
            qc.removeQueries({ queryKey: ['carModels', id] })
        },
    })
}

export const useCreateCarModelMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: ({ brandId, name }) => carsApi.createCarModel(brandId, { name }),
        onSuccess: (_data, vars) =>
            qc.invalidateQueries({ queryKey: ['carModels', vars.brandId] }),
    })
}

export const useUpdateCarModelMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: ({ brandId, id, name }) => carsApi.updateCarModel(brandId, id, { name }),
        onSuccess: (_data, vars) =>
            qc.invalidateQueries({ queryKey: ['carModels', vars.brandId] }),
    })
}

export const useDeleteCarModelMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: ({ brandId, id }) => carsApi.deleteCarModel(brandId, id),
        onSuccess: (_data, vars) =>
            qc.invalidateQueries({ queryKey: ['carModels', vars.brandId] }),
    })
}

export const useCreateCategoryMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: (payload) => categoriesApi.createCategory(payload),
        onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.categories }),
    })
}

export const useUpdateCategoryMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: ({ id, name }) => categoriesApi.updateCategory(id, { name }),
        onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.categories }),
    })
}

export const useDeleteCategoryMutation = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: (id) => categoriesApi.deleteCategory(id),
        onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.categories }),
    })
}
