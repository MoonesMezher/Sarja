import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { RootLayout } from '@/components/layout/RootLayout'
import { ROUTES } from '@/constants/routes'
import { AdminDashboardPage } from '@/features/admin/pages/AdminDashboardPage'
import {
    AdminActivePostsPage,
    AdminArchivedPostsPage,
    AdminFeaturedPostsPage,
    AdminPublicationRequestsPage,
} from '@/features/admin/pages/AdminListingsPage'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { SignupPage } from '@/features/auth/pages/SignupPage'
import { CarDetailPage } from '@/features/cars/pages/CarDetailPage'
import { CarsListPage } from '@/features/cars/pages/CarsListPage'
import { CreateCarPage } from '@/features/cars/pages/CreateCarPage'
import { LandingPage } from '@/features/landing/pages/LandingPage'
import { NotFoundPage } from '@/features/misc/pages/NotFoundPage'
import { CreateRealEstatePage } from '@/features/real-estate/pages/CreateRealEstatePage'
import { RealEstateDetailPage } from '@/features/real-estate/pages/RealEstateDetailPage'
import { RealEstateListPage } from '@/features/real-estate/pages/RealEstateListPage'
import { AdminNotificationsPage, UserNotificationsPage } from '@/features/notifications'
import { UserDashboardPage } from '@/features/user/pages/UserDashboardPage'

const router = createBrowserRouter([
    {
        element: <RootLayout />,
        children: [
            { path: ROUTES.home, element: <LandingPage /> },
            { path: ROUTES.cars, element: <CarsListPage /> },
            { path: ROUTES.carDetail, element: <CarDetailPage /> },
            { path: ROUTES.createCar, element: <CreateCarPage /> },
            { path: ROUTES.realEstate, element: <RealEstateListPage /> },
            { path: ROUTES.realEstateDetail, element: <RealEstateDetailPage /> },
            { path: ROUTES.createRealEstate, element: <CreateRealEstatePage /> },
            { path: ROUTES.login, element: <LoginPage /> },
            { path: ROUTES.signup, element: <SignupPage /> },
            { path: ROUTES.dashboard, element: <UserDashboardPage /> },
            { path: ROUTES.notifications, element: <UserNotificationsPage /> },
            { path: ROUTES.admin, element: <AdminDashboardPage /> },
            { path: ROUTES.adminNotifications, element: <AdminNotificationsPage /> },
            { path: ROUTES.adminRequests, element: <AdminPublicationRequestsPage /> },
            { path: ROUTES.adminActive, element: <AdminActivePostsPage /> },
            { path: ROUTES.adminFeatured, element: <AdminFeaturedPostsPage /> },
            { path: ROUTES.adminArchived, element: <AdminArchivedPostsPage /> },
            { path: ROUTES.notFound, element: <NotFoundPage /> },
            { path: '*', element: <Navigate to={ROUTES.notFound} replace /> },
        ],
    },
])

export const AppRouter = () => <RouterProvider router={router} />
