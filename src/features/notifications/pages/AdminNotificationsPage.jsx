import { useState } from 'react'
import { Seo } from '@/components/seo'
import { AdminLayout, AdminTopBar, AdminSideMenu, MobileHeader } from '@/components/layout'
import { MOCK_ADMIN_NOTIFICATIONS } from '@/constants/mockNotifications'
import { getRouteSeo } from '@/constants/seo'
import { NotificationsList } from '../components/NotificationsList'

const seo = getRouteSeo('adminNotifications')

export const AdminNotificationsPage = () => {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <>
            <Seo {...seo} />
            <AdminSideMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
            <MobileHeader onMenuOpen={() => setMenuOpen(true)} showLogin={false} admin />

            <AdminLayout>
                <AdminTopBar title="الإشعارات" />

                <h1 className="mb-5 text-start text-2xl font-bold text-dark md:text-3xl lg:hidden">
                    الإشعارات
                </h1>

                <NotificationsList initialNotifications={MOCK_ADMIN_NOTIFICATIONS} />
            </AdminLayout>
        </>
    )
}
