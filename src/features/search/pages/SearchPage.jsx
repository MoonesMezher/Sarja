import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Seo } from '@/components/seo'
import { Button, EmptyState, LoadingState, Reveal } from '@/components/ui'
import { PageLayout } from '@/components/layout'
import { ListingCard } from '@/components/listings/ListingCard'
import { SearchBar } from '@/components/ui/SearchBar'
import { getRouteSeo } from '@/constants/seo'
import { listingDetailPath } from '@/constants/routes'
import { useListings } from '@/hooks/api'

const seo = getRouteSeo('search')

export const SearchPage = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    const [searchParams, setSearchParams] = useSearchParams()
    const qFromUrl = searchParams.get('q') ?? ''
    const [search, setSearch] = useState(qFromUrl)
    const inputRef = useRef(null)

    useEffect(() => {
        setSearch(qFromUrl)
    }, [qFromUrl])

    useEffect(() => {
        inputRef.current?.focus()
    }, [])

    const appliedQuery = qFromUrl.trim()

    const params = useMemo(
        () => ({
            ...(appliedQuery ? { search: appliedQuery } : {}),
            limit: 50,
        }),
        [appliedQuery],
    )

    const { data, isLoading, isError } = useListings(params, {
        enabled: Boolean(appliedQuery),
    })

    const listings = data?.listings ?? []

    const commitQuery = (value) => {
        const q = String(value ?? '').trim()
        setSearchParams(q ? { q } : {}, { replace: true })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        commitQuery(search)
    }

    const handleChange = (e) => {
        setSearch(e.target.value)
    }

    const handleClear = () => {
        setSearch('')
        setSearchParams({}, { replace: true })
        inputRef.current?.focus()
    }

    return (
        <>
            <Seo {...seo} />
            <PageLayout
                menuOpen={menuOpen}
                onMenuOpen={setMenuOpen}
                breadcrumb={[{ label: 'بحث' }]}
                title="البحث في الإعلانات"
            >
                <form
                    onSubmit={handleSubmit}
                    className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-stretch md:mb-6"
                    role="search"
                >
                    <SearchBar
                        ref={inputRef}
                        className="min-w-0 flex-1"
                        placeholder="ابحث في السيارات والعقارات..."
                        value={search}
                        onChange={handleChange}
                        aria-label="بحث في جميع الإعلانات"
                        autoFocus
                    />
                    <Button type="submit" size="lg" className="shrink-0 sm:min-w-28">
                        بحث
                    </Button>
                </form>

                <section aria-labelledby="search-results-heading">
                    <h2 id="search-results-heading" className="sr-only">
                        نتائج البحث
                    </h2>

                    {!appliedQuery ? (
                        <EmptyState
                            title="ابدأ بالبحث"
                            description="اكتب كلمة للبحث في إعلانات السيارات والعقارات معاً."
                        />
                    ) : isLoading ? (
                        <LoadingState />
                    ) : isError ? (
                        <p className="py-12 text-start text-sm text-danger">
                            تعذر تحميل نتائج البحث
                        </p>
                    ) : listings.length > 0 ? (
                        <>
                            <p className="mb-4 text-start text-sm text-muted md:mb-5 md:text-base">
                                {listings.length} نتيجة لـ «{appliedQuery}»
                            </p>
                            <div className="listing-card-grid">
                                {listings.map((listing, index) => (
                                    <Reveal key={listing.id} delay={(index % 3) + 1} className="min-w-0 w-full">
                                        <ListingCard
                                            {...listing}
                                            to={
                                                listing.detailPath ||
                                                listingDetailPath(listing)
                                            }
                                            horizontal
                                        />
                                    </Reveal>
                                ))}
                            </div>
                        </>
                    ) : (
                        <EmptyState
                            title="لا توجد نتائج مطابقة"
                            description="جرّب كلمات أخرى أو مسح البحث لبدء بحث جديد."
                            actionLabel="مسح البحث"
                            onAction={handleClear}
                        />
                    )}
                </section>
            </PageLayout>
        </>
    )
}
