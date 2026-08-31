import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { Seo } from '@/components/seo'
import { Button, EmptyState, LoadingState, Reveal } from '@/components/ui'
import { PageLayout } from '@/components/layout'
import { ListingCard } from '@/components/listings/ListingCard'
import { FilterSortBar } from '@/components/listings/FilterSortBar'
import { FilterSidebar } from '@/components/listings/FilterSidebar'
import { FilterDrawer } from '@/components/listings/FilterDrawer'
import { SortSheet } from '@/components/listings/SortSheet'
import { SearchBar } from '@/components/ui/SearchBar'
import { createDefaultRealEstateFilters, SORT_OPTIONS } from '@/constants/filters'
import { getRouteSeo } from '@/constants/seo'
import { ROUTES, realEstateDetailPath } from '@/constants/routes'
import { sortListings } from '@/utils/listingFilters'
import { realEstateFiltersToParams } from '@/utils/listingMappers'
import { useRealEstateListings } from '@/hooks/api'

const seo = getRouteSeo('realEstate')

export const RealEstateListPage = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    const [filters, setFilters] = useState(createDefaultRealEstateFilters)
    const [sortBy, setSortBy] = useState('newest')
    const [filterOpen, setFilterOpen] = useState(false)
    const [sortOpen, setSortOpen] = useState(false)
    const [search, setSearch] = useState('')

    const params = useMemo(
        () =>
            realEstateFiltersToParams(filters, {
                ...(search.trim() ? { search: search.trim() } : {}),
                limit: 50,
            }),
        [filters, search],
    )

    const { data, isLoading, isError } = useRealEstateListings(params)

    const sortLabel = SORT_OPTIONS.find((o) => o.value === sortBy)?.label ?? 'الأحدث'

    const listings = useMemo(() => {
        const items = data?.listings ?? []
        return sortListings(items, sortBy)
    }, [data, sortBy])

    const handleFilterChange = (key, value) => {
        setFilters((prev) => ({ ...prev, [key]: value }))
    }

    const handleFilterApply = (nextFilters) => {
        setFilters(nextFilters)
    }

    const handleFilterReset = () => {
        setFilters(createDefaultRealEstateFilters())
    }

    const handleClearFilters = () => {
        setFilters(createDefaultRealEstateFilters())
        setSearch('')
    }

    return (
        <>
            <Seo {...seo} />
            <PageLayout
                menuOpen={menuOpen}
                onMenuOpen={setMenuOpen}
                breadcrumb={[{ label: 'عقارات' }]}
                title="إعلانات العقارات"
                action={
                    <Link to={ROUTES.createRealEstate} className="hidden lg:block">
                        <Button size="sm" className="icon-row">
                            <Plus className="size-4" aria-hidden />
                            إضافة إعلان
                        </Button>
                    </Link>
                }
            >
                <div className="list-page-layout">
                    <FilterSidebar
                        type="real-estate"
                        filters={filters}
                        onChange={handleFilterChange}
                        onReset={handleFilterReset}
                    />

                    <div className="min-w-0">
                        <SearchBar
                            placeholder="ابحث عن عقار..."
                            className="mb-3 md:mb-4 lg:mb-5"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                        <FilterSortBar
                            className="mb-5 md:mb-6"
                            sortLabel={sortLabel}
                            resultCount={listings.length}
                            onFilterClick={() => setFilterOpen(true)}
                            onSortClick={() => setSortOpen(true)}
                        />

                        <section aria-labelledby="properties-list-heading">
                            <h1 id="properties-list-heading" className="sr-only">
                                إعلانات العقارات
                            </h1>
                            {isLoading ? (
                                <LoadingState />
                            ) : isError ? (
                                <p className="py-12 text-start text-sm text-danger">
                                    تعذر تحميل الإعلانات
                                </p>
                            ) : listings.length > 0 ? (
                                <div className="listing-card-grid">
                                    {listings.map((prop, index) => (
                                        <Reveal key={prop.id} delay={(index % 3) + 1} className="min-w-0 w-full">
                                            <ListingCard
                                                {...prop}
                                                to={prop.detailPath || realEstateDetailPath(prop.id)}
                                                horizontal
                                            />
                                        </Reveal>
                                    ))}
                                </div>
                            ) : (
                                <EmptyState
                                    title="لا توجد نتائج مطابقة للتصفية"
                                    description="جرّب تغيير الفلاتر أو مسح التصفية لعرض المزيد من النتائج."
                                    actionLabel="مسح التصفية"
                                    onAction={handleClearFilters}
                                />
                            )}
                        </section>

                        <Link
                            to={ROUTES.createRealEstate}
                            className="mt-6 block text-start text-sm text-gold md:mt-8 md:text-base lg:hidden"
                        >
                            + إضافة إعلان
                        </Link>
                    </div>
                </div>

                <FilterDrawer
                    open={filterOpen}
                    onClose={() => setFilterOpen(false)}
                    type="real-estate"
                    filters={filters}
                    onApply={handleFilterApply}
                    onReset={handleFilterReset}
                />

                <SortSheet
                    open={sortOpen}
                    onClose={() => setSortOpen(false)}
                    value={sortBy}
                    onChange={setSortBy}
                />
            </PageLayout>
        </>
    )
}
