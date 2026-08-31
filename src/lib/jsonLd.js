import { SITE, absoluteUrl, absoluteImageUrl } from '@/constants/seo'

/** @param {string | string[] | undefined} images */
const normalizeImages = (images) => {
    if (!images) return undefined
    const list = (Array.isArray(images) ? images : [images])
        .filter(Boolean)
        .map((src) => absoluteImageUrl(src))
    return list.length ? list : undefined
}

/** @returns {object} Organization schema */
export const buildOrganizationSchema = () => ({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    url: SITE.url,
    logo: absoluteUrl('/logo.svg'),

    description: SITE.defaultDescription,
    inLanguage: SITE.language,
})

/** @returns {object} WebSite schema with SearchAction */
export const buildWebSiteSchema = () => ({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: SITE.url,
    inLanguage: SITE.language,
    potentialAction: {
        '@type': 'SearchAction',
        target: {
            '@type': 'EntryPoint',
            urlTemplate: `${absoluteUrl('/search')}?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
    },
})

/**
 * Product + Vehicle schema for car listings.
 * @param {Partial<import('@/types').CarListing> & { id: string, title: string, price: number }} listing
 */
export const buildCarListingSchema = (listing) => {
    const images = normalizeImages(
        listing.images?.length ? listing.images : listing.image ? [listing.image] : undefined,
    )

    return {
        '@context': 'https://schema.org',
        '@type': ['Product', 'Vehicle'],
        name: listing.title,
        description: listing.description ?? listing.title,
        url: absoluteUrl(`/cars/${listing.id}`),
        image: images,
        brand: listing.manufacturer
            ? { '@type': 'Brand', name: listing.manufacturer }
            : undefined,
        model: listing.model || undefined,
        vehicleModelDate: listing.year ? String(listing.year) : undefined,
        mileageFromOdometer:
            listing.odometer != null
                ? {
                      '@type': 'QuantitativeValue',
                      value: listing.odometer,
                      unitCode: 'KMT',
                  }
                : undefined,
        offers: {
            '@type': 'Offer',
            price: listing.price,
            priceCurrency: 'SYP',
            availability: 'https://schema.org/InStock',
            url: absoluteUrl(`/cars/${listing.id}`),
        },
        additionalProperty: [
            listing.manufacturer && {
                '@type': 'PropertyValue',
                name: 'الشركة المصنعة',
                value: listing.manufacturer,
            },
            listing.model && { '@type': 'PropertyValue', name: 'الموديل', value: listing.model },
            listing.year && {
                '@type': 'PropertyValue',
                name: 'سنة الصنع',
                value: String(listing.year),
            },
            listing.mileage && {
                '@type': 'PropertyValue',
                name: 'المسافة المقطوعة',
                value: String(listing.mileage),
            },
            listing.transmission && {
                '@type': 'PropertyValue',
                name: 'ناقل السرعة',
                value: listing.transmission,
            },
            listing.location &&
                listing.location !== '—' && {
                    '@type': 'PropertyValue',
                    name: 'الموقع',
                    value: listing.location,
                },
        ].filter(Boolean),
    }
}

/**
 * RealEstateListing schema for property listings.
 * @param {Partial<import('@/types').RealEstateListing> & { id: string, title: string, price: number }} listing
 */
export const buildRealEstateListingSchema = (listing) => {
    const images = normalizeImages(
        listing.images?.length ? listing.images : listing.image ? [listing.image] : undefined,
    )

    return {
        '@context': 'https://schema.org',
        '@type': 'RealEstateListing',
        name: listing.title,
        description: listing.description ?? listing.title,
        url: absoluteUrl(`/real-estate/${listing.id}`),
        image: images,
        datePosted: listing.createdAt || undefined,
        offers: {
            '@type': 'Offer',
            price: listing.price,
            priceCurrency: 'SYP',
            availability: 'https://schema.org/InStock',
            url: absoluteUrl(`/real-estate/${listing.id}`),
        },
        address:
            listing.location && listing.location !== '—'
                ? {
                      '@type': 'PostalAddress',
                      addressLocality: listing.location,
                      addressCountry: 'SY',
                  }
                : undefined,
    }
}

export { buildOrganizationSchema as organizationSchema }
export { buildWebSiteSchema as webSiteSchema }
export { buildCarListingSchema as carListingSchema }
export { buildRealEstateListingSchema as realEstateListingSchema }
