import { useState } from 'react'
import {
    Camera,
    Database,
    Globe,
    Lock,
    Mail,
    Phone,
    ShieldCheck,
    UserX,
} from 'lucide-react'
import { Seo } from '@/components/seo'
import { Card, Container, Logo } from '@/components/ui'
import { EmailText } from '@/components/ui/EmailText'
import { PhoneNumber } from '@/components/ui/PhoneNumber'
import { CONTACT_PHONE } from '@/constants'
import { phoneTelHref } from '@/utils'

const POLICY_CONTENT = {
    ar: {
        dir: 'rtl',
        title: 'سياسة الخصوصية — مجموعة سرجا (Sarja Group)',
        lastUpdated: 'آخر تحديث: أكتوبر 2026',
        subtitle: 'التزامنا بحماية خصوصيتك وأمان بياناتك الشخصية',
        sections: [
            {
                number: '1',
                icon: ShieldCheck,
                title: 'مقدمة ونظرة عامة',
                body: 'نحن في مجموعة سرجا (Sarja Group) نلتزم بحماية خصوصيتك وبياناتك الشخصية. توضح هذه السياسة كيف نقوم بجمع معلوماتك واستخدامها وحمايتها عند استخدام تطبيق مجموعة سرجا وخدماته المرتبطة بسوق السيارات والعقارات ونقاط سرجا للوقود.',
            },
            {
                number: '2',
                icon: Database,
                title: 'البيانات التي نجمعها',
                items: [
                    {
                        label: 'بيانات الحساب:',
                        text: 'الاسم الكامل، رقم الهاتف، والبريد الإلكتروني عند التسجيل لتأمين حسابك.',
                    },
                    {
                        label: 'بيانات الإعلانات:',
                        text: 'تفاصيل وصور السيارات والعقارات التي تختار نشرها عبر التطبيق.',
                    },
                    {
                        label: 'معاملات النقاط:',
                        text: 'سجل عمليات جمع واستبدال نقاط سرجا لمحطات الوقود.',
                    },
                ],
            },
            {
                number: '3',
                icon: Camera,
                title: 'أذونات الكاميرا والصور',
                body: 'يطلب التطبيق إذن الوصول إلى الكاميرا ومعرض الصور فقط عندما تختار بنفسك إرفاق صور لإعلاناتك أو مسح رمز الاستجابة السريعة (QR) لنقاط سرجا. لا يقوم التطبيق أبداً بالوصول إلى وسائطك أو الكاميرا في الخلفية.',
            },
            {
                number: '4',
                icon: Lock,
                title: 'أمان البيانات والتشفير',
                body: 'نطبق معايير أمان وتشفير متقدمة (HTTPS و SSL/TLS) لحماية جميع البيانات المرسلة بين هاتفك وخوادمنا. يتم حفظ كلمات المرور والرموز بطرق مشفرة غير قابلة للقراءة.',
            },
            {
                number: '5',
                icon: UserX,
                title: 'حقوق المستخدم وحذف الحساب',
                body: 'يحق لك في أي وقت تعديل بياناتك أو طلب حذف حسابك نهائياً. يمكنك إجراء ذلك مباشرة من خلال التطبيق بالانتقال إلى الإعدادات ثم "حذف الحساب"، وسيتم مسح كافة بياناتك وسجلاتك بشكل نهائي من خوادمنا وفقاً لسياسات Google Play.',
            },
            {
                number: '6',
                icon: Mail,
                title: 'التواصل والدعم',
                body: 'إذا كانت لديك أي استفسارات أو ملاحظات بخصوص سياسة الخصوصية، يرجى التواصل معنا عبر البريد الإلكتروني أو الهاتف أو من خلال صفحة "اتصل بنا" داخل التطبيق.',
                isContact: true,
            },
        ],
    },
    en: {
        dir: 'ltr',
        title: 'Privacy Policy — Sarja Group',
        lastUpdated: 'Last Updated: October 2026',
        subtitle: 'Our commitment to protecting your privacy and personal data',
        sections: [
            {
                number: '1',
                icon: ShieldCheck,
                title: 'Introduction & Overview',
                body: 'Sarja Group is committed to protecting your privacy and personal information. This Privacy Policy explains how we collect, use, and safeguard your information when you use our mobile application and related marketplace services for cars, real estate, and Sarja fuel points.',
            },
            {
                number: '2',
                icon: Database,
                title: 'Information We Collect',
                items: [
                    {
                        label: 'Account Data:',
                        text: 'Full name, phone number, and email address provided during registration.',
                    },
                    {
                        label: 'Listing Data:',
                        text: 'Photos and specifications of cars and real estate you publish.',
                    },
                    {
                        label: 'Points Transactions:',
                        text: 'Records of earned and redeemed Sarja fuel station points.',
                    },
                ],
            },
            {
                number: '3',
                icon: Camera,
                title: 'Camera and Photo Permissions',
                body: 'We request access to your camera and photo library exclusively when you choose to upload photos for your listings or scan Sarja Points QR codes. We never access your camera or photos in the background.',
            },
            {
                number: '4',
                icon: Lock,
                title: 'Data Security and Encryption',
                body: 'We employ industry-standard encryption (HTTPS / TLS) for all network communication between your device and our servers. Passwords and authentication tokens are securely hashed and stored.',
            },
            {
                number: '5',
                icon: UserX,
                title: 'User Rights & Account Deletion',
                body: 'You have full control over your personal data. You can delete your account and all associated data permanently at any time directly in the app under Settings > Delete Account, in compliance with Google Play Data Safety policies.',
            },
            {
                number: '6',
                icon: Mail,
                title: 'Contact & Support',
                body: 'If you have questions or concerns regarding this policy, feel free to reach out to our support team via email, phone, or the Contact Us section in the app.',
                isContact: true,
            },
        ],
    },
}

