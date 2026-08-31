import { Seo } from '@/components/seo'
import { CreatePostForm } from '@/components/listings/CreatePostForm'
import { getRouteSeo } from '@/constants/seo'

const seo = getRouteSeo('createCar')

export const CreateCarPage = () => (
    <>
        <Seo {...seo} />
        <CreatePostForm kind="car" />
    </>
)
