/** @typedef {'visitor' | 'user' | 'admin'} UserRole */

/** @typedef {'sale' | 'rent' | 'investment'} ListingCategory */

/** @typedef {'commercial' | 'residential' | 'agricultural'} RealEstateType */

/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} fullName
 * @property {string} email
 * @property {string} phone
 * @property {string} address
 * @property {UserRole} role
 */

/**
 * @typedef {Object} ListingBase
 * @property {string} id
 * @property {string} title
 * @property {string} description
 * @property {number} price
 * @property {ListingCategory} category
 * @property {string} location
 * @property {string[]} images
 * @property {'pending' | 'approved' | 'rejected' | 'archived'} status
 * @property {boolean} featured
 * @property {boolean} reserved
 * @property {string} contactPhone
 * @property {string} [whatsapp]
 * @property {string} createdAt
 */

/**
 * @typedef {ListingBase & {
 *   type: 'car',
 *   manufacturer: string,
 *   model: string,
 *   year: number,
 *   mileage: number,
 *   transmission: string,
 *   bodyType: string,
 *   mechanicalCondition: string,
 * }} CarListing
 */

/**
 * @typedef {ListingBase & {
 *   type: 'real-estate',
 *   propertyType: RealEstateType,
 *   subtype: string,
 *   area: number,
 * }} RealEstateListing
 */

/** @typedef {CarListing | RealEstateListing} Listing */

export {}
