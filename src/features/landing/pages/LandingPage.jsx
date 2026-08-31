import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Car, Home, TrendingUp, Key, Building2, ArrowLeft } from 'lucide-react'
import { Seo } from '@/components/seo'
import {
    Button,
    Logo,
    PhoneNumber,
    EmailText,
    EmptyState,
    LoadingState,
    Reveal,
} from '@/components/ui'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Container } from '@/components/ui/Container'
import { MobileHeader, SideMenu } from '@/components/layout'
import { useAuth } from '@/context/AuthContext'
import { FeaturedCarousel } from '@/components/listings/FeaturedCarousel'
import { ListingCardMini } from '@/components/listings/ListingCardMini'
import { CONTACT_PHONE } from '@/constants/contact'
import { getRouteSeo } from '@/constants/seo'
import { ROUTES, carDetailPath, realEstateDetailPath } from '@/constants/routes'
import { buildOrganizationSchema, buildWebSiteSchema } from '@/lib/jsonLd'
import { SocialLinks } from '@/components/ui/SocialLinks'
import {
    useFeaturedCarListings,
    useFeaturedRealEstateListings,
} from '@/hooks/api'

const seo = getRouteSeo('home')

const services = [
    { icon: TrendingUp, title: 'استثمار', description: 'فرص استثمارية في السيارات والعقارات' },
    { icon: Key, title: 'إيجار', description: 'خيارات إيجار متنوعة بأسعار تنافسية' },
    { icon: Building2, title: 'عقارات', description: 'عقارات سكنية وتجارية وزراعية' },
    { icon: Car, title: 'سيارات', description: 'سيارات للبيع والإيجار بجميع الفئات' },
]

