const AR_LOCALE = 'ar-SY'
/** Keep Arabic locale for words/layout; force Western digits 0-9. */
const LATN = { numberingSystem: 'latn' }

/** @param {number} value @param {Intl.NumberFormatOptions} [options] */
export const formatNumber = (value, options = {}) =>
    new Intl.NumberFormat(AR_LOCALE, { ...options, ...LATN }).format(value)

/** @param {number} amount @param {string} [currency='SYP'] */
export const formatPrice = (amount, currency = 'SYP') =>
    new Intl.NumberFormat(AR_LOCALE, {
        style: 'currency',
        currency,
        maximumFractionDigits: 0,
        ...LATN,
    }).format(amount)

/** @param {string | Date} date @param {Intl.DateTimeFormatOptions} [options] */
export const formatDate = (date, options = { dateStyle: 'medium' }) =>
    new Intl.DateTimeFormat(AR_LOCALE, { ...options, ...LATN }).format(new Date(date))

/** @param {string | Date} date */
export const formatDateTime = (date) =>
    new Intl.DateTimeFormat(AR_LOCALE, {
        dateStyle: 'medium',
        timeStyle: 'short',
        ...LATN,
    }).format(new Date(date))

export { formatRelativeTime } from './formatRelativeTime'
export * from './listingFilters'
export * from './listingMappers'
export { hasDisplayValue } from './hasDisplayValue'
export { getApiErrorMessage } from './apiErrors'
export { cleanQueryParams } from './queryParams'

/** @param {string} phone */
export const whatsAppLink = (phone, message = '') => {
    const digits = String(phone || '').replace(/\D/g, '')
    const text = message ? `?text=${encodeURIComponent(message)}` : ''
    return `https://wa.me/${digits}${text}`
}

/** @param {string} phone */
export const phoneTelHref = (phone) => {
    const digits = String(phone || '').replace(/\D/g, '')
    return digits ? `tel:+${digits}` : undefined
}
