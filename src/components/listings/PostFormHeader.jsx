import { Link } from 'react-router-dom'
import { BackButton } from '@/components/ui/BackButton'
import { Logo } from '@/components/ui/Logo'
import { ROUTES } from '@/constants/routes'
import { cn } from '@/lib/cn'

/**
 * Mobile-first create/edit header matching PDF layouts.
 * @param {{
 *   title: string,
 *   showLogo?: boolean,
 *   onBack?: () => void,
 *   className?: string,
 * }} props
 */
export const PostFormHeader = ({ title, showLogo = false, onBack, className }) => (
    <div className={cn('mb-6 md:mb-8', className)}>
        {showLogo && (
            <div className="mb-4 flex justify-center">
                <Link to={ROUTES.home} className="focus-ring rounded-lg" aria-label="العودة للرئيسية">
                    <Logo size="sm" showText />
                </Link>
            </div>
        )}
        <div className="relative flex min-h-10 items-center justify-center">
            <BackButton
                onClick={onBack}
                className="absolute start-0 top-1/2 -translate-y-1/2"
            />
            <h1 className="px-12 text-center text-xl font-bold text-dark md:text-2xl">
                {title}
            </h1>
        </div>
    </div>
)
