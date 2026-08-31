import { Phone } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { PhoneNumber } from '@/components/ui/PhoneNumber'
import { cn } from '@/lib/cn'
import { CONTACT_PHONE } from '@/constants/contact'
import { phoneTelHref, whatsAppLink } from '@/utils'

const WhatsAppIcon = ({ className }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
)

const ContactButtons = ({ phone, className }) => (
    <div className={cn('space-y-2', className)}>
        {phone && (
            <p className="text-center text-sm text-muted">
                <PhoneNumber>{phone}</PhoneNumber>
            </p>
        )}
        <div className="flex gap-3">
            <a href={phoneTelHref(phone)} className="min-w-0 flex-1" dir="ltr">
                <Button className="min-h-11 w-full" size="lg">
                    <Phone className="size-5 shrink-0" aria-hidden />
                    اتصال
                </Button>
            </a>
            <a
                href={whatsAppLink(phone)}
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-0 flex-1"
                dir="ltr"
            >
                <Button className="min-h-11 w-full" size="lg">
                    <WhatsAppIcon className="size-5 shrink-0" />
                    واتساب
                </Button>
            </a>
        </div>
    </div>
)

/**
 * @param {{ phone?: string, inline?: boolean, className?: string }} props
 */
export const ContactActions = ({ phone = CONTACT_PHONE, inline = false, className }) => {
    if (inline) {
        return <ContactButtons phone={phone} className={cn('max-w-md ms-auto', className)} />
    }

    return (
        <div
            className={cn(
                'fixed inset-x-0 bottom-0 z-40 bg-surface/95 backdrop-blur-sm lg:hidden',
                'pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2',
                className,
            )}
        >
            <div className="content-max">
                <ContactButtons phone={phone} />
            </div>
        </div>
    )
}
