import { Link } from 'react-router-dom'
import { Logo } from '@/components/ui/Logo'
import { BackButton } from '@/components/ui/BackButton'
import { Container } from '@/components/ui/Container'
import { ROUTES } from '@/constants/routes'
import { cn } from '@/lib/cn'

const LogoLink = ({ size = 'xl', className }) => (
    <Link
        to={ROUTES.home}
        className={cn('focus-ring cursor-pointer rounded-lg', className)}
        aria-label="العودة للرئيسية"
    >
        <Logo size={size} />
    </Link>
)

/**
 * Auth page shell (split brand panel or single column).
 * @param {{
 *   children: import('react').ReactNode,
 *   title?: string,
 *   subtitle?: string,
 *   showLogo?: boolean,
 *   className?: string,
 *   split?: boolean,
 *   wide?: boolean - Create-listing layout: narrow brand rail + spacious form (md+)
 * }} props
 */
export const AuthLayout = ({
    children,
    title,
    subtitle,
    showLogo = true,
    className,
    split = true,
    wide = false,
}) => {
    // Wide create-listing: narrow brand rail on md+, form takes remaining width.
    if (wide) {
        return (
            <div className={cn('auth-wide bg-surface', className)}>
                {/* Narrow brand rail — md+ only; first column = start/right in RTL */}
                <div className="relative hidden overflow-hidden bg-dark md:flex md:flex-col md:items-center md:justify-center md:px-5 md:py-10 lg:px-6">
                    <div className="absolute inset-0 bg-gold-gradient opacity-10" />
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80')] bg-cover bg-center opacity-20" />
                    <div className="relative z-10 flex flex-col items-center px-2 text-center text-surface">
                        <LogoLink size="lg" />
                        <h2 className="mt-5 text-lg font-bold text-gold-light lg:text-xl">
                            سرجة
                        </h2>
                        <p className="mt-2 max-w-[12rem] text-xs leading-relaxed text-surface/80 lg:text-sm">
                            منصتك الموثوقة لإعلانات السيارات والعقارات في سوريا
                        </p>
                        <div className="mt-5 h-px w-12 bg-gold/40" />
                    </div>
                </div>

                {/* Form column — majority width */}
                <div className="min-h-screen pb-10 pt-4 md:pb-14 md:pt-8">
                    <Container formWide>
                        <div className="mb-6 flex justify-start">
                            <BackButton />
                        </div>
                        {showLogo && (
                            <div className="mb-6 flex justify-center md:hidden">
                                <LogoLink size="lg" />
                            </div>
                        )}
                        {title && (
                            <header className="mb-6 text-start md:mb-8">
                                <h1 className="text-2xl font-bold text-dark md:text-3xl lg:text-4xl">
                                    {title}
                                </h1>
                                {subtitle && (
                                    <p className="mt-2 text-sm text-muted md:mt-3 md:text-base">
                                        {subtitle}
                                    </p>
                                )}
                            </header>
                        )}
                        {children}
                    </Container>
                </div>
            </div>
        )
    }

    if (split) {
        return (
            <div className={cn('auth-split bg-surface', className)}>
                {/* Brand panel — md+ only */}
                <div className="relative hidden overflow-hidden bg-dark md:flex md:flex-col md:items-center md:justify-center md:p-10 lg:p-14">
                    <div className="absolute inset-0 bg-gold-gradient opacity-10" />
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80')] bg-cover bg-center opacity-20" />
                    <div className="relative z-10 flex flex-col items-center text-center text-surface">
                        <LogoLink />
                        <h2 className="mt-8 text-2xl font-bold text-gold-light lg:text-3xl">
                            سرجة
                        </h2>
                        <p className="mt-3 max-w-sm text-sm text-surface/80 lg:text-base">
                            منصتك الموثوقة لإعلانات السيارات والعقارات في سوريا
                        </p>
                        <div className="mt-8 h-px w-24 bg-gold/40" />
                        <p className="mt-6 text-xs text-surface/60 lg:text-sm">
                            اعثر على ما تبحث عنه بسهولة وأمان
                        </p>
                    </div>
                </div>

                {/* Form panel */}
                <div className="flex min-h-screen flex-col pb-8 pt-4 md:justify-center md:px-8 md:py-10 lg:px-12">
                    <Container narrow className="max-w-lg lg:max-w-md">
                        <div className="mb-6 flex justify-start md:hidden">
                            <BackButton />
                        </div>
                        {showLogo && (
                            <div className="mb-8 flex justify-center md:hidden">
                                <LogoLink />
                            </div>
                        )}
                        {title && (
                            <div className="mb-6 text-start">
                                <h1 className="text-2xl font-bold text-dark md:text-3xl">{title}</h1>
                                {subtitle && (
                                    <p className="mt-2 text-sm text-muted">{subtitle}</p>
                                )}
                            </div>
                        )}
                        <div className="md:rounded-3xl md:border-gold-card md:bg-white md:p-8 md:shadow-card">
                            {children}
                        </div>
                    </Container>
                </div>
            </div>
        )
    }

    return (
        <div className={cn('min-h-screen bg-surface pb-8 pt-4', className)}>
            <Container narrow className="max-w-lg lg:max-w-xl">
                <div className="mb-6 flex justify-start">
                    <BackButton />
                </div>
                {showLogo && (
                    <div className="mb-8 flex justify-center">
                        <LogoLink />
                    </div>
                )}
                {title && (
                    <div className="mb-6 text-start">
                        <h1 className="text-2xl font-bold text-dark md:text-3xl">{title}</h1>
                        {subtitle && <p className="mt-2 text-sm text-muted">{subtitle}</p>}
                    </div>
                )}
                {children}
            </Container>
        </div>
    )
}
