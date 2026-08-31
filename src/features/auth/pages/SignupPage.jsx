import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Mail, Lock, MapPin, Phone, UserPen, KeyRound } from 'lucide-react'
import { Seo } from '@/components/seo'
import { AuthLayout } from '@/components/layout'
import { Button, Input } from '@/components/ui'
import { getRouteSeo } from '@/constants/seo'
import { ROUTES } from '@/constants/routes'
import { useAuth } from '@/context/AuthContext'
import {
    resendRegisterOtp,
    sendRegisterOtp,
    verifyRegistrationCode,
} from '@/services/api'
import { getApiErrorMessage, splitFullName } from '@/utils'

const seo = getRouteSeo('signup')
const RESEND_COOLDOWN_SEC = 60

const phoneSchema = z.object({
    phone: z.string().min(8, 'رقم الهاتف مطلوب'),
})

const otpSchema = z.object({
    code: z.string().min(4, 'أدخل رمز التحقق').max(8, 'رمز التحقق غير صالح'),
})

const detailsSchema = z
    .object({
        fullName: z.string().min(5, 'الاسم الثلاثي مطلوب'),
        email: z.string().email('البريد الإلكتروني غير صالح'),
        address: z.string().min(3, 'العنوان مطلوب'),
        password: z.string().min(8, 'كلمة المرور يجب أن تكون 8 أحرف على الأقل'),
        confirmPassword: z.string().min(1, 'تأكيد كلمة المرور مطلوب'),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'كلمتا المرور غير متطابقتين',
        path: ['confirmPassword'],
    })

