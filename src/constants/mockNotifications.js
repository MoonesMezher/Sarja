import { ROUTES, carDetailPath } from './routes'

/**
 * @typedef {'listing_approved' | 'listing_rejected' | 'listing_published' | 'new_submission' | 'system'} NotificationType
 * @typedef {{ id: string, type: NotificationType, title: string, message: string, createdAt: string, read: boolean, link?: string }} Notification
 */

/** @type {Notification[]} */
export const MOCK_USER_NOTIFICATIONS = [
    {
        id: 'user-n1',
        type: 'listing_published',
        title: 'تم نشر إعلانك',
        message: 'تم نشر إعلان Mercedes W211 بنجاح وهو متاح الآن للزوار.',
        createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
        read: false,
        link: carDetailPath('mercedes-w211'),
    },
    {
        id: 'user-n2',
        type: 'listing_approved',
        title: 'تمت الموافقة على إعلانك',
        message: 'وافقت الإدارة على إعلان BMW E46 وسيتم نشره قريباً.',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
        read: false,
        link: carDetailPath('bmw-e46'),
    },
    {
        id: 'user-n3',
        type: 'listing_rejected',
        title: 'تم رفض إعلانك',
        message: 'لم تستوفِ إعلان Toyota Corolla شروط النشر. يرجى مراجعة الصور والوصف وإعادة الإرسال.',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
        read: true,
    },
    {
        id: 'user-n4',
        type: 'system',
        title: 'مرحباً بك في سرجة',
        message: 'يمكنك إضافة إعلاناتك وإدارتها من لوحة حسابك في أي وقت.',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
        read: true,
        link: ROUTES.dashboard,
    },
]

/** @type {Notification[]} */
export const MOCK_ADMIN_NOTIFICATIONS = [
    {
        id: 'admin-n1',
        type: 'new_submission',
        title: 'طلب نشر جديد',
        message: 'أرسل المستخدم أحمد إعلان شقة سكنية للإيجار — بانتظار المراجعة.',
        createdAt: new Date(Date.now() - 1000 * 60 * 20).toISOString(),
        read: false,
        link: ROUTES.adminRequests,
    },
    {
        id: 'admin-n2',
        type: 'new_submission',
        title: 'طلب نشر جديد',
        message: 'أرسل المستخدم سارة إعلان BMW E39 — بانتظار المراجعة.',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
        read: false,
        link: ROUTES.adminRequests,
    },
    {
        id: 'admin-n3',
        type: 'system',
        title: 'تحديث النظام',
        message: 'تم تحديث سياسة مراجعة الإعلانات. راجع الإرشادات قبل الموافقة على الطلبات الجديدة.',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
        read: true,
    },
    {
        id: 'admin-n4',
        type: 'new_submission',
        title: 'طلب نشر جديد',
        message: 'أرسل المستخدم محمد إعلان أرض زراعية — بانتظار المراجعة.',
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
        read: true,
        link: ROUTES.adminRequests,
    },
]

/** @param {Notification[]} notifications */
export const countUnreadNotifications = (notifications) =>
    notifications.filter((n) => !n.read).length
