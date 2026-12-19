import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Car, Home, TrendingUp, Key, Building2, ArrowLeft, Download, Smartphone, Fuel, Star, UserPlus } from 'lucide-react'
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
                    className="py-6 text-center md:py-10 lg:py-14"
                >
                    <Reveal className="mx-auto flex max-w-3xl flex-col items-center px-2 lg:max-w-4xl">
                        <h1
                            id="hero-heading"
                            className="text-2xl font-bold leading-relaxed text-dark sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl"
                        >
                            اعثر على سيارتك أو عقارك المثالي
                        </h1>
                        <p className="mt-2 max-w-2xl text-sm font-semibold text-gold-dark sm:text-base md:mt-3 md:text-lg lg:text-xl">
                            مجموعة واسعة من السيارات والعقارات بأفضل الأسعار
                        </p>
                        <a
                            href="#sarja-app"
                            className="focus-ring mt-4 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/15 px-5 py-2 text-sm font-bold text-gold-dark transition-colors hover:bg-gold/25 md:mt-5 md:text-base"
                        >
                            <Download className="size-4 shrink-0" aria-hidden />
                            تنزيل التطبيق
                        </a>
                    </Reveal>

                    <div className="mx-auto mt-6 grid max-w-5xl grid-cols-3 gap-2.5 sm:gap-4 md:mt-8 md:gap-6 lg:mt-10 lg:gap-8">
                        <Reveal delay={1}>
                            <Link
                                to={ROUTES.cars}
                                className="card-interactive-gold focus-ring flex h-full cursor-pointer flex-col items-center rounded-2xl border border-gold/20 bg-white p-3 text-center shadow-card sm:p-5 md:rounded-3xl md:p-6 lg:p-8"
                            >
                                <div className="flex size-12 items-center justify-center rounded-2xl bg-dark text-gold-light shadow-sm sm:size-14 md:size-16 lg:size-20">
                                    <Car className="size-6 sm:size-7 md:size-8 lg:size-9" aria-hidden />
                                </div>
                                <p className="mt-3 text-sm font-bold text-dark sm:text-base md:mt-4 md:text-lg lg:text-xl">
                                    السيارات
                                </p>
                                <p className="mt-1 text-[11px] leading-snug text-muted sm:text-xs md:text-sm lg:text-base">
                                    شراء، بيع وإيجار
                                </p>
                            </Link>
                        </Reveal>
                        <Reveal delay={2}>
                            <Link
                                to={ROUTES.realEstate}
                                className="card-interactive-gold focus-ring flex h-full cursor-pointer flex-col items-center rounded-2xl border border-gold/20 bg-white p-3 text-center shadow-card sm:p-5 md:rounded-3xl md:p-6 lg:p-8"
                            >
                                <div className="flex size-12 items-center justify-center rounded-2xl bg-dark text-gold-light shadow-sm sm:size-14 md:size-16 lg:size-20">
                                    <Home className="size-6 sm:size-7 md:size-8 lg:size-9" aria-hidden />
                                </div>
                                <p className="mt-3 text-sm font-bold text-dark sm:text-base md:mt-4 md:text-lg lg:text-xl">
                                    العقارات
                                </p>
                                <p className="mt-1 text-[11px] leading-snug text-muted sm:text-xs md:text-sm lg:text-base">
                                    شقق، أراضي واستثمار
                                </p>
                            </Link>
                        </Reveal>
                        <Reveal delay={3}>
                            <a
                                href="#sarja-points"
                                className="card-interactive-gold focus-ring flex h-full cursor-pointer flex-col items-center rounded-2xl border border-gold/20 bg-white p-3 text-center shadow-card sm:p-5 md:rounded-3xl md:p-6 lg:p-8"
                            >
                                <div className="flex size-12 items-center justify-center rounded-2xl bg-dark text-gold-light shadow-sm sm:size-14 md:size-16 lg:size-20">
                                    <Fuel className="size-6 sm:size-7 md:size-8 lg:size-9" aria-hidden />
                                </div>
                                <p className="mt-3 text-sm font-bold text-dark sm:text-base md:mt-4 md:text-lg lg:text-xl">
                                    نقاط سرجا
                                </p>
                                <p className="mt-1 text-[11px] leading-snug text-muted sm:text-xs md:text-sm lg:text-base">
                                    محطة الوقود والمكافآت
                                </p>
                            </a>
                        </Reveal>
                    </div>
                </section>

                <Reveal as="section" id="sarja-app" aria-label="تنزيل تطبيق سرجا" className="mb-6 md:mb-8">
                    <div className="mx-auto max-w-5xl relative overflow-hidden rounded-2xl border border-gold/30 bg-dark p-5 text-white shadow-card md:rounded-3xl md:p-7 lg:p-8">
                        <div className="absolute inset-0 bg-gold-gradient opacity-10" aria-hidden />
                        <div className="relative flex flex-col items-center justify-between gap-5 text-center md:flex-row md:text-start">
                            <div className="max-w-xl">
                                <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/15 px-3 py-1 text-xs font-semibold text-gold-light">
                                    <Smartphone className="size-3.5" aria-hidden />
                                    تطبيق سرجا للهواتف الذكية
                                </div>
                                <h2 className="mt-3 text-xl font-bold text-white md:text-2xl">
                                    حمّل تطبيق سرجا الآن
                                </h2>
                                <p className="mt-1.5 text-sm leading-relaxed text-surface/80 md:text-base">
                                    تصفّح السيارات والعقارات، أضف إعلاناتك، واجمع نقاط سرجا للوقود بسهولة من هاتفك.
                                </p>
                            </div>

                            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
                                <a
                                    href="/apk/sarja_group.apk"
                                    download="sarja_group.apk"
                                    className="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-gold-gradient px-5 py-3 text-sm font-bold text-dark shadow-card transition-transform hover:scale-[1.02] md:text-base"
                                >
                                    <Download className="size-4 shrink-0" aria-hidden />
                                    تنزيل التطبيق (APK)
                                </a>
                                <div
                                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-surface/20 bg-surface/10 px-5 py-3 text-sm font-semibold text-surface/85 md:text-base"
                                    aria-label="Google Play قريباً"
                                >
                                    <Smartphone className="size-4 shrink-0 text-gold-light" aria-hidden />
                                    <span>Google Play</span>
                                    <span className="rounded-full bg-gold/20 px-2 py-0.5 text-xs font-bold text-gold-light">
                                        قريباً
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </Reveal>

                <Reveal as="section" id="sarja-points" aria-label="نقاط سرجا" className="mb-6 md:mb-10">
                    <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-gold/30 bg-dark p-5 text-white shadow-card md:rounded-3xl md:p-7 lg:p-8">
                        <div className="flex flex-col gap-5">
                            <div className="flex items-start gap-4">
                                <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gold-gradient text-white shadow-sm md:size-14">
                                    <Star className="size-6 fill-white md:size-7" aria-hidden />
                                </div>
                                <div className="min-w-0 flex-1 text-start">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="text-sm font-bold text-gold-light md:text-base">
                                            نقاط سرجا
                                        </span>
                                        <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-medium text-surface/80">
                                            حصري للمشتركين
                                        </span>
                                    </div>
                                    <h2 className="mt-1 text-lg font-bold text-white md:text-2xl">
                                        اكسب وقوداً وهدايا مع نقاط سرجا!
                                    </h2>
                                </div>
                            </div>

                            <p className="text-start text-sm leading-relaxed text-surface/80 md:text-base">
                                سجّل حسابك الآن واكسب نقطة عن كل ليتر تعبئة في محطاتنا، واستبدلها بوقود مجاني وجوائز قيّمة.
                            </p>

                            <div className="flex flex-col gap-3 sm:flex-row">
                                <Link
                                    to={isAuthenticated ? ROUTES.dashboard : ROUTES.signup}
                                    className="focus-ring inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-gold-gradient px-5 py-3 text-sm font-bold text-dark shadow-card transition-transform hover:scale-[1.01] md:text-base"
                                >
                                    <UserPlus className="size-4 shrink-0" aria-hidden />
                                    {isAuthenticated ? 'عرض نقاطي في لوحة التحكم' : 'انضم الآن وابدأ بجمع النقاط'}
                                </Link>
                                {!isAuthenticated && (
                                    <Link
                                        to={ROUTES.login}
                                        className="focus-ring inline-flex min-h-11 flex-1 items-center justify-center rounded-xl border border-surface/25 bg-transparent px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-gold/50 hover:bg-white/5 md:text-base"
                                    >
                                        تسجيل الدخول
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                </Reveal>

                {/* App Download CTA already placed above */}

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
                            <Reveal key={title} delay={(index % 3) + 1} className="h-full">
                                <div className="card-interactive-dark flex h-full flex-col items-center justify-center rounded-2xl bg-dark p-4 text-center text-surface md:rounded-3xl md:p-6">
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

            <footer className="border-t border-gold/20 bg-dark px-4 py-10 text-center text-surface md:py-14">
                <Container>
                    <div className="mx-auto grid max-w-4xl gap-8 text-center md:grid-cols-3 md:gap-10">
                        <div className="flex flex-col items-center">
                            <Logo size="md" />
                            <p className="mt-3 text-sm text-surface/75 md:text-base">
                                منصة إعلانات السيارات والعقارات
                            </p>
                            <SocialLinks className="mt-4 justify-center" size="sm" />
                        </div>
                        <div className="flex flex-col items-center">
                            <h3 className="mb-3 text-base font-bold text-gold-light">روابط سريعة</h3>
                            <nav className="flex flex-col items-center gap-2.5 text-sm md:text-base" aria-label="روابط التذييل">
                                <Link to={ROUTES.cars} className="cursor-pointer transition-colors hover:text-gold-light">
                                    السيارات
                                </Link>
                                <Link to={ROUTES.realEstate} className="cursor-pointer transition-colors hover:text-gold-light">
                                    العقارات
                                </Link>
                                <Link to={ROUTES.privacyPolicy} className="cursor-pointer transition-colors hover:text-gold-light">
                                    سياسة الخصوصية
                                </Link>
                                {isAuthenticated ? (
                                    <Link
                                        to={ROUTES.dashboard}
                                        className="cursor-pointer transition-colors hover:text-gold-light"
                                    >
                                        حسابي
                                    </Link>
                                ) : (
                                    <Link
                                        to={ROUTES.login}
                                        className="cursor-pointer transition-colors hover:text-gold-light"
                                    >
                                        تسجيل الدخول
                                    </Link>
                                )}
                            </nav>
                        </div>
                        <div className="flex flex-col items-center">
                            <h3 className="mb-3 text-base font-bold text-gold-light">تواصل معنا</h3>
                            <div className="space-y-2.5 text-sm md:text-base">
                                <p>
                                    <span className="text-gold-light">الهاتف: </span>
                                    <PhoneNumber>{CONTACT_PHONE}</PhoneNumber>
                                </p>
                                <p>
                                    <span className="text-gold-light">البريد: </span>
                                    <EmailText>info@sarja.com</EmailText>
                                </p>
                            </div>
                        </div>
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