export const LandingPage = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    const { isAuthenticated } = useAuth()

    const { data: featuredCarsData, isLoading: carsLoading } = useFeaturedCarListings({
        limit: 8,
    })
    const { data: featuredReData, isLoading: reLoading } = useFeaturedRealEstateListings({
        limit: 8,
    })

    const featuredCars = (featuredCarsData?.listings ?? []).slice(0, 4)
    const featuredProperties = (featuredReData?.listings ?? []).slice(0, 4)

    return (
        <>
            <Seo {...seo} jsonLd={[buildOrganizationSchema(), buildWebSiteSchema()]} />
            <SideMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

            <MobileHeader onMenuOpen={() => setMenuOpen(true)} showSearch />

            <Container>
                <section
                    aria-labelledby="hero-heading"
                    className="relative z-0 overflow-hidden rounded-2xl md:rounded-3xl lg:rounded-[2rem]"
                >
                    <img
                        src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=80"
                        alt=""
                        className="relative z-0 h-56 w-full object-cover sm:h-64 md:h-80 lg:h-[22rem] xl:h-96 2xl:h-[28rem]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/45" />
                    <Reveal className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white md:px-8 lg:px-12">
                        <h1
                            id="hero-heading"
                            className="max-w-2xl text-2xl font-bold leading-relaxed sm:text-3xl md:text-4xl lg:max-w-3xl lg:text-5xl xl:text-6xl"
                        >
                            اعثر على سيارتك أو عقارك المثالي
                        </h1>
                        <p className="mt-2 max-w-xl text-base text-white/85 md:mt-4 md:text-lg lg:mt-5 lg:text-xl xl:max-w-2xl">
                            مجموعة واسعة من السيارات والعقارات بأفضل الأسعار
                        </p>
                        <div className="mt-4 hidden gap-3 md:mt-6 md:flex lg:mt-8 lg:gap-4">
                            <Link to={ROUTES.cars}>
                                <Button size="lg" className="icon-row min-w-[10rem] shadow-card">
                                    <Car className="size-5" aria-hidden />
                                    تصفح السيارات
                                </Button>
                            </Link>
                            <Link to={ROUTES.realEstate}>
                                <Button
                                    variant="outline"
                                    size="lg"
                                    className="icon-row min-w-[10rem] border-white/40 bg-white/10 text-white hover:bg-white/20"
                                >
                                    <Home className="size-5" aria-hidden />
                                    تصفح العقارات
                                </Button>
                            </Link>
                        </div>
                    </Reveal>
                </section>

                <div className="relative z-10 -mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:-mt-10 md:grid-cols-2 md:gap-6 lg:grid-cols-2 lg:gap-8 xl:mx-auto xl:max-w-3xl">
                    <Reveal delay={1}>
                        <Link
                            to={ROUTES.cars}
                            className="card-interactive-gold focus-ring block cursor-pointer rounded-2xl border-2 border-gold bg-white p-4 text-center shadow-card md:rounded-3xl md:p-6 lg:p-8"
                        >
                            <Car className="mx-auto size-8 text-gold md:size-10 lg:size-12" aria-hidden />
                            <p className="mt-2 text-base font-bold text-dark md:text-lg lg:text-xl">سيارات</p>
                            <p className="mt-1 text-xs text-muted md:text-sm lg:text-base">عرض جميع السيارات</p>
                        </Link>
                    </Reveal>
                    <Reveal delay={2}>
                        <Link
                            to={ROUTES.realEstate}
                            className="card-interactive-gold focus-ring block cursor-pointer rounded-2xl border-2 border-gold bg-white p-4 text-center shadow-card md:rounded-3xl md:p-6 lg:p-8"
                        >
                            <Home className="mx-auto size-8 text-gold md:size-10 lg:size-12" aria-hidden />
                            <p className="mt-2 text-base font-bold text-dark md:text-lg lg:text-xl">عقارات</p>
                            <p className="mt-1 text-xs text-muted md:text-sm lg:text-base">عرض جميع العقارات</p>
                        </Link>
                    </Reveal>
                </div>

                <Reveal as="section" aria-labelledby="featured-cars" className="mt-8 md:mt-12 lg:mt-16">
                    <SectionHeader
                        id="featured-cars"
                        title="سيارات مميزة"
                        action={
                            <Link to={ROUTES.cars} className="shrink-0">
                                <Button size="sm" className="icon-row px-3 py-1.5 md:px-4">
                                    عرض الجميع
                                    <ArrowLeft className="size-3.5" aria-hidden />
                                </Button>
                            </Link>
                        }
                    />
                    {carsLoading ? (
                        <LoadingState size="sm" className="py-8" />
                    ) : featuredCars.length > 0 ? (
                        <FeaturedCarousel>
                            {featuredCars.map((car) => (
                                <ListingCardMini
                                    key={car.id}
                                    {...car}
                                    to={car.detailPath || carDetailPath(car.id)}
                                    className="w-full"
                                />
                            ))}
                        </FeaturedCarousel>
                    ) : (
                        <EmptyState
                            title="لا توجد سيارات مميزة حالياً"
                            description="تصفّح جميع السيارات المتاحة، أو عد لاحقاً للاطلاع على العروض المميزة الجديدة."
                            actionLabel="تصفّح جميع السيارات"
                            actionTo={ROUTES.cars}
                        />
                    )}
                </Reveal>

                <Reveal as="section" aria-labelledby="featured-properties" className="mt-6 md:mt-10 lg:mt-14">
                    <SectionHeader
                        id="featured-properties"
                        title="عقارات مميزة"
                        action={
                            <Link to={ROUTES.realEstate} className="shrink-0">
                                <Button size="sm" className="icon-row px-3 py-1.5 md:px-4">
                                    عرض الجميع
                                    <ArrowLeft className="size-3.5" aria-hidden />
                                </Button>
                            </Link>
                        }
                    />
                    {reLoading ? (
                        <LoadingState size="sm" className="py-8" />
                    ) : featuredProperties.length > 0 ? (
                        <FeaturedCarousel>
                            {featuredProperties.map((prop) => (
                                <ListingCardMini
                                    key={prop.id}
                                    {...prop}
                                    to={prop.detailPath || realEstateDetailPath(prop.id)}
                                    className="w-full"
                                />
                            ))}
                        </FeaturedCarousel>
                    ) : (
                        <EmptyState
                            title="لا توجد عقارات مميزة حالياً"
                            description="تصفّح جميع العقارات المتاحة، أو عد لاحقاً للاطلاع على العروض المميزة الجديدة."
                            actionLabel="تصفّح جميع العقارات"
                            actionTo={ROUTES.realEstate}
                        />
                    )}
                </Reveal>

                <section aria-labelledby="services-heading" className="mt-8 pb-8 md:mt-12 md:pb-12 lg:mt-16">
                    <Reveal>
                        <div className="mb-6 flex items-center gap-3 md:mb-8">
                            <div className="h-px flex-1 bg-gold/30" />
                            <h2
                                id="services-heading"
                                className="text-start text-lg font-bold text-dark md:text-2xl lg:text-3xl"
                            >
                                خدماتنا
                            </h2>
                            <div className="h-px flex-1 bg-gold/30" />
                        </div>
                    </Reveal>
                    <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4 lg:gap-6">
                        {services.map(({ icon: Icon, title, description }, index) => (
                            <Reveal key={title} delay={(index % 3) + 1}>
                                <div className="card-interactive-dark rounded-2xl bg-dark p-4 text-center text-surface md:rounded-3xl md:p-6">
                                    <Icon className="mx-auto size-6 text-gold-light md:size-8 lg:size-9" aria-hidden />
                                    <p className="mt-2 text-base font-bold text-gold-light md:text-lg lg:text-xl">
                                        {title}
                                    </p>
                                    <p className="mt-1 text-xs text-surface/70 md:text-sm lg:text-base">
                                        {description}
                                    </p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </section>
            </Container>

            <footer className="bg-dark px-4 py-8 text-start text-surface md:py-12 lg:py-16">
                <Container>
                    <Logo size="md" className="items-start md:hidden" />

                    <div className="hidden gap-10 md:grid md:grid-cols-3 lg:grid-cols-4 lg:gap-12">
                        <div>
                            <Logo size="md" className="items-start" />
                            <p className="mt-3 text-base text-surface/70">
                                منصة إعلانات السيارات والعقارات
                            </p>
                            <SocialLinks className="mt-4 justify-start" size="sm" />
                        </div>
                        <div>
                            <h3 className="mb-3 text-base font-bold text-gold-light">روابط</h3>
                            <nav className="flex flex-col gap-2 text-base" aria-label="روابط التذييل">
                                <Link to={ROUTES.cars} className="cursor-pointer hover:text-gold-light">
                                    السيارات
                                </Link>
                                <Link to={ROUTES.realEstate} className="cursor-pointer hover:text-gold-light">
                                    العقارات
                                </Link>
                                {isAuthenticated ? (
                                    <Link
                                        to={ROUTES.dashboard}
                                        className="cursor-pointer hover:text-gold-light"
                                    >
                                        حسابي
                                    </Link>
                                ) : (
                                    <Link
                                        to={ROUTES.login}
                                        className="cursor-pointer hover:text-gold-light"
                                    >
                                        تسجيل الدخول
                                    </Link>
                                )}
                            </nav>
                        </div>
                        <div>
                            <h3 className="mb-3 text-base font-bold text-gold-light">تواصل</h3>
                            <p className="text-base">
                                <span className="text-gold-light">الهاتف: </span>
                                <PhoneNumber>{CONTACT_PHONE}</PhoneNumber>
                            </p>
                            <p className="mt-1 text-base">
                                <span className="text-gold-light">البريد: </span>
                                <EmailText>info@sarja.com</EmailText>
                            </p>
                        </div>
                    </div>

                    <div className="mt-6 space-y-2 text-base md:hidden">
                        <p>
                            <span className="text-gold-light">الهاتف: </span>
                                <PhoneNumber>{CONTACT_PHONE}</PhoneNumber>
                        </p>
                        <p>
                            <span className="text-gold-light">البريد الإلكتروني: </span>
                            <EmailText>info@sarja.com</EmailText>
                        </p>
                    </div>
                    <p
                        className="mt-6 text-center text-sm text-surface/50 md:mt-8 md:text-base"
                        style={{ textAlign: 'center' }}
                    >
                        © 2026 سرجة — جميع الحقوق محفوظة
                    </p>
                </Container>
            </footer>
        </>
    )
}
