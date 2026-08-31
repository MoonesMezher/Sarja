import { Navigate, useParams } from 'react-router-dom'
import {
    Building2,
    Calendar,
    Car,
    Gauge,
    IdCard,
    MapPin,
    Settings,
    ShieldCheck,
} from 'lucide-react'
import { Seo } from '@/components/seo'
import { Card, LoadingState, Reveal } from '@/components/ui'
import { PriceText } from '@/components/ui/PriceText'
import { Container } from '@/components/ui/Container'
import { ImageCarousel } from '@/components/listings/ImageCarousel'
import { InfoGrid, InfoRow } from '@/components/listings/InfoRow'
import { ListingCardMini } from '@/components/listings/ListingCardMini'
import { ContactActions } from '@/components/listings/ContactActions'
import { ContactPanel } from '@/components/listings/ContactPanel'
import { ShareButton } from '@/components/listings/ShareButton'
import { ListingReviews } from '@/components/listings/ListingReviews'
import { CONTACT_PHONE } from '@/constants/contact'
import { getRouteSeo, truncateMetaDescription } from '@/constants/seo'
import { carDetailPath, listingDetailPath, realEstateDetailPath } from '@/constants/routes'
import { buildCarListingSchema } from '@/lib/jsonLd'
import { useListing, useCarListings } from '@/hooks/api'
import { hasDisplayValue } from '@/utils/hasDisplayValue'

const baseSeo = getRouteSeo('carDetail')

export const CarDetailPage = () => {
    const { id } = useParams()
    const { data: car, isLoading, isError } = useListing(id, { enabled: Boolean(id) })
    const { data: similarData } = useCarListings(
        { limit: 8 },
        { enabled: Boolean(car) && car?.kind === 'car' },
    )

    if (isLoading) {
        return (
            <Container>
                <LoadingState fullSection />
            </Container>
        )
    }

    if (isError || !car) {
        return (
            <Container className="py-16">
                <p className="text-start text-sm text-danger">تعذر العثور على الإعلان</p>
            </Container>
        )
    }

    if (car.kind !== 'car') {
        return <Navigate to={realEstateDetailPath(car.id)} replace />
    }

    const images =
        car.images?.length > 0 ? car.images : car.image ? [car.image] : []
    const ogImage = images[0]
    const seoDescription = truncateMetaDescription(
        car.description ||
            `${car.title} — ${car.priceLabel || ''} في ${car.location || 'سوريا'}. ${baseSeo.description}`,
    )
    const similar = (similarData?.listings ?? [])
        .filter((c) => c.id !== car.id && c.kind === 'car')
        .slice(0, 4)
    const shareUrl =
        typeof window !== 'undefined'
            ? `${window.location.origin}${carDetailPath(id)}`
            : carDetailPath(id)

    const basicInfoItems = [
        { label: 'الشركة المصنعة', value: car.manufacturer, icon: <Building2 className="size-4" />, ltrValue: true },
        { label: 'الموديل', value: car.model, icon: <Car className="size-4" />, ltrValue: true },
        { label: 'سنة التصنيع', value: car.year, icon: <Calendar className="size-4" />, ltrValue: true },
        { label: 'الصنف', value: car.bodyType, icon: <Car className="size-4" /> },
        { label: 'المسافة المقطوعة', value: car.mileage, icon: <Gauge className="size-4" /> },
    ]
    const hasBasicInfo = basicInfoItems.some((item) => hasDisplayValue(item.value))
    const hasCondition =
        hasDisplayValue(car.entryType) || hasDisplayValue(car.mechanicalCondition)
    const hasExtraDetails =
        hasDisplayValue(car.location) || hasDisplayValue(car.transmission)

    return (
        <>
            <Seo
                title={car.title}
                description={seoDescription}
                path={carDetailPath(id)}
                image={ogImage}
                type="product"
                jsonLd={buildCarListingSchema(car)}
            />

            <div className="lg:hidden">
                <ImageCarousel images={images} title={car.title} variant="hero" />
            </div>

            <Container className="space-y-4 pb-28 pt-4 md:pb-32 md:pt-6 lg:space-y-6 lg:pb-8 lg:pt-8">
                <Reveal className="detail-page-layout">
                    <div className="hidden lg:block">
                        <ImageCarousel images={images} title={car.title} variant="detail" showBack={false} />
                    </div>

                    <div className="space-y-4 lg:space-y-5">
                        {/* flex-row-reverse: in RTL, title sits physical left; share sits right */}
                        <Card className="flex flex-row-reverse items-start justify-between gap-3">
                            <div className="min-w-0 flex-1 text-start">
                                <h1 dir="rtl" className="wrap-break-word text-2xl font-bold text-dark md:text-3xl lg:text-4xl">
                                    {car.title}
                                </h1>
                                <PriceText className="mt-1 block text-lg font-bold text-gold md:text-xl lg:text-2xl">
                                    {car.priceLabel}
                                </PriceText>
                            </div>
                            <ShareButton title={car.title} text={car.priceLabel} url={shareUrl} />
                        </Card>

                        <ContactPanel phone={car.contactPhone || CONTACT_PHONE} sellerName={car.sellerName} />
                    </div>
                </Reveal>

                <div className="detail-grid">
                    {hasBasicInfo && (
                        <Reveal delay={1}>
                            <Card title="معلومات أساسية">
                                <InfoGrid items={basicInfoItems} />
                            </Card>
                        </Reveal>
                    )}

                    {hasCondition && (
                        <Reveal delay={2}>
                            <Card title="حالة السيارة">
                                <InfoRow
                                    label="نوع الإدخال"
                                    value={car.entryType}
                                    icon={<IdCard className="size-4" />}
                                />
                                <InfoRow
                                    label="الحالة الميكانيكية"
                                    value={car.mechanicalCondition}
                                    icon={<ShieldCheck className="size-4" />}
                                />
                            </Card>
                        </Reveal>
                    )}

                    {hasExtraDetails && (
                        <Reveal delay={1}>
                            <Card title="تفاصيل إضافية">
                                <InfoRow
                                    label="الموقع"
                                    value={car.location}
                                    icon={<MapPin className="size-4" />}
                                />
                                <InfoRow
                                    label="ناقل السرعة"
                                    value={car.transmission}
                                    icon={<Settings className="size-4" />}
                                />
                            </Card>
                        </Reveal>
                    )}

                    {car.description && (
                        <Reveal className="detail-grid-full" delay={2}>
                            <Card title="وصف السيارة">
                                <p className="text-start text-sm leading-relaxed text-muted md:text-base">
                                    {car.description}
                                </p>
                            </Card>
                        </Reveal>
                    )}
                </div>

                {similar.length > 0 && (
                    <Reveal as="section" aria-labelledby="similar-cars" className="detail-grid-full">
                        <h2
                            id="similar-cars"
                            className="mb-3 text-start text-base font-bold text-dark md:mb-4 md:text-xl lg:mb-6 lg:text-2xl"
                        >
                            سيارات مشابهة
                        </h2>
                        <div className="carousel-grid">
                            {similar.map((c) => (
                                <ListingCardMini
                                    key={c.id}
                                    {...c}
                                    to={c.detailPath || listingDetailPath(c)}
                                />
                            ))}
                        </div>
                    </Reveal>
                )}

                <ListingReviews listingId={car.id} />
            </Container>

            <ContactActions phone={car.contactPhone || CONTACT_PHONE} />
        </>
    )
}
