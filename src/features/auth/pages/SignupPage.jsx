import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Mail, Lock, MapPin, Phone, UserPen } from 'lucide-react'
import { Seo } from '@/components/seo'
import { AuthLayout } from '@/components/layout'
import { Button, Input } from '@/components/ui'
import { getRouteSeo } from '@/constants/seo'
import { ROUTES } from '@/constants/routes'

const seo = getRouteSeo('signup')

const step1Schema = z.object({
    fullName: z.string().min(5, 'الاسم الكامل مطلوب'),
    email: z.string().email('البريد الإلكتروني غير صالح'),
    phone: z.string().min(8, 'رقم الهاتف مطلوب'),
    address: z.string().min(3, 'العنوان مطلوب'),
})

const step2Schema = z
    .object({
        password: z.string().min(6, 'كلمة المرور يجب أن تكون 6 أحرف على الأقل'),
        confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'كلمتا المرور غير متطابقتين',
        path: ['confirmPassword'],
    })

export const SignupPage = () => {
    const [step, setStep] = useState(1)
    const [step1Data, setStep1Data] = useState(null)

    const step1Form = useForm({
        resolver: zodResolver(step1Schema),
        defaultValues: { fullName: '', email: '', phone: '', address: '' },
    })

    const step2Form = useForm({
        resolver: zodResolver(step2Schema),
        defaultValues: { password: '', confirmPassword: '' },
    })

    const onStep1 = (data) => {
        setStep1Data(data)
        setStep(2)
    }

    const onStep2 = (data) => {
        console.log('signup', { ...step1Data, ...data })
    }

    return (
        <>
            <Seo {...seo} />
            <AuthLayout>
                {step === 1 ? (
                    <>
                        <div className="mb-6 text-start">
                            <h1 className="text-2xl font-bold text-dark">إنشاء حساب</h1>
                            <p className="mt-1 text-sm text-muted">
                                أنشئ حسابك للوصول إلى جميع الخدمات
                            </p>
                        </div>
                        <form onSubmit={step1Form.handleSubmit(onStep1)} className="space-y-4">
                            <Input
                                id="fullName"
                                label="الاسم الثلاثي"
                                placeholder="أدخل اسمك الكامل"
                                startIcon={<UserPen className="size-4" />}
                                error={step1Form.formState.errors.fullName?.message}
                                {...step1Form.register('fullName')}
                            />
                            <Input
                                id="email"
                                label="البريد الإلكتروني"
                                type="email"
                                placeholder="example@email.com"
                                startIcon={<Mail className="size-4" />}
                                error={step1Form.formState.errors.email?.message}
                                {...step1Form.register('email')}
                            />
                            <Input
                                id="phone"
                                label="رقم الهاتف"
                                type="tel"
                                placeholder="+963 XXX XXX XXX"
                                startIcon={<Phone className="size-4" />}
                                error={step1Form.formState.errors.phone?.message}
                                {...step1Form.register('phone')}
                            />
                            <Input
                                id="address"
                                label="عنوان السكن"
                                placeholder="أدخل عنوان السكن"
                                startIcon={<MapPin className="size-4" />}
                                error={step1Form.formState.errors.address?.message}
                                {...step1Form.register('address')}
                            />
                            <Button type="submit" className="mt-6 w-full" size="lg">
                                التالي
                            </Button>
                        </form>
                    </>
                ) : (
                    <>
                        <div className="mb-6 text-start">
                            <h1 className="text-2xl font-bold text-dark">تأمين الحساب</h1>
                        </div>
                        <form onSubmit={step2Form.handleSubmit(onStep2)} className="space-y-4">
                            <Input
                                id="password"
                                label="كلمة المرور"
                                showPasswordToggle
                                startIcon={<Lock className="size-4" />}
                                error={step2Form.formState.errors.password?.message}
                                {...step2Form.register('password')}
                            />
                            <Input
                                id="confirmPassword"
                                label="تأكيد كلمة المرور"
                                showPasswordToggle
                                startIcon={<Lock className="size-4" />}
                                error={step2Form.formState.errors.confirmPassword?.message}
                                {...step2Form.register('confirmPassword')}
                            />
                            <Button type="submit" className="mt-8 w-full" size="lg">
                                إنشاء حساب
                            </Button>
                        </form>
                    </>
                )}

                <p className="mt-8 text-center text-sm text-muted">
                    لديك حساب؟{' '}
                    <Link to={ROUTES.login} className="font-bold text-gold">
                        سجّل الدخول
                    </Link>
                </p>
            </AuthLayout>
        </>
    )
}
