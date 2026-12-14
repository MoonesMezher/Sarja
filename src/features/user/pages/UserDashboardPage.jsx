import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { LogOut, Pencil, Trash2, User, FileText, CheckCircle, Clock, RefreshCw } from 'lucide-react'
import { Seo } from '@/components/seo'
import {
    BackButton,
    Button,
    Card,
    Badge,
    EmailText,
    PhoneNumber,
    PriceText,
    LoadingState,
    Spinner,
} from '@/components/ui'
import { Container } from '@/components/ui/Container'
import { StatCard } from '@/components/admin/StatCard'
import { CATEGORY_LABELS } from '@/constants/mockData'
import { CONFIRM_MESSAGES } from '@/constants/confirmMessages'
import { getRouteSeo } from '@/constants/seo'
import { ROUTES, listingDetailPath, listingEditPath } from '@/constants/routes'
import { useConfirm } from '@/context/ConfirmContext'
import { useAuth } from '@/context/AuthContext'
import { useDeleteListingMutation, useMyListings, useSubmitListingMutation } from '@/hooks/api'
import {
    canDeleteListing,
    canEditListing,
    canResubmitListing,
    getApiErrorMessage,
} from '@/utils'

const seo = getRouteSeo('dashboard')

export const UserDashboardPage = () => {
    const confirm = useConfirm()
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const { data: ads = [], isLoading } = useMyListings()
    const deleteMutation = useDeleteListingMutation()
    const submitMutation = useSubmitListingMutation()
    const [actionError, setActionError] = useState('')

    const published = ads.filter((a) => a.status === 'approved').length
    const pending = ads.filter((a) => a.status === 'pending').length
    const deletingId = deleteMutation.isPending ? deleteMutation.variables : null
    const submittingId = submitMutation.isPending ? submitMutation.variables : null

    const handleDelete = async (id) => {
        const ok = await confirm(CONFIRM_MESSAGES.deleteListing)
        if (!ok) return
        setActionError('')
        try {
            await deleteMutation.mutateAsync(id)
        } catch (err) {
            setActionError(getApiErrorMessage(err) || 'تعذر حذف الإعلان')
        }
    }

    const handleLogout = async () => {
        const ok = await confirm(CONFIRM_MESSAGES.logout)
        if (!ok) return
        logout()
        navigate(ROUTES.home, { replace: true })
    }

    const handleResubmit = async (id) => {
        setActionError('')
        try {
            await submitMutation.mutateAsync(id)
        } catch (err) {
            setActionError(getApiErrorMessage(err) || 'تعذر إعادة تقديم الإعلان')
        }
    }

    return (
        <>
            <Seo {...seo} />

            <Container className="max-w-[1800px] pb-8 pt-3 md:pt-6 lg:pt-8">
                <div className="mb-6 flex items-center justify-between md:mb-8">
                    <BackButton className="md:hidden" />
                    <div className="flex items-center gap-2">
                        <Link to={ROUTES.profile}>
                            <Button size="sm" className="min-h-10 gap-1.5 px-4">
                                <Pencil className="size-3.5" aria-hidden />
                                تعديل
                            </Button>
                        </Link>
                        <Button
                            variant="danger"
                            size="sm"
                            className="min-h-10 gap-1.5 px-4"
                            onClick={handleLogout}
                        >
                            <LogOut className="size-3.5" aria-hidden />
                            تسجيل الخروج
                        </Button>
                    </div>
                </div>

                <div className="mb-8 flex flex-col items-center md:mb-10 lg:mb-12">
                    <div className="flex size-24 items-center justify-center rounded-full bg-gold-pale md:size-28 lg:size-32">
                        <User className="size-12 text-gold md:size-14 lg:size-16" aria-hidden />
                    </div>
                    <h1 className="mt-4 text-start text-lg font-bold text-dark md:text-2xl lg:text-3xl">
                        {user?.fullName || 'المستخدم'}
                    </h1>
                    {user?.email && (
                        <EmailText className="mt-1 text-sm text-muted md:text-base">{user.email}</EmailText>
                    )}
                    {user?.phone && (
                        <PhoneNumber className="mt-1 text-sm text-muted md:text-base">
                            {user.phone}
                        </PhoneNumber>
                    )}
                </div>

                <div className="stat-grid mb-8 hidden md:grid lg:mb-10">
                    <StatCard
                        label="إعلاناتي"
                        value={isLoading ? '—' : ads.length}
                        unit="إعلان"
                        icon={<FileText className="size-5 text-gold" />}
                    />
                    <StatCard
                        label="منشورة"
                        value={isLoading ? '—' : published}
                        unit="منشور"
                        icon={<CheckCircle className="size-5 text-success" />}
                        iconBg="bg-success/10"
                    />
                    <StatCard
                        label="قيد المراجعة"
                        value={isLoading ? '—' : pending}
                        unit="طلب"
                        icon={<Clock className="size-5 text-warning" />}
                        iconBg="bg-warning/10"
                    />
                    <StatCard
                        label="المشاهدات"
                        value="—"
                        unit="مشاهدة"
                        icon={<User className="size-5 text-gold" />}
                    />
                </div>

                <Card className="rounded-3xl" title="إعلاناتي">
                    {actionError && (
                        <p className="mb-3 text-start text-sm text-danger" role="alert">
                            {actionError}
                        </p>
                    )}
                    {isLoading ? (
                        <LoadingState className="py-8" size="sm" />
                    ) : ads.length === 0 ? (
                        <p className="py-8 text-start text-sm text-muted">لا توجد إعلانات بعد</p>
                    ) : (
                        <div className="carousel-grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {ads.map((ad) => {
                                const to = ad.detailPath || listingDetailPath(ad)
                                return (
                                    <article
                                        key={ad.id}
                                        className="hover-lift w-44 shrink-0 overflow-hidden rounded-xl border-gold-card bg-white shadow-card md:w-full"
                                    >
                                        <Link to={to} className="focus-ring block">
                                            <div className="relative">
                                                <img
                                                    src={ad.image}
                                                    alt={ad.title}
                                                    className="h-24 w-full object-cover md:h-32 lg:h-36"
                                                    loading="lazy"
                                                />
                                                <Badge className="absolute start-2 top-2">
                                                    {CATEGORY_LABELS[ad.category] ?? ad.category}
                                                </Badge>
                                            </div>
                                            <div className="p-2.5 text-start">
                                                <h3 className="text-base font-bold text-dark md:text-lg">
                                                    {ad.title}
                                                </h3>
                                                <PriceText className="mt-1 block text-base text-dark">
                                                    {ad.priceLabel}
                                                </PriceText>
                                                <p className="mt-2 flex items-center justify-start gap-1.5 text-xs text-muted md:text-sm">
                                                    <span>{ad.statusLabel}</span>
                                                    <span className="size-2 rounded-full bg-yellow-400" />
                                                </p>
                                            </div>
                                        </Link>
                                        <div className="flex flex-wrap gap-2 px-2.5 pb-2.5">
                                            {canEditListing(ad.status) && (
                                                <Link
                                                    to={listingEditPath(ad)}
                                                    className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-gold-border py-1.5 text-sm font-medium text-gold hover:bg-gold/5"
                                                >
                                                    <Pencil className="size-3.5" aria-hidden />
                                                    تعديل
                                                </Link>
                                            )}
                                            {canResubmitListing(ad.status) && (
                                                <button
                                                    type="button"
                                                    onClick={() => handleResubmit(ad.id)}
                                                    disabled={submittingId === ad.id}
                                                    className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-gold py-1.5 text-sm font-medium text-gold hover:bg-gold/5 disabled:cursor-not-allowed disabled:opacity-50"
                                                >
                                                    {submittingId === ad.id ? (
                                                        <Spinner size="sm" label="جاري الإرسال..." />
                                                    ) : (
                                                        <RefreshCw className="size-3.5" aria-hidden />
                                                    )}
                                                    إعادة تقديم
                                                </button>
                                            )}
                                            {canDeleteListing(ad.status) && (
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(ad.id)}
                                                    disabled={deletingId === ad.id}
                                                    className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-danger py-1.5 text-sm font-medium text-danger hover:bg-danger/5 disabled:cursor-not-allowed disabled:opacity-50"
                                                >
                                                    {deletingId === ad.id ? (
                                                        <Spinner
                                                            size="sm"
                                                            className="border-danger/25 border-t-danger border-e-danger/40"
                                                            label="جاري الحذف..."
                                                        />
                                                    ) : (
                                                        <Trash2 className="size-3.5" aria-hidden />
                                                    )}
                                                    حذف
                                                </button>
                                            )}
                                        </div>
                                    </article>
                                )
                            })}
                        </div>
                    )}
                </Card>

                <Link to={ROUTES.createCar} className="mx-auto mt-8 block max-w-md md:mt-10">
                    <Button className="min-h-11 w-full shadow-card" size="lg">
                        + أضف عرض جديد
                    </Button>
                </Link>
            </Container>
        </>
    )
}
