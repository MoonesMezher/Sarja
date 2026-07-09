import { Menu } from 'lucide-react'
import { BackButton } from '@/components/ui'
import { Container } from '@/components/ui/Container'
import { Breadcrumb } from './Breadcrumb'
import { SideMenu, AdminSideMenu } from './SideMenu'
import { cn } from '@/lib/cn'

/**
 * Shared page chrome: mobile header + optional breadcrumb + content container.
 * @param {{
 *   children: import('react').ReactNode,
 *   menuOpen: boolean,
 *   onMenuOpen: (open: boolean) => void,
 *   admin?: boolean,
 *   showBack?: boolean,
 *   breadcrumb?: { label: string, to?: string }[],
 *   title?: string,
 *   className?: string,
 *   narrow?: boolean,
 *   action?: import('react').ReactNode,
 * }} props
 */
export const PageLayout = ({
    children,
    menuOpen,
    onMenuOpen,
    admin = false,
    showBack = true,
    breadcrumb,
    title,
    className,
    narrow = false,
    action,
}) => (
    <>
        {admin ? (
            <AdminSideMenu open={menuOpen} onClose={() => onMenuOpen(false)} />
        ) : (
            <SideMenu open={menuOpen} onClose={() => onMenuOpen(false)} />
        )}

        {/* Mobile top bar */}
        <div className="flex items-center justify-between px-3 py-3 min-[375px]:px-4 md:hidden">
            {showBack && <BackButton />}
            <button
                type="button"
                onClick={() => onMenuOpen(true)}
                className="flex size-10 cursor-pointer items-center justify-center text-dark"
                aria-label="فتح القائمة"
            >
                <Menu className="size-6" aria-hidden />
            </button>
        </div>

        <Container narrow={narrow} className={cn('pb-8 pt-0 md:pt-6 lg:pt-8', className)}>
            {/* Desktop page header row */}
            {(breadcrumb || title) && (
                <div className="mb-4 hidden md:mb-6 md:block lg:mb-8">
                    {breadcrumb && (
                        <Breadcrumb items={breadcrumb} className="mb-3 md:text-base" />
                    )}
                    {title && (
                        <div className="flex items-end justify-between gap-4">
                            <h1 className="text-start text-2xl font-bold text-dark lg:text-4xl xl:text-5xl">
                                {title}
                            </h1>
                            {action}
                        </div>
                    )}
                </div>
            )}
            {children}
        </Container>
    </>
)
