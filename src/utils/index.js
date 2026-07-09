const AR_LOCALE = 'ar-SY'

/** @param {number} value @param {Intl.NumberFormatOptions} [options] */
export const formatNumber = (value, options = {}) =>
    new Intl.NumberFormat(AR_LOCALE, options).format(value)

/** @param {number} amount @param {string} [currency='SYP'] */
export const formatPrice = (amount, currency = 'SYP') =>
    new Intl.NumberFormat(AR_LOCALE, {
        style: 'currency',
        currency,
        maximumFractionDigits: 0,
    }).format(amount)

/** @param {string | Date} date @param {Intl.DateTimeFormatOptions} [options] */
export const formatDate = (date, options = { dateStyle: 'medium' }) =>
    new Intl.DateTimeFormat(AR_LOCALE, options).format(new Date(date))

/** @param {string | Date} date */
export const formatDateTime = (date) =>
    new Intl.DateTimeFormat(AR_LOCALE, {
        dateStyle: 'medium',
        timeStyle: 'short',
    }).format(new Date(date))

export { formatRelativeTime } from './formatRelativeTime'

/** @param {string} phone */
export const whatsAppLink = (phone, message = '') => {
    const digits = phone.replace(/\D/g, '')
    const text = message ? `?text=${encodeURIComponent(message)}` : ''
    return `https://wa.me/${digits}${text}`
}
