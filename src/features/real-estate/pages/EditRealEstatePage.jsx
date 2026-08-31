import { useParams } from 'react-router-dom'
import { Seo } from '@/components/seo'
import { EditPostForm } from '@/components/listings/EditPostForm'
import { LoadingState, EmptyState } from '@/components/ui'
import { Container } from '@/components/ui/Container'
import { PostFormHeader } from '@/components/listings/PostFormHeader'
import { getRouteSeo } from '@/constants/seo'
import { useListing } from '@/hooks/api'

const seo = getRouteSeo('editRealEstate')

export const EditRealEstatePage = () => {
    const { id } = useParams()
    const { data: listing, isLoading, isError } = useListing(id)

    if (isLoading) {
        return (
            <>
                <Seo {...seo} />
                <div className="min-h-screen bg-surface pb-10 pt-4">
                    <Container narrow className="max-w-lg md:max-w-xl">
                        <PostFormHeader title="تعديل المنشور" showLogo />
                        <LoadingState label="جاري تحميل الإعلان..." />
                    </Container>
                </div>
            </>
        )
    }

    if (isError || !listing) {
        return (
            <>
                <Seo {...seo} />
                <div className="min-h-screen bg-surface pb-10 pt-4">
                    <Container narrow className="max-w-lg md:max-w-xl">
                        <PostFormHeader title="تعديل المنشور" showLogo />
                        <EmptyState title="الإعلان غير موجود" description="تعذر تحميل بيانات الإعلان." />
                    </Container>
                </div>
            </>
        )
    }

    return (
        <>
            <Seo {...seo} />
            <EditPostForm kind="real-estate" listing={listing} />
        </>
    )
}
