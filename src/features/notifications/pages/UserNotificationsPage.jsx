import { useState } from 'react'
import { Seo } from '@/components/seo'
import { PageLayout } from '@/components/layout'
import { MOCK_USER_NOTIFICATIONS } from '@/constants/mockNotifications'
import { getRouteSeo } from '@/constants/seo'
import { ROUTES } from '@/constants/routes'
import { NotificationsList } from '../components/NotificationsList'

const seo = getRouteSeo('notifications')

export const UserNotificationsPage = () => {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <>
            <Seo {...seo} />
            <PageLayout
                menuOpen={menuOpen}
                onMenuOpen={setMenuOpen}
                breadcrumb={[{ label: 'حسابي', to: ROUTES.dashboard }, { label: 'الإشعارات' }]}
                title="الإشعارات"
            >
                <h1 className="mb-5 text-start text-2xl font-bold text-dark md:hidden">الإشعارات</h1>
                <NotificationsList initialNotifications={MOCK_USER_NOTIFICATIONS} />
            </PageLayout>
        </>
    )
}
