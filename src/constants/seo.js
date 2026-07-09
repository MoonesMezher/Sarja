/** Site-wide SEO defaults (Arabic-first) */
export const SITE = {
    name: 'سرجة',
    defaultTitle: 'سرجة — منصة إعلانات السيارات والعقارات',
    defaultDescription:
        'سرجة — منصة عربية لإعلانات السيارات والعقارات. تصفّح للبيع والإيجار والاستثمار، أو أضف إعلانك بسهولة.',
    locale: 'ar_SY',
    language: 'ar',
    twitterHandle: '@sarja',
    /** @type {string} */
    url: import.meta.env.VITE_SITE_URL ?? 'https://sarja.example.com',
    defaultOgImage: '/og-default.jpg',
}

/**
 * Per-route SEO metadata — keys match ROUTES identifiers where possible.
 * @type {Record<string, { title: string, description: string, path: string, noindex?: boolean }>}
 */
export const ROUTE_SEO = {
    home: {
        title: 'الرئيسية',
        description:
            'اكتشف أفضل إعلانات السيارات والعقارات في سرجة. بيع، إيجار، واستثمار — منصة عربية بالكامل.',
        path: '/',
    },
    cars: {
        title: 'إعلانات السيارات',
        description:
            'تصفّح إعلانات السيارات للبيع والإيجار والاستثمار. فلترة متقدمة حسب الشركة، الموديل، السنة، والسعر.',
        path: '/cars',
    },
    carDetail: {
        title: 'تفاصيل السيارة',
        description: 'عرض تفاصيل إعلان السيارة — المواصفات، الصور، السعر، والتواصل المباشر.',
        path: '/cars',
    },
    createCar: {
        title: 'إضافة إعلان سيارة',
        description: 'أنشئ إعلان سيارة جديد على منصة سرجة.',
        path: '/cars/new',
        noindex: true,
    },
    realEstate: {
        title: 'إعلانات العقارات',
        description:
            'تصفّح العقارات التجارية والسكنية والزراعية للبيع والإيجار والاستثمار مع موقع على الخريطة.',
        path: '/real-estate',
    },
    realEstateDetail: {
        title: 'تفاصيل العقار',
        description: 'عرض تفاصيل إعلان العقار — الصور، الموقع، المساحة، السعر، والتواصل.',
        path: '/real-estate',
    },
    createRealEstate: {
        title: 'إضافة إعلان عقار',
        description: 'أنشئ إعلان عقار جديد على منصة سرجة.',
        path: '/real-estate/new',
        noindex: true,
    },
    login: {
        title: 'تسجيل الدخول',
        description: 'سجّل الدخول إلى حسابك في سرجة لإدارة إعلاناتك.',
        path: '/login',
        noindex: true,
    },
    signup: {
        title: 'إنشاء حساب',
        description: 'انضم إلى سرجة — أنشئ حساباً لنشر وإدارة إعلانات السيارات والعقارات.',
        path: '/signup',
        noindex: true,
    },
    dashboard: {
        title: 'لوحة المستخدم',
        description: 'إدارة إعلاناتك وملفك الشخصي في سرجة.',
        path: '/dashboard',
        noindex: true,
    },
    notifications: {
        title: 'الإشعارات',
        description: 'عرض إشعارات حالة إعلاناتك والرسائل من النظام.',
        path: '/dashboard/notifications',
        noindex: true,
    },
    admin: {
        title: 'لوحة الإدارة',
        description: 'إدارة ومراجعة إعلانات منصة سرجة.',
        path: '/admin',
        noindex: true,
    },
    adminNotifications: {
        title: 'إشعارات الإدارة',
        description: 'عرض طلبات النشر الجديدة ورسائل النظام للمسؤول.',
        path: '/admin/notifications',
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
