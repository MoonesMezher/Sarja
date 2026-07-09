import { SITE, absoluteUrl } from '@/constants/seo'

/** @returns {object} Organization schema */
export const buildOrganizationSchema = () => ({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    url: SITE.url,
    logo: absoluteUrl('/logo.png'),
    description: SITE.defaultDescription,
})

/** @returns {object} WebSite schema with SearchAction placeholder */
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
            urlTemplate: `${SITE.url}/cars?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
    },
})

/**
 * Vehicle / Product schema for car listings.
 * @param {Partial<import('@/types').CarListing> & { id: string, title: string, price: number }} listing
 */
export const buildCarListingSchema = (listing) => ({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: listing.title,
    description: listing.description ?? listing.title,
    url: absoluteUrl(`/cars/${listing.id}`),
    image: listing.images?.length ? listing.images : undefined,
    offers: {
        '@type': 'Offer',
        price: listing.price,
        priceCurrency: 'SYP',
        availability: 'https://schema.org/InStock',
    },
    additionalProperty: [
        listing.manufacturer && { '@type': 'PropertyValue', name: 'الشركة المصنعة', value: listing.manufacturer },
        listing.model && { '@type': 'PropertyValue', name: 'الموديل', value: listing.model },
        listing.year && { '@type': 'PropertyValue', name: 'سنة الصنع', value: String(listing.year) },
        listing.mileage != null && { '@type': 'PropertyValue', name: 'المسافة المقطوعة', value: `${listing.mileage} كم` },
    ].filter(Boolean),
})

/**
 * RealEstateListing schema for property listings.
 * @param {Partial<import('@/types').RealEstateListing> & { id: string, title: string, price: number }} listing
 */
export const buildRealEstateListingSchema = (listing) => ({
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: listing.title,
    description: listing.description ?? listing.title,
    url: absoluteUrl(`/real-estate/${listing.id}`),
    image: listing.images?.length ? listing.images : undefined,
    offers: {
        '@type': 'Offer',
        price: listing.price,
        priceCurrency: 'SYP',
    },
    address: listing.location
        ? {
              '@type': 'PostalAddress',
              addressLocality: listing.location,
              addressCountry: 'SY',
          }
        : undefined,
})

export { buildOrganizationSchema as organizationSchema }
export { buildWebSiteSchema as webSiteSchema }
export { buildCarListingSchema as carListingSchema }
export { buildRealEstateListingSchema as realEstateListingSchema }
