import { useNavigate, useLocation, Link, Navigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'
import { Phone, Lock } from 'lucide-react'
import { Seo } from '@/components/seo'
import { AuthLayout } from '@/components/layout'
import { Button, Input, LoadingState } from '@/components/ui'
import { getRouteSeo } from '@/constants/seo'
import { ROUTES } from '@/constants/routes'
import { useAuth } from '@/context/AuthContext'
import { getApiErrorMessage } from '@/utils'

const seo = getRouteSeo('login')

const loginSchema = z.object({
    phone: z.string().min(8, 'رقم الهاتف مطلوب'),
    password: z.string().min(6, 'كلمة المرور يجب أن تكون 6 أحرف على الأقل'),
})

export const LoginPage = () => {
    const { login, isAuthenticated, isAdmin, isBootstrapping } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()
    const [apiError, setApiError] = useState('')
    const [submitting, setSubmitting] = useState(false)

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(loginSchema),
        defaultValues: { phone: '', password: '' },
    })

    const onSubmit = async (data) => {
        setApiError('')
        setSubmitting(true)
        try {
            const user = await login(data.phone, data.password)
            const dest =
                location.state?.from || (user?.role === 'admin' ? ROUTES.admin : ROUTES.dashboard)
            navigate(dest, { replace: true })
        } catch (err) {
            setApiError(getApiErrorMessage(err) || 'فشل تسجيل الدخول')
        } finally {
            setSubmitting(false)
        }
    }

    if (isBootstrapping) {
        return (
            <>
                <Seo {...seo} />
                <LoadingState fullSection label="جاري استعادة الجلسة..." />
            </>
        )
    }

    if (isAuthenticated) {
        const dest = location.state?.from || (isAdmin ? ROUTES.admin : ROUTES.dashboard)
        return <Navigate to={dest} replace />
    }

    return (
        <>
            <Seo {...seo} />
            <AuthLayout>
                <div className="mb-6 text-start">
                    <h1 className="text-2xl font-bold text-dark">مرحباً بعودتك</h1>
                    <p className="mt-1 text-sm text-muted">
                        قم بتسجيل الدخول للوصول إلى حسابك
                    </p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <Input
                        id="phone"
                        label="رقم الهاتف"
                        type="tel"
                        placeholder="09XXXXXXXX"
                        startIcon={<Phone className="size-4" />}
                        error={errors.phone?.message}
                        {...register('phone')}
                    />
                    <div>
                        <Input
                            id="password"
                            label="كلمة المرور"
                            showPasswordToggle
                            startIcon={<Lock className="size-4" />}
                            error={errors.password?.message}
                            {...register('password')}
                        />
                        <p className="mt-2 text-start text-xs font-semibold text-dark">
                            <Link to={ROUTES.forgotPassword} className="text-gold hover:underline">
                                نسيت كلمة المرور؟
                            </Link>
                        </p>
                    </div>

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
                        {submitting ? 'جاري الدخول...' : 'تسجيل الدخول'}
                    </Button>
                </form>

                <p className="mt-8 text-center text-sm text-muted">
                    ليس لديك حساب؟{' '}
                    <Link to={ROUTES.signup} className="font-bold text-gold">
                        إنشاء حساب
                    </Link>
                </p>
            </AuthLayout>
        </>
    )
}