export const PrivacyPolicyPage = () => {
    const [lang, setLang] = useState('ar')
    const content = POLICY_CONTENT[lang]

    return (
        <>
            <Seo
                title="سياسة الخصوصية | Privacy Policy — Sarja Group"
                description="سياسة الخصوصية لتطبيق ومجموعة سرجا (Sarja Group) — حماية البيانات، أذونات الكاميرا، وحذف الحساب وفق سياسات Google Play."
                path="/privacy-policy"
            />
            <Container className="py-8 md:py-12 lg:py-16">
                <Card
                    padding={false}
                    dir={content.dir}
                    className="mx-auto max-w-4xl overflow-hidden md:rounded-3xl"
                >
                    {/* Header Banner */}
                    <div className="relative bg-dark px-6 py-8 text-center md:px-10 md:py-12">
                        <div className="absolute inset-0 bg-gold-gradient opacity-10" aria-hidden />
                        <div className="relative flex flex-col items-center">
                            <Logo size="md" className="mx-auto" />
                            <h1 className="mt-5 text-2xl font-bold text-white md:text-3xl lg:text-4xl">
                                {content.title}
                            </h1>
                            <p className="mt-2 text-sm text-surface/75 md:text-base">
                                {content.subtitle}
                            </p>
                            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                                <span className="rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-semibold text-gold-light md:text-sm">
                                    {content.lastUpdated}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
                                    className="focus-ring inline-flex cursor-pointer items-center gap-2 rounded-full border border-surface/20 bg-surface/10 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:border-gold/50 hover:bg-surface/15 md:text-sm"
                                >
                                    <Globe className="size-3.5 text-gold-light" aria-hidden />
                                    {lang === 'ar' ? 'English' : 'العربية'}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Policy Sections */}
                    <div className="divide-y divide-gold/15 px-6 py-6 md:px-10 md:py-8">
                        {content.sections.map(
                            ({ number, icon: Icon, title, body, items, isContact }) => (
                                <section key={number} className="py-6 first:pt-2 last:pb-2">
                                    <div className="flex items-start gap-3.5">
                                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold-dark">
                                            <Icon className="size-5" aria-hidden />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <h2 className="text-lg font-bold text-dark md:text-xl">
                                                {number}. {title}
                                            </h2>

                                            {body && (
                                                <p className="mt-2.5 text-sm leading-relaxed text-dark/80 md:text-base">
                                                    {body}
                                                </p>
                                            )}

                                            {items && (
                                                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-dark/80 md:text-base">
                                                    {items.map((item) => (
                                                        <li
                                                            key={item.label}
                                                            className="flex items-start gap-2"
                                                        >
                                                            <span
                                                                className="mt-2 size-1.5 shrink-0 rounded-full bg-gold"
                                                                aria-hidden
                                                            />
                                                            <span>
                                                                <strong className="font-semibold text-dark">
                                                                    {item.label}{' '}
                                                                </strong>
                                                                {item.text}
                                                            </span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}

                                            {isContact && (
                                                <div className="mt-4 flex flex-wrap items-center gap-4 rounded-2xl border border-gold/20 bg-surface/60 p-4 text-sm md:text-base">
                                                    <a
                                                        href="mailto:info@sarja.com"
                                                        className="focus-ring inline-flex items-center gap-2 font-medium text-dark transition-colors hover:text-gold-dark"
                                                    >
                                                        <Mail
                                                            className="size-4 shrink-0 text-gold-dark"
                                                            aria-hidden
                                                        />
                                                        <EmailText>info@sarja.com</EmailText>
                                                    </a>
                                                    <span
                                                        className="hidden h-4 w-px bg-gold/30 sm:inline-block"
                                                        aria-hidden
                                                    />
                                                    <a
                                                        href={phoneTelHref(CONTACT_PHONE)}
                                                        className="focus-ring inline-flex items-center gap-2 font-medium text-dark transition-colors hover:text-gold-dark"
                                                    >
                                                        <Phone
                                                            className="size-4 shrink-0 text-gold-dark"
                                                            aria-hidden
                                                        />
                                                        <PhoneNumber>{CONTACT_PHONE}</PhoneNumber>
                                                    </a>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </section>
                            ),
                        )}
                    </div>
                </Card>
            </Container>
        </>
    )
}
