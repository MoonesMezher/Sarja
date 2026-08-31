import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/cn'

/**
 * RTL back control: arrow points toward reading start (right).
 * @param {{ to?: string, onClick?: () => void, className?: string }} props
 */
export const BackButton = ({ to, onClick, className }) => {
    const navigate = useNavigate()

    const handleClick = () => {
        if (onClick) onClick()
        else if (to) navigate(to)
        else navigate(-1)
    }

    return (
        <button
            type="button"
            onClick={handleClick}
            className={cn(
                'focus-ring flex size-9 cursor-pointer items-center justify-center rounded-full text-dark transition-colors duration-200 hover:bg-dark/5 active:bg-dark/10',
                className,
            )}
            aria-label="رجوع"
        >
            <ArrowRight className="size-6" aria-hidden />
        </button>
    )
}
