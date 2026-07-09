import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Pencil, Trash2, User, FileText, CheckCircle, Clock, Bell } from 'lucide-react'
import { Seo } from '@/components/seo'
import { BackButton, Button, Card, Badge, EmailText, PriceText } from '@/components/ui'
import { Container } from '@/components/ui/Container'
import { StatCard } from '@/components/admin/StatCard'
import { CATEGORY_LABELS, MOCK_USER_ADS } from '@/constants/mockData'
import { countUnreadNotifications, MOCK_USER_NOTIFICATIONS } from '@/constants/mockNotifications'
import { CONFIRM_MESSAGES } from '@/constants/confirmMessages'
import { getRouteSeo } from '@/constants/seo'
import { ROUTES } from '@/constants/routes'
import { useConfirm } from '@/context/ConfirmContext'

const seo = getRouteSeo('dashboard')
const unreadCount = countUnreadNotifications(MOCK_USER_NOTIFICATIONS)

export const UserDashboardPage = () => {
    const confirm = useConfirm()
    const [ads, setAds] = useState(MOCK_USER_ADS)

    const handleDelete = async (id) => {
        const ok = await confirm(CONFIRM_MESSAGES.deleteListing)
        if (!ok) return
        setAds((current) => current.filter((ad) => ad.id !== id))
    }

    return (
        <>
            <Seo {...seo} />

            <Container className="pb-8 pt-3 md:pt-6 lg:pt-8">
                <div className="mb-6 flex items-center justify-between md:mb-8">
                    <BackButton className="md:hidden" />
                    <div className="flex items-center gap-2">
                        <Link to={ROUTES.notifications}>
                            <Button
                                variant="outline"
                                size="sm"
                                className="relative min-h-10 gap-1.5 px-4"
                                pill={false}
                            >
                                <Bell className="size-3.5" aria-hidden />
                                الإشعارات
                                {unreadCount > 0 && (
                                    <span className="absolute -top-1.5 -start-1.5 flex size-4 items-center justify-center rounded-full bg-danger text-[9px] font-bold text-white">
                                        {unreadCount > 9 ? '9+' : unreadCount}
                                    </span>
                                )}
                            </Button>
                        </Link>
                        <Link to={ROUTES.dashboard}>
                            <Button size="sm" className="min-h-10 gap-1.5 px-4">
                                <Pencil className="size-3.5" aria-hidden />
                                تعديل
                            </Button>
                        </Link>
                    </div>
                </div>

                <div className="mb-8 flex flex-col items-center md:mb-10 lg:mb-12">
                    <div className="flex size-24 items-center justify-center rounded-full bg-gold-pale md:size-28 lg:size-32">
                        <User className="size-12 text-gold md:size-14 lg:size-16" aria-hidden />
                    </div>
                    <h1 className="mt-4 text-start text-lg font-bold text-dark md:text-2xl lg:text-3xl">فلان الفلاني</h1>
                    <EmailText className="mt-1 text-sm text-muted md:text-base">user@yoursite.com</EmailText>
                </div>

                <div className="stat-grid mb-8 hidden md:grid lg:mb-10">
                    <StatCard
                        label="إعلاناتي"
                        value={ads.length}
                        icon={<FileText className="size-5 text-gold" />}
                    />
                    <StatCard
                        label="منشورة"
                        value={2}
                        icon={<CheckCircle className="size-5 text-success" />}
                        iconBg="bg-success/10"
                    />
                    <StatCard
                        label="قيد المراجعة"
                        value={1}
                        icon={<Clock className="size-5 text-warning" />}
                        iconBg="bg-warning/10"
                    />
                    <StatCard
                        label="المشاهدات"
                        value="1.2k"
                        icon={<User className="size-5 text-gold" />}
                    />
                </div>

                <Card className="rounded-3xl" title="إعلاناتي">
                    <div className="carousel-grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {ads.map((ad) => (
                            <article
                                key={ad.id}
                                className="hover-lift w-44 shrink-0 overflow-hidden rounded-xl border-gold-card bg-white shadow-card md:w-full"
                            >
                                <div className="relative">
                                    <img
                                        src={ad.image}
                                        alt={ad.title}
                                        className="h-24 w-full object-cover md:h-32 lg:h-36"
                                        loading="lazy"
                                    />
                                    <Badge className="absolute start-2 top-2">
                                        {CATEGORY_LABELS[ad.category]}
                                    </Badge>
                                </div>
                                <div className="p-2.5 text-start">
                                    <h3 className="text-base font-bold text-dark md:text-lg">{ad.title}</h3>
                                    <PriceText className="mt-1 block text-base text-dark">{ad.priceLabel}</PriceText>
                                    <p className="mt-2 flex items-center justify-start gap-1.5 text-xs text-muted md:text-sm">
                                        <span>{ad.status}</span>
                                        <span className="size-2 rounded-full bg-yellow-400" />
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => handleDelete(ad.id)}
                                        className="mt-2 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-danger py-1.5 text-sm font-medium text-danger hover:bg-danger/5"
                                    >
                                        <Trash2 className="size-3.5" aria-hidden />
                                        حذف
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                </Card>

                <Link to={ROUTES.createCar} className="mt-8 block md:mt-10 md:max-w-md md:ms-auto md:me-0">
                    <Button className="min-h-11 w-full shadow-card" size="lg">
                        + أضف عرض جديد
                    </Button>
                </Link>
            </Container>
        </>
    )
}
