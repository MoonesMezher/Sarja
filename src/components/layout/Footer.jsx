import { Link } from 'react-router-dom'
import { Car, Home, LogIn, Mail, Phone, ShieldCheck, User } from 'lucide-react'
import { Logo } from '@/components/ui/Logo'
import { PhoneNumber } from '@/components/ui/PhoneNumber'
import { EmailText } from '@/components/ui/EmailText'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { Container } from '@/components/ui/Container'
import { CONTACT_PHONE, ROUTES } from '@/constants'
import { useAuth } from '@/context/AuthContext'
import { phoneTelHref } from '@/utils'

const baseFooterLinks = [
    { to: ROUTES.cars, label: 'السيارات', icon: Car },
    { to: ROUTES.realEstate, label: 'العقارات', icon: Home },
    { to: ROUTES.privacyPolicy, label: 'سياسة الخصوصية', icon: ShieldCheck },
]

export const Footer = () => {
    const { isAuthenticated } = useAuth()
    const footerLinks = [
        ...baseFooterLinks,
        isAuthenticated
            ? { to: ROUTES.dashboard, label: 'حسابي', icon: User }
            : { to: ROUTES.login, label: 'تسجيل الدخول', icon: LogIn },
    ]

    return (
    <footer className="mt-auto border-t border-gold/20 bg-dark text-start text-surface/80">
        <Container className="py-8 lg:py-12 xl:py-14">
            <div className="grid gap-8 text-start md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
                {/* Logo & tagline */}
                <div className="lg:col-span-1">
                    <Logo size="md" className="mr-0 w-fit items-start" />
                    <p className="mt-3 text-base leading-relaxed text-surface/70">
                        منصة إعلانات السيارات والعقارات.
                        <br />
                        اعثر على ما تبحث عنه بسهولة
                    </p>
                    <SocialLinks className="mt-5 justify-start" size="sm" />
                </div>

                {/* Quick links */}
                <div>
                    <h3 className="mb-4 text-base font-bold text-gold-light">روابط سريعة</h3>
                    <nav className="flex flex-col gap-2.5" aria-label="روابط التذييل">
                        {footerLinks.map(({ to, label, icon: Icon }) => (
                            <Link
                                key={to}
                                to={to}
                                className="focus-ring flex w-full cursor-pointer items-center justify-start gap-2 text-base transition-colors hover:text-gold-light"
                            >
                                {Icon && <Icon className="size-3.5 shrink-0" aria-hidden />}
                                {label}
                            </Link>
                        ))}
                    </nav>
                </div>

                {/* Services */}
                <div>
                    <h3 className="mb-4 text-base font-bold text-gold-light">خدماتنا</h3>
                    <ul className="m-0 list-none space-y-2.5 p-0 text-base">
                        <li className="text-surface/70">بيع وشراء السيارات</li>
                        <li className="text-surface/70">إيجار العقارات</li>
                        <li className="text-surface/70">فرص استثمارية</li>
                        <li className="text-surface/70">إعلانات مميزة</li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="mb-4 text-base font-bold text-gold-light">تواصل معنا</h3>
                    <div className="space-y-3 text-base">
                        <p className="flex items-center justify-start gap-2">
                            <Phone className="size-4 shrink-0 text-gold" aria-hidden />
                            <a href={phoneTelHref(CONTACT_PHONE)} className="hover:text-gold-light">
                                <PhoneNumber>{CONTACT_PHONE}</PhoneNumber>
                            </a>
                        </p>
                        <p className="flex items-center justify-start gap-2">
                            <Mail className="size-4 shrink-0 text-gold" aria-hidden />
                            <EmailText>info@sarja.com</EmailText>
                        </p>
                    </div>
                </div>
            </div>

            <p
                className="mt-8 border-t border-white/10 pt-6 text-center text-sm text-surface/50 md:text-base"
                style={{ textAlign: 'center' }}
            >
                © 2026 سرجة — جميع الحقوق محفوظة
            </p>
        </Container>
    </footer>
    )
}
