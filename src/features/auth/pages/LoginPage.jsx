import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Mail, Lock } from 'lucide-react'
import { Seo } from '@/components/seo'
import { AuthLayout } from '@/components/layout'
import { Button, Input } from '@/components/ui'
import { getRouteSeo } from '@/constants/seo'
import { ROUTES } from '@/constants/routes'

const seo = getRouteSeo('login')

const loginSchema = z.object({
    email: z.string().email('البريد الإلكتروني غير صالح'),
    password: z.string().min(6, 'كلمة المرور يجب أن تكون 6 أحرف على الأقل'),
})

export const LoginPage = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(loginSchema),
        defaultValues: { email: '', password: '' },
    })

    const onSubmit = (data) => {
        console.log('login', data)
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
                        id="email"
                        label="البريد الإلكتروني"
                        type="email"
                        placeholder="example@email.com"
                        startIcon={<Mail className="size-4" />}
                        error={errors.email?.message}
                        {...register('email')}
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
                            نسيت كلمة المرور؟
                        </p>
                    </div>

                    <Button type="submit" className="mt-4 w-full" size="lg">
                        تسجيل الدخول
                    </Button>
                </form>

                <div className="my-6 flex items-center gap-3">
                    <div className="h-px flex-1 bg-gold/30" />
                    <span className="text-sm text-muted">أو</span>
                    <div className="h-px flex-1 bg-gold/30" />
                </div>

                <Button className="w-full" size="lg">
                    المتابعة باستخدام Google
                </Button>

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
