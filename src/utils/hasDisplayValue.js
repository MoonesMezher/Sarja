/** Placeholder dashes sometimes used for missing data */
const EMPTY_PLACEHOLDERS = new Set(['—', '–', '−', '-', 'ـ'])

/**
 * True when a listing field should be rendered on detail pages.
 * Empty: null, undefined, '', whitespace-only, or placeholder dashes.
 * @param {unknown} value
 */
export const hasDisplayValue = (value) => {
    if (value == null) return false
    if (typeof value === 'number') return !Number.isNaN(value)
    if (typeof value === 'boolean') return true
    const text = String(value).trim()
    if (!text) return false
    return !EMPTY_PLACEHOLDERS.has(text)
}
