import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Car, Home, TrendingUp, Key, Building2, ArrowLeft } from 'lucide-react'
import { Seo } from '@/components/seo'
import { Button, Logo, PhoneNumber, EmailText } from '@/components/ui'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Container } from '@/components/ui/Container'
import { MobileHeader, SideMenu } from '@/components/layout'
import { FeaturedCarousel } from '@/components/listings/FeaturedCarousel'
import { ListingCardMini } from '@/components/listings/ListingCardMini'
import { MOCK_CARS, MOCK_PROPERTIES } from '@/constants/mockData'
import { getRouteSeo } from '@/constants/seo'
import { ROUTES, carDetailPath, realEstateDetailPath } from '@/constants/routes'
import { buildOrganizationSchema, buildWebSiteSchema } from '@/lib/jsonLd'
import { SocialLinks } from '@/components/ui/SocialLinks'

const seo = getRouteSeo('home')

const services = [
    { icon: TrendingUp, title: 'استثمار', description: 'فرص استثمارية في السيارات والعقارات' },
    { icon: Key, title: 'إيجار', description: 'خيارات إيجار متنوعة بأسعار تنافسية' },
    { icon: Building2, title: 'عقارات', description: 'عقارات سكنية وتجارية وزراعية' },
    { icon: Car, title: 'سيارات', description: 'سيارات للبيع والإيجار بجميع الفئات' },
]

export const LandingPage = () => {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <>
            <Seo {...seo} jsonLd={[buildOrganizationSchema(), buildWebSiteSchema()]} />
            <SideMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

            <MobileHeader onMenuOpen={() => setMenuOpen(true)} />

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
                    <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white md:px-8 lg:px-12">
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
                    </div>
                </section>

                <div className="relative z-10 -mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:-mt-10 md:grid-cols-2 md:gap-6 lg:grid-cols-2 lg:gap-8 xl:mx-auto xl:max-w-3xl">
                    <Link
                        to={ROUTES.cars}
                        className="card-interactive-gold focus-ring cursor-pointer rounded-2xl border-2 border-gold bg-white p-4 text-center shadow-card md:rounded-3xl md:p-6 lg:p-8"
                    >
                        <Car className="mx-auto size-8 text-gold md:size-10 lg:size-12" aria-hidden />
                        <p className="mt-2 text-base font-bold text-dark md:text-lg lg:text-xl">سيارات</p>
                        <p className="mt-1 text-xs text-muted md:text-sm lg:text-base">عرض جميع السيارات</p>
                    </Link>
                    <Link
                        to={ROUTES.realEstate}
                        className="card-interactive-gold focus-ring cursor-pointer rounded-2xl border-2 border-gold bg-white p-4 text-center shadow-card md:rounded-3xl md:p-6 lg:p-8"
                    >
                        <Home className="mx-auto size-8 text-gold md:size-10 lg:size-12" aria-hidden />
                        <p className="mt-2 text-base font-bold text-dark md:text-lg lg:text-xl">عقارات</p>
                        <p className="mt-1 text-xs text-muted md:text-sm lg:text-base">عرض جميع العقارات</p>
                    </Link>
                </div>

                <section aria-labelledby="featured-cars" className="mt-8 md:mt-12 lg:mt-16">
                    <SectionHeader
                        id="featured-cars"
                        title="سيارات مميزة"
                        action={
                            <Link to={ROUTES.cars} className="shrink-0 md:order-first">
                                <Button size="sm" className="icon-row px-3 py-1.5 md:px-4">
                                    عرض الجميع
                                    <ArrowLeft className="size-3.5" aria-hidden />
                                </Button>
                            </Link>
                        }
                    />
                    <FeaturedCarousel>
                        {MOCK_CARS.slice(0, 4).map((car) => (
                            <ListingCardMini
                                key={car.id}
                                {...car}
                                to={carDetailPath(car.id)}
                                className="w-full"
                            />
                        ))}
                    </FeaturedCarousel>
                </section>

                <section aria-labelledby="featured-properties" className="mt-6 md:mt-10 lg:mt-14">
                    <SectionHeader
                        id="featured-properties"
                        title="عقارات مميزة"
                        action={
                            <Link to={ROUTES.realEstate}>
                                <Button size="sm" className="px-3 py-1.5 md:icon-row md:px-4">
                                    عرض الجميع
                                    <ArrowLeft className="hidden size-3.5 md:inline" aria-hidden />
                                </Button>
                            </Link>
                        }
                    />
                    <FeaturedCarousel>
                        {MOCK_PROPERTIES.slice(0, 4).map((prop) => (
                            <ListingCardMini
                                key={prop.id}
                                {...prop}
                                to={realEstateDetailPath(prop.id)}
                                className="w-full"
                            />
                        ))}
                    </FeaturedCarousel>
                </section>

                <section aria-labelledby="services-heading" className="mt-8 pb-8 md:mt-12 md:pb-12 lg:mt-16">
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
                    <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4 lg:gap-6">
                        {services.map(({ icon: Icon, title, description }) => (
                            <div
                                key={title}
                                className="card-interactive-dark rounded-2xl bg-dark p-4 text-center text-surface md:rounded-3xl md:p-6"
                            >
                                <Icon className="mx-auto size-6 text-gold-light md:size-8 lg:size-9" aria-hidden />
                                <p className="mt-2 text-base font-bold text-gold-light md:text-lg lg:text-xl">
                                    {title}
                                </p>
                                <p className="mt-1 text-xs text-surface/70 md:text-sm lg:text-base">
                                    {description}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>
            </Container>

            {/* Landing footer — mobile unchanged, enhanced md+ */}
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
                                <Link to={ROUTES.login} className="cursor-pointer hover:text-gold-light">
                                    تسجيل الدخول
                                </Link>
                            </nav>
                        </div>
                        <div>
                            <h3 className="mb-3 text-base font-bold text-gold-light">تواصل</h3>
                            <p className="text-base">
                                <span className="text-gold-light">الهاتف: </span>
                                <PhoneNumber>+123 456 7890</PhoneNumber>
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
                            <PhoneNumber>+123 456 7890</PhoneNumber>
                        </p>
                        <p>
                            <span className="text-gold-light">البريد الإلكتروني: </span>
                            <EmailText>info@sarja.com</EmailText>
                        </p>
                    </div>
                    <p className="mt-6 text-sm text-surface/50 md:mt-8 md:text-base">
                        جميع الحقوق محفوظة 2024 ©
                    </p>
                </Container>
            </footer>
        </>
    )
}
