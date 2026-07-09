import { useParams } from 'react-router-dom'
import {
    Building2,
    Calendar,
    Car,
    Gauge,
    IdCard,
    MapPin,
    Settings,
    Share2,
    ShieldCheck,
} from 'lucide-react'
import { Seo } from '@/components/seo'
import { Card } from '@/components/ui'
import { LtrText } from '@/components/ui/LtrText'
import { PriceText } from '@/components/ui/PriceText'
import { Container } from '@/components/ui/Container'
import { ImageCarousel } from '@/components/listings/ImageCarousel'
import { InfoGrid, InfoRow } from '@/components/listings/InfoRow'
import { ListingCardMini } from '@/components/listings/ListingCardMini'
import { ContactActions } from '@/components/listings/ContactActions'
import { ContactPanel } from '@/components/listings/ContactPanel'
import { MOCK_CARS } from '@/constants/mockData'
import { getRouteSeo } from '@/constants/seo'
import { carDetailPath } from '@/constants/routes'
import { buildCarListingSchema } from '@/lib/jsonLd'

const baseSeo = getRouteSeo('carDetail')

export const CarDetailPage = () => {
    const { id } = useParams()
    const car = MOCK_CARS.find((c) => c.id === id) ?? MOCK_CARS[0]
    const title = `${baseSeo.title} — ${car.title}`
    const images = [car.image, car.image, car.image, car.image, car.image]
    const similar = MOCK_CARS.filter((c) => c.id !== car.id).slice(0, 4)

    return (
        <>
            <Seo
                title={title}
                description={car.description ?? baseSeo.description}
                path={carDetailPath(id)}
                type="product"
                jsonLd={buildCarListingSchema(car)}
            />

            {/* Mobile hero carousel */}
            <div className="lg:hidden">
                <ImageCarousel images={images} title={car.title} variant="hero" />
            </div>

            <Container className="space-y-4 pb-28 pt-4 md:pb-32 md:pt-6 lg:space-y-6 lg:pb-8 lg:pt-8">
                <div className="detail-page-layout">
                    {/* Desktop gallery */}
                    <div className="hidden lg:block">
                        <ImageCarousel images={images} title={car.title} variant="detail" showBack={false} />
                    </div>

                    {/* Info panel */}
                    <div className="space-y-4 lg:space-y-5">
                        <Card className="flex items-start justify-between">
                            <div className="text-start">
                                <h1 className="text-2xl font-bold text-dark md:text-3xl lg:text-4xl">
                                    <LtrText>{car.title}</LtrText>
                                </h1>
                                <PriceText className="mt-1 block text-lg font-bold text-gold md:text-xl lg:text-2xl">
                                    {car.priceLabel}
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

                        <ContactPanel phone="+963999999999" sellerName="البائع" />
                    </div>
                </div>

                <div className="detail-grid">
                    <Card title="معلومات أساسية" padding={false}>
                        <InfoGrid
                            items={[
                                { label: 'الشركة المصنعة', value: car.manufacturer ?? 'BMW', icon: <Building2 className="size-4" />, ltrValue: true },
                                { label: 'الموديل', value: car.model ?? 'E39', icon: <Car className="size-4" />, ltrValue: true },
                                { label: 'سنة التصنيع', value: String(car.year ?? 2002), icon: <Calendar className="size-4" />, ltrValue: true },
                                { label: 'الصنف', value: car.bodyType ?? 'سيدان', icon: <Car className="size-4" /> },
                                { label: 'المسافة المقطوعة', value: car.mileage ?? '180,000 كم', icon: <Gauge className="size-4" /> },
                            ]}
                        />
                    </Card>

                    <Card title="حالة السيارة">
                        <InfoRow
                            label="نوع الإدخال"
                            value={car.entryType ?? 'نمرة قديمة'}
                            icon={<IdCard className="size-4" />}
                        />
                        <InfoRow
                            label="الحالة الميكانيكية"
                            value={car.mechanicalCondition ?? 'خالية'}
                            icon={<ShieldCheck className="size-4" />}
                        />
                    </Card>

                    <Card title="تفاصيل إضافية">
                        <InfoRow
                            label="الموقع"
                            value={car.location}
                            icon={<MapPin className="size-4" />}
                        />
                        <InfoRow
                            label="ناقل السرعة"
                            value={car.transmission ?? 'أتوماتيك'}
                            icon={<Settings className="size-4" />}
                        />
                    </Card>

                    {car.description && (
                        <Card title="وصف السيارة" className="detail-grid-full">
                            <p className="text-start text-sm leading-relaxed text-muted md:text-base">
                                {car.description}
                            </p>
                        </Card>
                    )}
                </div>

                {similar.length > 0 && (
                    <section aria-labelledby="similar-cars" className="detail-grid-full">
                        <h2
                            id="similar-cars"
                            className="mb-3 text-start text-base font-bold text-dark md:mb-4 md:text-xl lg:mb-6 lg:text-2xl"
                        >
                            سيارات مشابهة
                        </h2>
                        <div className="carousel-grid">
                            {similar.map((c) => (
                                <ListingCardMini key={c.id} {...c} to={carDetailPath(c.id)} />
                            ))}
                        </div>
                    </section>
                )}
            </Container>

            <ContactActions />
        </>
    )
}
