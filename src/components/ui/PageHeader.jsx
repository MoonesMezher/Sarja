import { cn } from '@/lib/cn'

/** @param {{ title: string, description?: string, className?: string, children?: import('react').ReactNode }} props */
export const PageHeader = ({ title, description, className, children }) => (
    <div className={cn('mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between', className)}>
        <div className="text-start">
            <h1 className="text-2xl font-bold text-dark sm:text-3xl">{title}</h1>
            {description && <p className="mt-2 text-dark-700">{description}</p>}
        </div>
        {children && <div className="flex shrink-0 gap-2">{children}</div>}
    </div>
)
