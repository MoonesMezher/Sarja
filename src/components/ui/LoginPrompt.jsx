import { Link } from 'react-router-dom'
import { Button } from './Button'
import { ROUTES } from '@/constants/routes'
import { cn } from '@/lib/cn'

/**
 * Guest login prompt banner with clear hierarchy and CTA.
 * @param {{ message: string, className?: string }} props
 */
export const LoginPrompt = ({ message, className }) => (
    <div
        className={cn(
            'rounded-2xl border border-gold/40 border-s-4 border-s-gold bg-gold/10 px-5 py-6 text-start shadow-sm md:px-6 md:py-8',
            className,
        )}
        role="status"
    >
        <p className="text-base font-bold text-dark md:text-lg">{message}</p>
        <Link to={ROUTES.login} className="mt-4 inline-block">
            <Button size="md">تسجيل الدخول</Button>
        </Link>
    </div>
)
