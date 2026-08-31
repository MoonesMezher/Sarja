const AR_LOCALE = 'ar-SY'

/** Arabic relative-time words; Western digits 0-9. */
const rtf = new Intl.RelativeTimeFormat(AR_LOCALE, {
    numeric: 'auto',
    numberingSystem: 'latn',
})

/** @type {[Intl.RelativeTimeFormatUnit, number][]} */
const UNITS = [
    ['year', 60 * 60 * 24 * 365],
    ['month', 60 * 60 * 24 * 30],
    ['week', 60 * 60 * 24 * 7],
    ['day', 60 * 60 * 24],
    ['hour', 60 * 60],
    ['minute', 60],
    ['second', 1],
]

/** @param {string | Date} date */
export const formatRelativeTime = (date) => {
    const diffSec = Math.round((new Date(date).getTime() - Date.now()) / 1000)

    for (const [unit, secondsInUnit] of UNITS) {
        const delta = Math.round(diffSec / secondsInUnit)
        if (Math.abs(delta) >= 1 || unit === 'second') {
            return rtf.format(delta, unit)
        }
    }

    return rtf.format(0, 'second')
}
