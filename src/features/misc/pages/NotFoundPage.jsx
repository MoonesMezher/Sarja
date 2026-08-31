import { Link } from 'react-router-dom'
import { Car, Home } from 'lucide-react'
import { Seo } from '@/components/seo'
import { Button, Card, Container, Logo } from '@/components/ui'
import { getRouteSeo } from '@/constants/seo'
import { ROUTES } from '@/constants/routes'

/**
 * SPA note: Unknown client-side routes render this page with HTTP 200 from the static host.
 * For a true `404 Not Found` status in production, configure the web server or CDN
 * (e.g. return 404 for missing static assets; serve `index.html` only for app routes).
 */
const seo = getRouteSeo('notFound')

const browseLinks = [
    { to: ROUTES.cars, label: 'تصفّح السيارات', icon: Car },
    { to: ROUTES.realEstate, label: 'تصفّح العقارات', icon: Home },
]

export const NotFoundPage = () => (
    <>
        <Seo {...seo} />
        <Container className="flex min-h-[55vh] items-center justify-center py-10 md:min-h-[60vh] md:py-16 lg:py-20">
            <Card
                padding={false}
                className="w-full max-w-xl overflow-hidden text-center md:max-w-2xl md:rounded-3xl"
            >
                <div className="relative bg-dark px-6 py-10 md:px-10 md:py-12">
                    <div className="absolute inset-0 bg-gold-gradient opacity-10" aria-hidden />
                    <div className="relative">
                        <Logo size="lg" className="mx-auto" />
                        <p
                            className="ltr-isolate mt-6 text-7xl font-bold leading-none text-white tabular-nums md:mt-8 md:text-8xl lg:text-9xl"
                            aria-hidden
                        >
                            404
                        </p>
                    </div>
                </div>

                <div className="px-6 py-8 md:px-10 md:py-10">
                    <h1 className="text-2xl font-bold text-dark md:text-3xl lg:text-4xl">
                        الصفحة غير موجودة
                    </h1>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted md:mt-4 md:text-base">
                        عذراً، الرابط الذي تحاول الوصول إليه غير صحيح أو لم يعد متاحاً. يمكنك
                        العودة للرئيسية أو تصفّح إعلاناتنا.
                    </p>

                    <Link to={ROUTES.home} className="mt-8 inline-block md:mt-10">
                        <Button size="lg" className="min-w-[12rem]">
                            العودة للرئيسية
                        </Button>
                    </Link>

                    <div className="my-8 flex items-center gap-3 md:my-10">
                        <div className="h-px flex-1 bg-gold/30" aria-hidden />
                        <span className="text-sm text-muted">أو تصفّح</span>
                        <div className="h-px flex-1 bg-gold/30" aria-hidden />
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 md:gap-4">
                        {browseLinks.map(({ to, label, icon: Icon }) => (
                            <Link
                                key={to}
                                to={to}
                                className="card-interactive focus-ring icon-row cursor-pointer justify-center rounded-2xl border border-gold-card bg-surface px-4 py-3.5 text-sm font-semibold text-dark transition-colors duration-200 hover:border-gold hover:bg-gold/5 md:py-4 md:text-base"
                            >
                                <Icon className="size-5 text-gold" aria-hidden />
                                {label}
                            </Link>
                        ))}
                    </div>
                </div>
            </Card>
        </Container>
    </>
)
