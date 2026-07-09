import { useState } from 'react'
import { Seo } from '@/components/seo'
import { AuthLayout } from '@/components/layout'
import { Button, Input, Select } from '@/components/ui'
import { FormSection } from '@/components/ui/FormSection'
import { OFFER_TYPE_OPTIONS, REAL_ESTATE_TYPE_OPTIONS } from '@/constants/filters'
import { getRouteSeo } from '@/constants/seo'

const seo = getRouteSeo('createRealEstate')

const propertyTypeOptions = REAL_ESTATE_TYPE_OPTIONS.filter((o) => o.value)
const offerFormOptions = OFFER_TYPE_OPTIONS.filter((o) => o.value)

export const CreateRealEstatePage = () => {
    const [form, setForm] = useState({
        title: '',
        propertyType: '',
        area: '',
        rooms: '',
        price: '',
        location: '',
        offerType: '',
    })

    const update = (key) => (e) => {
        setForm((prev) => ({ ...prev, [key]: e.target.value }))
    }

    return (
        <>
            <Seo {...seo} />
            <AuthLayout title="إضافة إعلان عقار">
                <p className="mb-6 text-start text-sm text-muted">
                    أضف تفاصيل عقارك للبيع أو الإيجار أو الاستثمار
                </p>
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <FormSection title="معلومات العقار" description="التفاصيل الرئيسية للعقار">
                        <Input
                            id="title"
                            label="عنوان الإعلان"
                            placeholder="مثال: شقة سكنية"
                            value={form.title}
                            onChange={update('title')}
                        />
                        <Select
                            id="propertyType"
                            label="نوع العقار"
                            placeholder="اختر نوع العقار"
                            value={form.propertyType}
                            onChange={update('propertyType')}
                            options={propertyTypeOptions}
                        />
                        <Select
                            id="offerType"
                            label="نوع العرض"
                            placeholder="اختر نوع العرض"
                            value={form.offerType}
                            onChange={update('offerType')}
                            options={offerFormOptions}
                        />
                        <Input
                            id="area"
                            label="المساحة"
                            placeholder="120 م²"
                            value={form.area}
                            onChange={update('area')}
                        />
                        <Input
                            id="rooms"
                            label="عدد الغرف"
                            placeholder="3 غرف"
                            value={form.rooms}
                            onChange={update('rooms')}
                        />
                    </FormSection>

                    <FormSection title="التسعير والموقع">
                        <Input
                            id="price"
                            label="السعر"
                            placeholder="$20,000"
                            value={form.price}
                            onChange={update('price')}
                        />
                        <Input
                            id="location"
                            label="الموقع"
                            placeholder="المدينة . المنطقة"
                            value={form.location}
                            onChange={update('location')}
                        />
                    </FormSection>

                    <Button type="submit" className="mt-2 w-full md:max-w-xs md:ms-auto md:me-0" size="lg">
                        نشر الإعلان
                    </Button>
                </form>
            </AuthLayout>
        </>
    )
}