export const SignupPage = () => {
    /** @type {['phone' | 'otp' | 'details', Function]} */
    const [step, setStep] = useState('phone')
    const [phone, setPhone] = useState('')
    const [verifiedCode, setVerifiedCode] = useState('')
    const [apiError, setApiError] = useState('')
    const [submitting, setSubmitting] = useState(false)
    const [cooldown, setCooldown] = useState(0)
    const { register: registerUser } = useAuth()
    const navigate = useNavigate()

    const phoneForm = useForm({
        resolver: zodResolver(phoneSchema),
        defaultValues: { phone: '' },
    })
    const otpForm = useForm({
        resolver: zodResolver(otpSchema),
        defaultValues: { code: '' },
    })
    const detailsForm = useForm({
        resolver: zodResolver(detailsSchema),
        defaultValues: {
            fullName: '',
            email: '',
            address: '',
            password: '',
            confirmPassword: '',
        },
    })

    useEffect(() => {
        if (cooldown <= 0) return undefined
        const id = setInterval(() => setCooldown((c) => Math.max(0, c - 1)), 1000)
        return () => clearInterval(id)
    }, [cooldown])

    const startCooldown = () => setCooldown(RESEND_COOLDOWN_SEC)

    const onSendOtp = async (data) => {
        setApiError('')
        setSubmitting(true)
        try {
            await sendRegisterOtp({ phone: data.phone })
            setPhone(data.phone)
            setStep('otp')
            startCooldown()
        } catch (err) {
            setApiError(getApiErrorMessage(err) || 'تعذر إرسال رمز التحقق')
        } finally {
            setSubmitting(false)
        }
    }

    const onVerifyOtp = async (data) => {
        setApiError('')
        setSubmitting(true)
        try {
            await verifyRegistrationCode({ phone, code: data.code })
            setVerifiedCode(data.code)
            setStep('details')
        } catch (err) {
            setApiError(getApiErrorMessage(err) || 'رمز التحقق غير صالح أو منتهٍ')
        } finally {
            setSubmitting(false)
        }
    }

    const onResend = async () => {
        if (cooldown > 0 || submitting) return
        setApiError('')
        setSubmitting(true)
        try {
            await resendRegisterOtp({ phone })
            startCooldown()
        } catch (err) {
            setApiError(getApiErrorMessage(err) || 'تعذر إعادة إرسال الرمز')
        } finally {
            setSubmitting(false)
        }
    }

    const onRegister = async (data) => {
        setApiError('')
        setSubmitting(true)
        try {
            const { firstName, middleName, lastName } = splitFullName(data.fullName)
            await registerUser({
                firstName,
                middleName,
                lastName,
                phone,
                code: verifiedCode,
                location: data.address,
                email: data.email,
                password: data.password,
            })
            navigate(ROUTES.dashboard, { replace: true })
        } catch (err) {
            setApiError(getApiErrorMessage(err) || 'فشل إنشاء الحساب')
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <>
            <Seo {...seo} />
            <AuthLayout>
                {step === 'phone' && (
                    <>
                        <div className="mb-6 text-start">
                            <h1 className="text-2xl font-bold text-dark">إنشاء حساب</h1>
                            <p className="mt-1 text-sm text-muted">
                                أدخل رقم هاتفك لإرسال رمز التحقق
                            </p>
                        </div>
                        <form onSubmit={phoneForm.handleSubmit(onSendOtp)} className="space-y-4">
                            <Input
                                id="phone"
                                label="رقم الهاتف"
                                type="tel"
                                placeholder="09XXXXXXXX"
                                startIcon={<Phone className="size-4" />}
                                error={phoneForm.formState.errors.phone?.message}
                                {...phoneForm.register('phone')}
                            />
                            {apiError && (
                                <p className="text-start text-sm text-danger" role="alert">
                                    {apiError}
                                </p>
                            )}
                            <Button
                                type="submit"
                                className="mt-6 w-full"
                                size="lg"
                                loading={submitting}
                                disabled={submitting}
                            >
                                {submitting ? 'جاري الإرسال...' : 'إرسال رمز التحقق'}
                            </Button>
                        </form>
                    </>
                )}

                {step === 'otp' && (
                    <>
                        <div className="mb-6 text-start">
                            <h1 className="text-2xl font-bold text-dark">تأكيد الرقم</h1>
                            <p className="mt-1 text-sm text-muted">
                                أدخل الرمز المرسل إلى {phone}
                            </p>
                        </div>
                        <form onSubmit={otpForm.handleSubmit(onVerifyOtp)} className="space-y-4">
                            <Input
                                id="code"
                                label="رمز التحقق"
                                inputMode="numeric"
                                placeholder="123456"
                                startIcon={<KeyRound className="size-4" />}
                                error={otpForm.formState.errors.code?.message}
                                {...otpForm.register('code')}
                            />
                            {apiError && (
                                <p className="text-start text-sm text-danger" role="alert">
                                    {apiError}
                                </p>
                            )}
                            <Button
                                type="submit"
                                className="mt-4 w-full"
                                size="lg"
                                loading={submitting}
                                disabled={submitting}
                            >
                                {submitting ? 'جاري التحقق...' : 'تأكيد الرمز'}
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                className="w-full"
                                disabled={submitting || cooldown > 0}
                                onClick={onResend}
                            >
                                {cooldown > 0
                                    ? `إعادة الإرسال بعد ${cooldown} ث`
                                    : 'إعادة إرسال الرمز'}
                            </Button>
                            <button
                                type="button"
                                className="w-full text-sm text-muted underline"
                                onClick={() => {
                                    setStep('phone')
                                    setApiError('')
                                }}
                            >
                                تغيير رقم الهاتف
                            </button>
                        </form>
                    </>
                )}

                {step === 'details' && (
                    <>
                        <div className="mb-6 text-start">
                            <h1 className="text-2xl font-bold text-dark">إكمال التسجيل</h1>
                            <p className="mt-1 text-sm text-muted">
                                أكمل بياناتك لإنشاء الحساب
                            </p>
                        </div>
                        <form
                            onSubmit={detailsForm.handleSubmit(onRegister)}
                            className="space-y-4"
                        >
                            <Input
                                id="fullName"
                                label="الاسم الثلاثي"
                                placeholder="أدخل اسمك الكامل"
                                startIcon={<UserPen className="size-4" />}
                                error={detailsForm.formState.errors.fullName?.message}
                                {...detailsForm.register('fullName')}
                            />
                            <Input
                                id="email"
                                label="البريد الإلكتروني"
                                type="email"
                                placeholder="example@email.com"
                                startIcon={<Mail className="size-4" />}
                                error={detailsForm.formState.errors.email?.message}
                                {...detailsForm.register('email')}
                            />
                            <Input
                                id="address"
                                label="عنوان السكن"
                                placeholder="أدخل عنوان السكن"
                                startIcon={<MapPin className="size-4" />}
                                error={detailsForm.formState.errors.address?.message}
                                {...detailsForm.register('address')}
                            />
                            <Input
                                id="password"
                                label="كلمة المرور"
                                showPasswordToggle
                                startIcon={<Lock className="size-4" />}
                                error={detailsForm.formState.errors.password?.message}
                                {...detailsForm.register('password')}
                            />
                            <Input
                                id="confirmPassword"
                                label="تأكيد كلمة المرور"
                                showPasswordToggle
                                startIcon={<Lock className="size-4" />}
                                error={detailsForm.formState.errors.confirmPassword?.message}
                                {...detailsForm.register('confirmPassword')}
                            />
                            {apiError && (
                                <p className="text-start text-sm text-danger" role="alert">
                                    {apiError}
                                </p>
                            )}
                            <Button
                                type="submit"
                                className="mt-6 w-full"
                                size="lg"
                                loading={submitting}
                                disabled={submitting}
                            >
                                {submitting ? 'جاري الإنشاء...' : 'إنشاء حساب'}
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
