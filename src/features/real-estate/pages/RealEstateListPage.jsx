import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { Seo } from '@/components/seo'
import { Button } from '@/components/ui'
import { PageLayout } from '@/components/layout'
import { ListingCard } from '@/components/listings/ListingCard'
import { FilterSortBar } from '@/components/listings/FilterSortBar'
import { FilterSidebar } from '@/components/listings/FilterSidebar'
import { FilterDrawer } from '@/components/listings/FilterDrawer'
import { SortSheet } from '@/components/listings/SortSheet'
import { SearchBar } from '@/components/ui/SearchBar'
import { MOCK_PROPERTIES } from '@/constants/mockData'
import { createDefaultRealEstateFilters, SORT_OPTIONS } from '@/constants/filters'
import { getRouteSeo } from '@/constants/seo'
import { ROUTES, realEstateDetailPath } from '@/constants/routes'
import { filterProperties, sortListings } from '@/utils/listingFilters'

const seo = getRouteSeo('realEstate')

export const RealEstateListPage = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    const [filters, setFilters] = useState(createDefaultRealEstateFilters)
    const [sortBy, setSortBy] = useState('newest')
    const [filterOpen, setFilterOpen] = useState(false)
    const [sortOpen, setSortOpen] = useState(false)

    const sortLabel = SORT_OPTIONS.find((o) => o.value === sortBy)?.label ?? 'الأحدث'

    const listings = useMemo(
        () => sortListings(filterProperties(MOCK_PROPERTIES, filters), sortBy),
        [filters, sortBy],
    )

    const handleFilterChange = (key, value) => {
        setFilters((prev) => ({ ...prev, [key]: value }))
    }

    const handleFilterApply = (nextFilters) => {
        setFilters(nextFilters)
    }

    const handleFilterReset = () => {
        setFilters(createDefaultRealEstateFilters())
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
                            {listings.length > 0 ? (
                                <div className="grid w-full min-w-0 grid-cols-1 gap-4 md:gap-5 lg:gap-6 xl:grid-cols-2">
                                    {listings.map((prop) => (
                                        <ListingCard
                                            key={prop.id}
                                            {...prop}
                                            to={realEstateDetailPath(prop.id)}
                                            horizontal
                                        />
                                    ))}
                                </div>
                            ) : (
                                <p className="py-12 text-start text-sm text-muted">
                                    لا توجد نتائج مطابقة للتصفية
                                </p>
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
