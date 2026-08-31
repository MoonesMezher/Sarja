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
import { createDefaultCarFilters, SORT_OPTIONS } from '@/constants/filters'
import { getRouteSeo } from '@/constants/seo'
import { ROUTES, carDetailPath } from '@/constants/routes'
import { sortListings } from '@/utils/listingFilters'
import { carFiltersToParams } from '@/utils/listingMappers'
import { useCarListings } from '@/hooks/api'

const seo = getRouteSeo('cars')

export const CarsListPage = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    const [filters, setFilters] = useState(createDefaultCarFilters)
    const [sortBy, setSortBy] = useState('newest')
    const [filterOpen, setFilterOpen] = useState(false)
    const [sortOpen, setSortOpen] = useState(false)
    const [search, setSearch] = useState('')

    const params = useMemo(
        () =>
            carFiltersToParams(filters, {
                ...(search.trim() ? { search: search.trim() } : {}),
                limit: 50,
            }),
        [filters, search],
    )

    const { data, isLoading, isError } = useCarListings(params)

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
        setFilters(createDefaultCarFilters())
    }

    const handleClearFilters = () => {
        setFilters(createDefaultCarFilters())
        setSearch('')
    }

    return (
        <>
            <Seo {...seo} />
            <PageLayout
                menuOpen={menuOpen}
                onMenuOpen={setMenuOpen}
                breadcrumb={[{ label: 'سيارات' }]}
                title="إعلانات السيارات"
                action={
                    <Link to={ROUTES.createCar} className="hidden lg:block">
                        <Button size="sm" className="icon-row">
                            <Plus className="size-4" aria-hidden />
                            إضافة إعلان
                        </Button>
                    </Link>
                }
            >
                <div className="list-page-layout">
                    <FilterSidebar
                        type="cars"
                        filters={filters}
                        onChange={handleFilterChange}
                        onReset={handleFilterReset}
                    />

                    <div className="min-w-0">
                        <SearchBar
                            placeholder="ابحث عن سيارة..."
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

                        <section aria-labelledby="cars-list-heading">
                            <h1 id="cars-list-heading" className="sr-only">
                                إعلانات السيارات
                            </h1>
                            {isLoading ? (
                                <LoadingState />
                            ) : isError ? (
                                <p className="py-12 text-start text-sm text-danger">
                                    تعذر تحميل الإعلانات
                                </p>
                            ) : listings.length > 0 ? (
                                <div className="listing-card-grid">
                                    {listings.map((car, index) => (
                                        <Reveal
                                            key={car.id}
                                            delay={(index % 3) + 1}
                                            className="min-w-0 w-full"
                                        >
                                            <ListingCard
                                                {...car}
                                                to={car.detailPath || carDetailPath(car.id)}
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
                            to={ROUTES.createCar}
                            className="mt-6 block text-start text-sm text-gold md:mt-8 md:text-base lg:hidden"
                        >
                            + إضافة إعلان
                        </Link>
                    </div>
                </div>

                <FilterDrawer
                    open={filterOpen}
                    onClose={() => setFilterOpen(false)}
                    type="cars"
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
