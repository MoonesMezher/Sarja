import { useParams } from 'react-router-dom'
import {
    Banknote,
    Bed,
    Building2,
    FileText,
    Layers,
    MapPin,
    Share2,
    Square,
} from 'lucide-react'
import { Seo } from '@/components/seo'
import { Card } from '@/components/ui'
import { PriceText } from '@/components/ui/PriceText'
import { Container } from '@/components/ui/Container'
import { ImageCarousel } from '@/components/listings/ImageCarousel'
import { InfoRow } from '@/components/listings/InfoRow'
import { ListingCardMini } from '@/components/listings/ListingCardMini'
import { ContactActions } from '@/components/listings/ContactActions'
import { ContactPanel } from '@/components/listings/ContactPanel'
import { MOCK_PROPERTIES } from '@/constants/mockData'
import { getRouteSeo } from '@/constants/seo'
import { realEstateDetailPath } from '@/constants/routes'
import { buildRealEstateListingSchema } from '@/lib/jsonLd'

const baseSeo = getRouteSeo('realEstateDetail')

export const RealEstateDetailPage = () => {
    const { id } = useParams()
    const property = MOCK_PROPERTIES.find((p) => p.id === id) ?? MOCK_PROPERTIES[0]
    const title = `${baseSeo.title} — ${property.title}`
    const images = [property.image, property.image, property.image, property.image, property.image]
    const similar = MOCK_PROPERTIES.filter((p) => p.id !== property.id).slice(0, 4)

    return (
        <>
            <Seo
                title={title}
                description={property.description ?? baseSeo.description}
                path={realEstateDetailPath(id)}
                type="product"
                jsonLd={buildRealEstateListingSchema(property)}
            />

            <div className="lg:hidden">
                <ImageCarousel images={images} title={property.title} variant="hero" />
            </div>

            <Container className="space-y-4 pb-28 pt-4 md:pb-32 md:pt-6 lg:space-y-6 lg:pb-8 lg:pt-8">
                <div className="detail-page-layout">
                    <div className="hidden lg:block">
                        <ImageCarousel
                            images={images}
                            title={property.title}
                            variant="detail"
                            showBack={false}
                        />
                    </div>

                    <div className="space-y-4 lg:space-y-5">
                        <Card className="flex items-start justify-between">
                            <div className="text-start">
                                <h1 className="text-2xl font-bold text-dark md:text-3xl lg:text-4xl">
                                    {property.title}
                                </h1>
                                <PriceText className="mt-1 block text-lg font-bold text-gold md:text-xl lg:text-2xl">
                                    {property.priceLabel}
                                </PriceText>
                            </div>
                            <button
                                type="button"
                                aria-label="مشاركة"
                                className="focus-ring shrink-0 cursor-pointer rounded-lg p-1 text-gold transition-colors hover:bg-gold/10"
                            >
                                <Share2 className="size-5 md:size-6" />
                            </button>
                        </Card>

                        <ContactPanel />
                    </div>
                </div>

                <div className="detail-grid">
                    <Card title="معلومات العقار" className="detail-grid-full lg:col-span-1">
                        <InfoRow label="النوع" value={property.type ?? 'سكني - شقة'} icon={<Building2 className="size-4" />} />
                        <InfoRow label="العرض" value={property.offer ?? 'بيع'} icon={<Building2 className="size-4" />} />
                        <InfoRow label="حالة التملك" value={property.ownership ?? 'سند تمليك'} icon={<FileText className="size-4" />} />
                        <InfoRow label="السعر" value={property.priceLabel} icon={<Banknote className="size-4" />} ltrValue />
                        <InfoRow label="مساحة السكن" value={property.area ?? '120 م²'} icon={<Square className="size-4" />} />
                        <InfoRow label="رقم الطابق" value={property.floor ?? 'طابق 3 من اصل 5'} icon={<Layers className="size-4" />} />
                        <InfoRow label="عدد الغرف" value={property.rooms ?? '3 غرف (غرفتين نوم + صالون )'} icon={<Bed className="size-4" />} />
                        <InfoRow label="الموقع" value={property.location} icon={<MapPin className="size-4" />} />
                    </Card>

                    {property.description && (
                        <Card title="وصف العقار">
                            <div className="mb-2 h-0.5 w-12 bg-gold" />
                            <p className="text-start text-sm leading-relaxed text-muted md:text-base">
                                {property.description}
                            </p>
                        </Card>
                    )}
                </div>

                {similar.length > 0 && (
                    <section aria-labelledby="similar-properties" className="detail-grid-full">
                        <h2
                            id="similar-properties"
                            className="mb-3 text-start text-base font-bold text-dark md:mb-4 md:text-xl lg:mb-6 lg:text-2xl"
                        >
                            عقارات مشابهة
                        </h2>
                        <div className="carousel-grid">
                            {similar.map((p) => (
                                <ListingCardMini key={p.id} {...p} to={realEstateDetailPath(p.id)} />
                            ))}
                        </div>
                    </section>
                )}
            </Container>

            <ContactActions />
        </>
    )
}
