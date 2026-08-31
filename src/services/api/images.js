import apiClient, { unwrap } from './client'

/**
 * Upload images — multipart field `images` (up to 20).
 * @param {string} listingId
 * @param {File[] | FileList} files
 */
export const uploadListingImages = async (listingId, files) => {
    const formData = new FormData()
    const list = Array.from(files)
    list.forEach((file) => formData.append('images', file))
    const data = unwrap(await apiClient.post(`/listings/${listingId}/images`, formData))
    return data
}

/**
 * Replace selected images — multipart `imageIds` + `images`.
 * @param {string} listingId
 * @param {{ imageIds: string[], files: File[] | FileList }} opts
 */
export const replaceListingImages = async (listingId, { imageIds, files }) => {
    const formData = new FormData()
    ;(imageIds ?? []).forEach((id) => formData.append('imageIds', id))
    Array.from(files ?? []).forEach((file) => formData.append('images', file))
    const data = unwrap(await apiClient.patch(`/listings/${listingId}/images`, formData))
    return data
}

/** @param {string} listingId @param {string} imageId */
export const deleteListingImage = async (listingId, imageId) => {
    const data = unwrap(await apiClient.delete(`/listings/${listingId}/images/${imageId}`))
    return data
}
