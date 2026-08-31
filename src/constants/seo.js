/** Site-wide SEO defaults (Arabic-first) */
export const SITE = {
    name: 'سرجة',
    defaultTitle: 'سرجة — منصة إعلانات السيارات والعقارات',
    defaultDescription:
        'سرجة — منصة عربية لإعلانات السيارات والعقارات. تصفّح للبيع والإيجار والاستثمار، أو أضف إعلانك بسهولة في سوريا.',
    locale: 'ar_SY',
    language: 'ar',
    twitterHandle: '@sarja',
    /** @type {string} Set VITE_SITE_URL in production (no trailing slash). */
    url: (import.meta.env.VITE_SITE_URL || 'https://your-production-domain.com').replace(/\/$/, ''),
    /** Default social share image — brand mark in public/logo.svg */
    defaultOgImage: '/logo.svg',

}

/** Preferred meta description length (Arabic characters). */
export const META_DESCRIPTION_MAX = 160
export const META_DESCRIPTION_MIN = 120

/**
 * Truncate text for meta description (keeps ~120–160 chars when possible).
 * @param {string | null | undefined} text
 * @param {number} [max]
 */
export const truncateMetaDescription = (text, max = META_DESCRIPTION_MAX) => {
    const raw = String(text ?? '')
        .replace(/\s+/g, ' ')
        .trim()
    if (!raw) return SITE.defaultDescription
    if (raw.length <= max) return raw
    const sliced = raw.slice(0, max - 1)
    const lastSpace = sliced.lastIndexOf(' ')
    const cut = lastSpace > META_DESCRIPTION_MIN ? sliced.slice(0, lastSpace) : sliced
    return `${cut}…`
}

/**
 * Per-route SEO metadata — keys match ROUTES identifiers where possible.
 * @type {Record<string, { title: string, description: string, path: string, noindex?: boolean }>}
 */
export const ROUTE_SEO = {
    home: {
        title: 'الرئيسية',
        description:
            'اكتشف أفضل إعلانات السيارات والعقارات في سرجة. بيع، إيجار، واستثمار — منصة عربية بالكامل لتصفّح ونشر الإعلانات بسهولة.',
        path: '/',
    },
    search: {
        title: 'البحث',
        description:
            'ابحث في إعلانات السيارات والعقارات معاً على سرجة — نتائج موحّدة للبيع والإيجار والاستثمار في سوريا.',
        path: '/search',
    },
    cars: {
        title: 'إعلانات السيارات',
        description:
            'تصفّح إعلانات السيارات للبيع والإيجار والاستثمار على سرجة. فلترة حسب الشركة، الموديل، السنة، والسعر مع تواصل مباشر.',
        path: '/cars',
    },
    carDetail: {
        title: 'تفاصيل السيارة',
        description:
            'عرض تفاصيل إعلان السيارة على سرجة — المواصفات، الصور، السعر، والموقع، مع إمكانية التواصل المباشر مع البائع.',
        path: '/cars',
    },
    createCar: {
        title: 'إضافة إعلان سيارة',
        description:
            'أنشئ إعلان سيارة جديد على منصة سرجة: أضف الصور والمواصفات والسعر وانشر بسهولة بعد المراجعة.',
        path: '/cars/new',
        noindex: true,
    },
    editCar: {
        title: 'تعديل إعلان سيارة',
        description:
            'عدّل تفاصيل إعلان سيارتك على سرجة — الصور، المواصفات، السعر، والموقع، ثم احفظ التعديلات للمراجعة.',
        path: '/cars',
        noindex: true,
    },
    realEstate: {
        title: 'إعلانات العقارات',
        description:
            'تصفّح العقارات التجارية والسكنية والزراعية للبيع والإيجار والاستثمار على سرجة، مع تفاصيل الموقع والمساحة والسعر.',
        path: '/real-estate',
    },
    realEstateDetail: {
        title: 'تفاصيل العقار',
        description:
            'عرض تفاصيل إعلان العقار على سرجة — الصور، الموقع، المساحة، الغرف، السعر، والتواصل المباشر مع المعلن.',
        path: '/real-estate',
    },
    createRealEstate: {
        title: 'إضافة إعلان عقار',
        description:
            'أنشئ إعلان عقار جديد على منصة سرجة: أضف الصور والموقع والمساحة والسعر وانشر بعد المراجعة.',
        path: '/real-estate/new',
        noindex: true,
    },
    editRealEstate: {
        title: 'تعديل إعلان عقار',
        description:
            'عدّل تفاصيل إعلان عقارك على سرجة — الصور، الموقع، المساحة، السعر، والوصف، ثم احفظ التعديلات للمراجعة.',
        path: '/real-estate',
        noindex: true,
    },
    login: {
        title: 'تسجيل الدخول',
        description:
            'سجّل الدخول إلى حسابك في سرجة لإدارة إعلانات السيارات والعقارات ومتابعة حالة طلباتك.',
        path: '/login',
        noindex: true,
    },
    signup: {
        title: 'إنشاء حساب',
        description:
            'انضم إلى سرجة — أنشئ حساباً مجانياً لنشر وإدارة إعلانات السيارات والعقارات.',
        path: '/signup',
        noindex: true,
    },
    dashboard: {
        title: 'لوحة المستخدم',
        description: 'إدارة إعلاناتك وملفك الشخصي في سرجة — تابع المنشورات والطلبات من مكان واحد.',
        path: '/dashboard',
        noindex: true,
    },
    admin: {
        title: 'لوحة الإدارة',
        description: 'إدارة ومراجعة إعلانات منصة سرجة — طلبات النشر، الإعلانات النشطة، والمميزة والأرشيف.',
        path: '/admin',
        noindex: true,
    },
    notFound: {
        title: 'الصفحة غير موجودة',
        description:
            'عذراً، الصفحة المطلوبة غير موجودة. عد إلى الرئيسية أو تصفّح إعلانات السيارات والعقارات في سرجة.',
        path: '/not-found',
        noindex: true,
    },
}

/** @param {keyof typeof ROUTE_SEO} key */
export const getRouteSeo = (key) => ROUTE_SEO[key]

/** @param {string} path */
export const absoluteUrl = (path = '/') => {
    const base = SITE.url.replace(/\/$/, '')
    const normalized = path.startsWith('/') ? path : `/${path}`
    return `${base}${normalized}`
}

/**
 * Resolve an image to an absolute URL for OG / JSON-LD.
 * @param {string | null | undefined} image
 */
export const absoluteImageUrl = (image) => {
    if (!image) return absoluteUrl(SITE.defaultOgImage)
    if (/^https?:\/\//i.test(image)) return image
    return absoluteUrl(image.startsWith('/') ? image : `/${image}`)
}
