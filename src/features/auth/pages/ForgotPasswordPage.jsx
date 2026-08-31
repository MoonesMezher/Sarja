import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Phone, Lock, KeyRound } from 'lucide-react'
import { Seo } from '@/components/seo'
import { AuthLayout } from '@/components/layout'
import { Button, Input } from '@/components/ui'
import { ROUTES } from '@/constants/routes'
import {
    forgotPassword,
    resendResetPasswordOtp,
    resetPassword,
    verifyResetCode,
} from '@/services/api'
import { getApiErrorMessage } from '@/utils'

const RESEND_COOLDOWN_SEC = 60

const phoneSchema = z.object({
    phone: z.string().min(8, 'رقم الهاتف مطلوب'),
})

const otpSchema = z.object({
    code: z.string().min(4, 'أدخل رمز التحقق').max(8, 'رمز التحقق غير صالح'),
})

const passwordSchema = z
    .object({
        newPassword: z.string().min(8, 'كلمة المرور يجب أن تكون 8 أحرف على الأقل'),
        confirmPassword: z.string().min(1, 'تأكيد كلمة المرور مطلوب'),
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
        message: 'كلمتا المرور غير متطابقتين',
        path: ['confirmPassword'],
    })

export const ForgotPasswordPage = () => {
    const [step, setStep] = useState('phone')
    const [phone, setPhone] = useState('')
    const [apiError, setApiError] = useState('')
    const [success, setSuccess] = useState('')
    const [submitting, setSubmitting] = useState(false)
    const [cooldown, setCooldown] = useState(0)
    const navigate = useNavigate()

    const phoneForm = useForm({
        resolver: zodResolver(phoneSchema),
        defaultValues: { phone: '' },
    })
    const otpForm = useForm({
        resolver: zodResolver(otpSchema),
        defaultValues: { code: '' },
    })
    const passwordForm = useForm({
        resolver: zodResolver(passwordSchema),
        defaultValues: { newPassword: '', confirmPassword: '' },
    })

    useEffect(() => {
        if (cooldown <= 0) return undefined
        const id = setInterval(() => setCooldown((c) => Math.max(0, c - 1)), 1000)
        return () => clearInterval(id)
    }, [cooldown])

    const startCooldown = () => setCooldown(RESEND_COOLDOWN_SEC)

    const onRequest = async (data) => {
        setApiError('')
        setSuccess('')
        setSubmitting(true)
        try {
            await forgotPassword({ phone: data.phone })
            setPhone(data.phone)
            setStep('otp')
            startCooldown()
        } catch (err) {
            setApiError(getApiErrorMessage(err) || 'تعذر إرسال رمز الاستعادة')
        } finally {
            setSubmitting(false)
        }
    }

    const onVerify = async (data) => {
        setApiError('')
        setSubmitting(true)
        try {
            await verifyResetCode({ phone, code: data.code })
            setStep('password')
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
            await resendResetPasswordOtp({ phone })
            startCooldown()
        } catch (err) {
            setApiError(getApiErrorMessage(err) || 'تعذر إعادة إرسال الرمز')
        } finally {
            setSubmitting(false)
        }
    }

    const onReset = async (data) => {
        setApiError('')
        setSubmitting(true)
        try {
            await resetPassword({ phone, newPassword: data.newPassword })
            setSuccess('تم تعيين كلمة المرور بنجاح. يمكنك تسجيل الدخول الآن.')
            setTimeout(() => navigate(ROUTES.login, { replace: true }), 1200)
        } catch (err) {
            setApiError(getApiErrorMessage(err) || 'تعذر تعيين كلمة المرور')
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <>
            <Seo
                title="استعادة كلمة المرور | سرجة"
                description="استعادة كلمة مرور حساب سرجة"
                path={ROUTES.forgotPassword}
                noindex
            />
            <AuthLayout>
                <div className="mb-6 text-start">
                    <h1 className="text-2xl font-bold text-dark">استعادة كلمة المرور</h1>
                    <p className="mt-1 text-sm text-muted">
                        {step === 'phone' && 'أدخل رقم الهاتف المرتبط بحسابك'}
                        {step === 'otp' && `أدخل الرمز المرسل إلى ${phone}`}
                        {step === 'password' && 'أدخل كلمة المرور الجديدة'}
                    </p>
                </div>

                {step === 'phone' && (
                    <form onSubmit={phoneForm.handleSubmit(onRequest)} className="space-y-4">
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
                            className="mt-4 w-full"
                            size="lg"
                            loading={submitting}
                            disabled={submitting}
                        >
                            إرسال رمز التحقق
                        </Button>
                    </form>
                )}

                {step === 'otp' && (
                    <form onSubmit={otpForm.handleSubmit(onVerify)} className="space-y-4">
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
                            تأكيد الرمز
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
                    </form>
                )}

                {step === 'password' && (
                    <form onSubmit={passwordForm.handleSubmit(onReset)} className="space-y-4">
                        <Input
                            id="newPassword"
                            label="كلمة المرور الجديدة"
                            showPasswordToggle
                            startIcon={<Lock className="size-4" />}
                            error={passwordForm.formState.errors.newPassword?.message}
                            {...passwordForm.register('newPassword')}
                        />
                        <Input
                            id="confirmPassword"
                            label="تأكيد كلمة المرور"
                            showPasswordToggle
                            startIcon={<Lock className="size-4" />}
                            error={passwordForm.formState.errors.confirmPassword?.message}
                            {...passwordForm.register('confirmPassword')}
                        />
                        {apiError && (
                            <p className="text-start text-sm text-danger" role="alert">
                                {apiError}
                            </p>
                        )}
                        {success && (
                            <p className="text-start text-sm text-success" role="status">
                                {success}
                            </p>
                        )}
                        <Button
                            type="submit"
                            className="mt-4 w-full"
                            size="lg"
                            loading={submitting}
                            disabled={submitting}
                        >
                            حفظ كلمة المرور
                        </Button>
                    </form>
                )}

                <p className="mt-8 text-center text-sm text-muted">
                    <Link to={ROUTES.login} className="font-bold text-gold">
                        العودة لتسجيل الدخول
                    </Link>
                </p>
            </AuthLayout>
        </>
    )
}
