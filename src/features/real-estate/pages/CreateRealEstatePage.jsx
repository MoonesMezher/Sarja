import { Seo } from '@/components/seo'
import { CreatePostForm } from '@/components/listings/CreatePostForm'
import { getRouteSeo } from '@/constants/seo'

const seo = getRouteSeo('createRealEstate')

export const CreateRealEstatePage = () => (
    <>
        <Seo {...seo} />
        <CreatePostForm kind="real-estate" />
    </>
)
