import { Navigate, useParams } from 'react-router-dom'
import {
    Banknote,
    Bed,
    Building2,
    FileText,
    Layers,
    MapPin,
    Square,
} from 'lucide-react'
import { Seo } from '@/components/seo'
import { Card, LoadingState, Reveal } from '@/components/ui'
import { PriceText } from '@/components/ui/PriceText'
import { Container } from '@/components/ui/Container'
import { ImageCarousel } from '@/components/listings/ImageCarousel'
import { InfoRow } from '@/components/listings/InfoRow'
import { ListingCardMini } from '@/components/listings/ListingCardMini'
import { ContactActions } from '@/components/listings/ContactActions'
import { ContactPanel } from '@/components/listings/ContactPanel'
import { ShareButton } from '@/components/listings/ShareButton'
import { ListingReviews } from '@/components/listings/ListingReviews'
import { CONTACT_PHONE } from '@/constants/contact'
import { getRouteSeo, truncateMetaDescription } from '@/constants/seo'
import { carDetailPath, listingDetailPath, realEstateDetailPath } from '@/constants/routes'
import { buildRealEstateListingSchema } from '@/lib/jsonLd'
import { useListing, useRealEstateListings } from '@/hooks/api'
import { hasDisplayValue } from '@/utils/hasDisplayValue'

const baseSeo = getRouteSeo('realEstateDetail')

export const RealEstateDetailPage = () => {
    const { id } = useParams()
    const { data: property, isLoading, isError } = useListing(id, {
        enabled: Boolean(id),
    })
    const { data: similarData } = useRealEstateListings(
        { limit: 8 },
        { enabled: Boolean(property) && property?.kind === 'real-estate' },
    )

    if (isLoading) {
        return (
            <Container>
                <LoadingState fullSection />
            </Container>
        )
    }

    if (isError || !property) {
        return (
            <Container className="py-16">
                <p className="text-start text-sm text-danger">تعذر العثور على الإعلان</p>
            </Container>
        )
    }

    if (property.kind === 'car') {
        return <Navigate to={carDetailPath(property.id)} replace />
    }

    const images =
        property.images?.length > 0
            ? property.images
            : property.image
              ? [property.image]
              : []
    const ogImage = images[0]
    const seoDescription = truncateMetaDescription(
        property.description ||
            `${property.title} — ${property.priceLabel || ''} في ${property.location || 'سوريا'}. ${baseSeo.description}`,
    )
    const similar = (similarData?.listings ?? [])
        .filter((p) => p.id !== property.id && p.kind !== 'car')
        .slice(0, 4)
    const shareUrl =
        typeof window !== 'undefined'
            ? `${window.location.origin}${realEstateDetailPath(id)}`
            : realEstateDetailPath(id)

    const propertyInfoFields = [
        property.type,
        property.offer,
        property.ownership,
        property.priceLabel,
        property.area,
        property.floor,
        property.rooms,
        property.location,
    ]
    const hasPropertyInfo = propertyInfoFields.some((value) => hasDisplayValue(value))

    return (
        <>
            <Seo
                title={property.title}
                description={seoDescription}
                path={realEstateDetailPath(id)}
                image={ogImage}
                type="product"
                jsonLd={buildRealEstateListingSchema(property)}
            />

            <div className="lg:hidden">
                <ImageCarousel images={images} title={property.title} variant="hero" />
            </div>

            <Container className="space-y-4 pb-28 pt-4 md:pb-32 md:pt-6 lg:space-y-6 lg:pb-8 lg:pt-8">
                <Reveal className="detail-page-layout">
                    <div className="hidden lg:block">
                        <ImageCarousel
                            images={images}
                            title={property.title}
                            variant="detail"
                            showBack={false}
                        />
                    </div>

                    <div className="space-y-4 lg:space-y-5">
                        {/* flex-row-reverse: in RTL, title sits physical left; share sits right */}
                        <Card className="flex flex-row-reverse items-start justify-between gap-3">
                            <div className="min-w-0 flex-1 text-start">
                                <h1 dir="rtl" className="wrap-break-word text-2xl font-bold text-dark md:text-3xl lg:text-4xl">
                                    {property.title}
                                </h1>
                                <PriceText className="mt-1 block text-lg font-bold text-gold md:text-xl lg:text-2xl">
                                    {property.priceLabel}
                                </PriceText>
                            </div>
                            <ShareButton
                                title={property.title}
                                text={property.priceLabel}
                                url={shareUrl}
                            />
                        </Card>

                        <ContactPanel
                            phone={property.contactPhone || CONTACT_PHONE}
                            sellerName={property.sellerName}
                        />
                    </div>
                </Reveal>

                <div className="detail-grid">
                    {hasPropertyInfo && (
                        <Reveal delay={1} className="detail-grid-full lg:col-span-1">
                            <Card title="معلومات العقار">
                                <InfoRow label="النوع" value={property.type} icon={<Building2 className="size-4" />} />
                                <InfoRow label="العرض" value={property.offer} icon={<Building2 className="size-4" />} />
                                <InfoRow label="حالة التملك" value={property.ownership} icon={<FileText className="size-4" />} />
                                <InfoRow label="السعر" value={property.priceLabel} icon={<Banknote className="size-4" />} ltrValue />
                                <InfoRow label="مساحة السكن" value={property.area} icon={<Square className="size-4" />} />
                                <InfoRow label="رقم الطابق" value={property.floor} icon={<Layers className="size-4" />} />
                                <InfoRow label="عدد الغرف" value={property.rooms} icon={<Bed className="size-4" />} />
                                <InfoRow label="الموقع" value={property.location} icon={<MapPin className="size-4" />} />
                            </Card>
                        </Reveal>
                    )}

                    {property.description && (
                        <Reveal delay={2}>
                            <Card title="وصف العقار">
                                <div className="mb-2 h-0.5 w-12 bg-gold" />
                                <p className="text-start text-sm leading-relaxed text-muted md:text-base">
                                    {property.description}
                                </p>
                            </Card>
                        </Reveal>
                    )}
                </div>

                {similar.length > 0 && (
                    <Reveal as="section" aria-labelledby="similar-properties" className="detail-grid-full">
                        <h2
                            id="similar-properties"
                            className="mb-3 text-start text-base font-bold text-dark md:mb-4 md:text-xl lg:mb-6 lg:text-2xl"
                        >
                            عقارات مشابهة
                        </h2>
                        <div className="carousel-grid">
                            {similar.map((p) => (
                                <ListingCardMini
                                    key={p.id}
                                    {...p}
                                    to={p.detailPath || listingDetailPath(p)}
                                />
                            ))}
                        </div>
                    </Reveal>
                )}

                <ListingReviews listingId={property.id} />
            </Container>

            <ContactActions phone={property.contactPhone || CONTACT_PHONE} />
        </>
    )
}
