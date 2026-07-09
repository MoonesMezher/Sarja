import { useState } from 'react'
import { Seo } from '@/components/seo'
import { AuthLayout } from '@/components/layout'
import { Button, Input, Select } from '@/components/ui'
import { FormSection } from '@/components/ui/FormSection'
import {
    CAR_BODY_TYPE_OPTIONS,
    CAR_TRANSMISSION_OPTIONS,
    OFFER_TYPE_OPTIONS,
} from '@/constants/filters'
import { getRouteSeo } from '@/constants/seo'

const seo = getRouteSeo('createCar')

const transmissionFormOptions = CAR_TRANSMISSION_OPTIONS.filter((o) => o.value)
const bodyTypeFormOptions = CAR_BODY_TYPE_OPTIONS.filter((o) => o.value)
const offerFormOptions = OFFER_TYPE_OPTIONS.filter((o) => o.value)

export const CreateCarPage = () => {
    const [form, setForm] = useState({
        title: '',
        manufacturer: '',
        model: '',
        year: '',
        price: '',
        location: '',
        offerType: '',
        transmission: '',
        bodyType: '',
    })

    const update = (key) => (e) => {
        setForm((prev) => ({ ...prev, [key]: e.target.value }))
    }

    return (
        <>
            <Seo {...seo} />
            <AuthLayout title="إضافة إعلان سيارة">
                <p className="mb-6 text-start text-sm text-muted">
                    أضف تفاصيل سيارتك للبيع أو الإيجار
                </p>
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <FormSection title="معلومات أساسية" description="تفاصيل السيارة الرئيسية">
                        <Input
                            id="title"
                            label="عنوان الإعلان"
                            placeholder="مثال: BMW E39"
                            value={form.title}
                            onChange={update('title')}
                        />
                        <Input
                            id="manufacturer"
                            label="الشركة المصنعة"
                            placeholder="BMW"
                            value={form.manufacturer}
                            onChange={update('manufacturer')}
                        />
                        <Input
                            id="model"
                            label="الموديل"
                            placeholder="E39"
                            value={form.model}
                            onChange={update('model')}
                        />
                        <Input
                            id="year"
                            label="سنة التصنيع"
                            type="number"
                            placeholder="2002"
                            value={form.year}
                            onChange={update('year')}
                        />
                        <Select
                            id="offerType"
                            label="نوع العرض"
                            placeholder="اختر نوع العرض"
                            value={form.offerType}
                            onChange={update('offerType')}
                            options={offerFormOptions}
                        />
                        <Select
                            id="transmission"
                            label="ناقل الحركة"
                            placeholder="اختر ناقل الحركة"
                            value={form.transmission}
                            onChange={update('transmission')}
                            options={transmissionFormOptions}
                        />
                        <Select
                            id="bodyType"
                            label="نوع الهيكل"
                            placeholder="اختر نوع الهيكل"
                            value={form.bodyType}
                            onChange={update('bodyType')}
                            options={bodyTypeFormOptions}
                        />
                    </FormSection>

                    <FormSection title="التسعير والموقع">
                        <Input
                            id="price"
                            label="السعر"
                            placeholder="15,000$"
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
