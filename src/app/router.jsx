import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { RootLayout } from '@/components/layout/RootLayout'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import { ROUTES } from '@/constants/routes'
import { AdminDashboardPage } from '@/features/admin/pages/AdminDashboardPage'
import {
    AdminActivePostsPage,
    AdminArchivedPostsPage,
    AdminFeaturedPostsPage,
    AdminPublicationRequestsPage,
} from '@/features/admin/pages/AdminListingsPage'
import { AdminUsersPage } from '@/features/admin/pages/AdminUsersPage'
import { AdminReviewsPage } from '@/features/admin/pages/AdminReviewsPage'
import { AdminCarCatalogPage } from '@/features/admin/pages/AdminCarCatalogPage'
import { AdminCategoriesPage } from '@/features/admin/pages/AdminCategoriesPage'
import { AdminLoyaltyPage } from '@/features/admin/pages/AdminLoyaltyPage'
import { LoyaltyDashboardPage } from '@/features/loyalty/pages/LoyaltyDashboardPage'
import { WorkerLoyaltyPage } from '@/features/loyalty/pages/WorkerLoyaltyPage'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { SignupPage } from '@/features/auth/pages/SignupPage'
import { ForgotPasswordPage } from '@/features/auth/pages/ForgotPasswordPage'
import { CarDetailPage } from '@/features/cars/pages/CarDetailPage'
import { CarsListPage } from '@/features/cars/pages/CarsListPage'
import { CreateCarPage } from '@/features/cars/pages/CreateCarPage'
import { EditCarPage } from '@/features/cars/pages/EditCarPage'
import { LandingPage } from '@/features/landing/pages/LandingPage'
import { NotFoundPage } from '@/features/misc/pages/NotFoundPage'
import { PrivacyPolicyPage } from '@/features/misc/pages/PrivacyPolicyPage'
import { SearchPage } from '@/features/search/pages/SearchPage'
import { CreateRealEstatePage } from '@/features/real-estate/pages/CreateRealEstatePage'
import { EditRealEstatePage } from '@/features/real-estate/pages/EditRealEstatePage'
import { RealEstateDetailPage } from '@/features/real-estate/pages/RealEstateDetailPage'
import { RealEstateListPage } from '@/features/real-estate/pages/RealEstateListPage'
import { UserDashboardPage } from '@/features/user/pages/UserDashboardPage'
import { ProfilePage } from '@/features/user/pages/ProfilePage'

const router = createBrowserRouter([
    {
        element: <RootLayout />,
        children: [
            { path: ROUTES.home, element: <LandingPage /> },
            { path: ROUTES.privacyPolicy, element: <PrivacyPolicyPage /> },
            { path: ROUTES.search, element: <SearchPage /> },
            { path: ROUTES.cars, element: <CarsListPage /> },
            {
                path: ROUTES.createCar,
                element: (
                    <ProtectedRoute>
                        <CreateCarPage />
                    </ProtectedRoute>
                ),
            },
            {
                path: ROUTES.editCar,
                element: (
                    <ProtectedRoute>
                        <EditCarPage />
                    </ProtectedRoute>
                ),
            },
            { path: ROUTES.carDetail, element: <CarDetailPage /> },
            { path: ROUTES.realEstate, element: <RealEstateListPage /> },
            {
                path: ROUTES.createRealEstate,
                element: (
                    <ProtectedRoute>
                        <CreateRealEstatePage />
                    </ProtectedRoute>
                ),
            },
            {
                path: ROUTES.editRealEstate,
                element: (
                    <ProtectedRoute>
                        <EditRealEstatePage />
                    </ProtectedRoute>
                ),
            },
            { path: ROUTES.realEstateDetail, element: <RealEstateDetailPage /> },
            { path: ROUTES.login, element: <LoginPage /> },
            { path: ROUTES.signup, element: <SignupPage /> },
            { path: ROUTES.forgotPassword, element: <ForgotPasswordPage /> },
            {
                path: ROUTES.dashboard,
                element: (
                    <ProtectedRoute>
                        <UserDashboardPage />
                    </ProtectedRoute>
                ),
            },
            {
                path: ROUTES.profile,
                element: (
                    <ProtectedRoute>
                        <ProfilePage />
                    </ProtectedRoute>
                ),
            },
            {
                path: ROUTES.loyalty,
                element: (
                    <ProtectedRoute>
                        <LoyaltyDashboardPage />
                    </ProtectedRoute>
                ),
            },
            {
                path: ROUTES.loyaltyWorker,
                element: (
                    <ProtectedRoute>
                        <WorkerLoyaltyPage />
                    </ProtectedRoute>
                ),
            },
            {
                path: ROUTES.adminLoyalty,
                element: (
                    <ProtectedRoute admin>
                        <AdminLoyaltyPage />
                    </ProtectedRoute>
                ),
            },
            {
                path: ROUTES.admin,
                element: (
                    <ProtectedRoute admin>
                        <AdminDashboardPage />
                    </ProtectedRoute>
                ),
            },
            {
                path: ROUTES.adminRequests,
                element: (
                    <ProtectedRoute admin>
                        <AdminPublicationRequestsPage />
                    </ProtectedRoute>
                ),
            },
            {
                path: ROUTES.adminActive,
                element: (
                    <ProtectedRoute admin>
                        <AdminActivePostsPage />
                    </ProtectedRoute>
                ),
            },
            {
                path: ROUTES.adminFeatured,
                element: (
                    <ProtectedRoute admin>
                        <AdminFeaturedPostsPage />
                    </ProtectedRoute>
                ),
            },
            {
                path: ROUTES.adminArchived,
                element: (
                    <ProtectedRoute admin>
                        <AdminArchivedPostsPage />
                    </ProtectedRoute>
                ),
            },
            {
                path: ROUTES.adminUsers,
                element: (
                    <ProtectedRoute admin>
                        <AdminUsersPage />
                    </ProtectedRoute>
                ),
            },
            {
                path: ROUTES.adminReviews,
                element: (
                    <ProtectedRoute admin>
                        <AdminReviewsPage />
                    </ProtectedRoute>
                ),
            },
            {
                path: ROUTES.adminCars,
                element: (
                    <ProtectedRoute admin>
                        <AdminCarCatalogPage />
                    </ProtectedRoute>
                ),
            },
            {
                path: ROUTES.adminCategories,
                element: (
                    <ProtectedRoute admin>
                        <AdminCategoriesPage />
                    </ProtectedRoute>
                ),
            },
            { path: ROUTES.notFound, element: <NotFoundPage /> },
            { path: '*', element: <Navigate to={ROUTES.notFound} replace /> },
        ],
    },
])

export const AppRouter = () => <RouterProvider router={router} />
