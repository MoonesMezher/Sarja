import { Helmet } from 'react-helmet-async'
import { JsonLd } from './JsonLd'
import { SITE, absoluteUrl, absoluteImageUrl, truncateMetaDescription } from '@/constants/seo'

/**
 * @param {{
 *   title?: string,
 *   description?: string,
 *   path?: string,
 *   image?: string,
 *   type?: string,
 *   noindex?: boolean,
 *   jsonLd?: object | object[],
 * }} props
 */
export const Seo = ({
    title,
    description = SITE.defaultDescription,
    path = '/',
    image = SITE.defaultOgImage,
    type = 'website',
    noindex = false,
    jsonLd,
}) => {
    const pageTitle = title ? `${title} | ${SITE.name}` : SITE.defaultTitle
    const metaDescription = truncateMetaDescription(description)
    const canonical = absoluteUrl(path)
    const ogImage = absoluteImageUrl(image)

    return (
        <>
            <Helmet htmlAttributes={{ lang: SITE.language, dir: 'rtl' }}>
                <title>{pageTitle}</title>
                <meta name="description" content={metaDescription} />
                <link rel="canonical" href={canonical} />
                <meta
                    name="robots"
                    content={noindex ? 'noindex, nofollow' : 'index, follow'}
                />

                {/* Open Graph */}
                <meta property="og:site_name" content={SITE.name} />
                <meta property="og:locale" content={SITE.locale} />
                <meta property="og:title" content={pageTitle} />
                <meta property="og:description" content={metaDescription} />
                <meta property="og:type" content={type} />
                <meta property="og:url" content={canonical} />
                <meta property="og:image" content={ogImage} />
                <meta property="og:image:alt" content={pageTitle} />

                {/* Twitter */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:site" content={SITE.twitterHandle} />
                <meta name="twitter:title" content={pageTitle} />
                <meta name="twitter:description" content={metaDescription} />
                <meta name="twitter:image" content={ogImage} />
            </Helmet>
            {jsonLd && <JsonLd data={jsonLd} />}
        </>
    )
}
