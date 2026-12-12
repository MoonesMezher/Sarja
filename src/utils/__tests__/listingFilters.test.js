import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
    filterCars,
    filterProperties,
    hasActiveFilters,
    sortListings,
} from '../listingFilters.js'

describe('listingFilters', () => {
    it('filters cars by offerType, transmission, bodyType, and priceRange', () => {
        const cars = [
            { id: '1', category: 'sale', manufacturer: 'Toyota', transmission: 'automatic', bodyType: 'sedan', price: 15000 },
            { id: '2', category: 'rent', manufacturer: 'BMW', transmission: 'manual', bodyType: 'suv', price: 5000 },
        ]
        const res = filterCars(cars, {
            offerType: 'sale',
            manufacturer: 'Toyota',
            transmission: 'automatic',
            bodyType: 'sedan',
            priceRange: '10k-30k',
        })
        assert.equal(res.length, 1)
        assert.equal(res[0].id, '1')
    })

    it('filters real estate by offerType, propertyType, priceRange, and areaRange', () => {
        const props = [
            { id: '1', category: 'sale', propertyType: 'شقة', areaSqm: 150, price: 25000 },
            { id: '2', category: 'rent', propertyType: 'فيلا', areaSqm: 350, price: 40000 },
        ]
        const res = filterProperties(props, {
            offerType: 'sale',
            propertyType: 'شقة',
            priceRange: '10k-30k',
            areaRange: '100-200',
        })
        assert.equal(res.length, 1)
        assert.equal(res[0].id, '1')
    })

    it('sorts listings by price-asc, price-desc, and newest', () => {
        const items = [
            { id: 'a', price: 20000, createdAt: '2026-01-01T00:00:00Z' },
            { id: 'b', price: 10000, createdAt: '2026-02-01T00:00:00Z' },
        ]
        assert.deepEqual(sortListings(items, 'price-asc').map((i) => i.id), ['b', 'a'])
        assert.deepEqual(sortListings(items, 'price-desc').map((i) => i.id), ['a', 'b'])
        assert.deepEqual(sortListings(items, 'newest').map((i) => i.id), ['b', 'a'])
    })

    it('detects active filters', () => {
        assert.equal(hasActiveFilters({ offerType: '', currency: '' }), false)
        assert.equal(hasActiveFilters({ offerType: '', currency: 'lira' }), true)
    })
})
