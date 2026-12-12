import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
    buildPricePayload,
    formatPriceLabel,
    normalizeCarDetails,
    normalizeLocation,
    normalizePrice,
    normalizeRealEstateDetails,
} from '../listingNormalizers.js'

describe('normalizePrice', () => {
    it('normalizes legacy scalar numbers and numeric strings', () => {
        assert.deepEqual(normalizePrice(12500), { value: 12500, currency: 'Dollar' })
        assert.deepEqual(normalizePrice('24000'), { value: 24000, currency: 'Dollar' })
    })

    it('normalizes v4.0 price objects with Dollar and lira', () => {
        assert.deepEqual(normalizePrice({ Currency: 'Dollar', Value: 15000 }), {
            value: 15000,
            currency: 'Dollar',
        })
        assert.deepEqual(normalizePrice({ Currency: 'lira', Value: 6000000 }), {
            value: 6000000,
            currency: 'lira',
        })
    })

    it('returns null value instead of 0 for missing or invalid prices', () => {
        assert.deepEqual(normalizePrice(null), { value: null, currency: 'Dollar' })
        assert.deepEqual(normalizePrice(undefined), { value: null, currency: 'Dollar' })
        assert.deepEqual(normalizePrice(''), { value: null, currency: 'Dollar' })
        assert.deepEqual(normalizePrice({ Currency: 'lira', Value: null }), {
            value: null,
            currency: 'lira',
        })
    })
})

describe('buildPricePayload & formatPriceLabel', () => {
    it('builds v4.0 price payload and rejects empty values', () => {
        assert.deepEqual(buildPricePayload(12500, 'Dollar'), {
            Currency: 'Dollar',
            Value: 12500,
        })
        assert.deepEqual(buildPricePayload('6000000', 'lira'), {
            Currency: 'lira',
            Value: 6000000,
        })
        assert.equal(buildPricePayload('', 'Dollar'), undefined)
        assert.equal(buildPricePayload(null, 'lira'), undefined)
    })

    it('formats Dollar, lira, rental, and priceOnCall labels', () => {
        assert.equal(formatPriceLabel({ Currency: 'Dollar', Value: 12500 }, 'buy'), '12,500$')
        assert.equal(
            formatPriceLabel({ Currency: 'lira', Value: 6000000 }, 'rental'),
            '6,000,000 ل.س/شهرياً',
        )
        assert.equal(formatPriceLabel(10000, 'buy'), '10,000$')
        assert.equal(formatPriceLabel(null, 'buy', { priceOnCall: true }), 'السعر عند الاتصال')
        assert.equal(formatPriceLabel(null, 'buy'), '')
    })
})

describe('normalizeLocation', () => {
    it('normalizes legacy region/village/street fields', () => {
        const loc = normalizeLocation({
            region: 'السويداء',
            village: 'شهبا',
            street: 'الشارع الرئيسي',
        })
        assert.equal(loc.region, 'السويداء')
        assert.equal(loc.village, 'شهبا')
        assert.equal(loc.label, 'السويداء . شهبا . الشارع الرئيسي')
        assert.equal(loc.governorateId, undefined)
    })

    it('normalizes v4.0 location IDs and nested objects', () => {
        const loc = normalizeLocation({
            governorateId: 1,
            districtId: 101,
            villageId: 10101,
            governorate: { id: 1, name: 'السويداء' },
            district: { id: 101, name: 'منطقة السويداء' },
            village: { id: 10101, name: 'عتيل' },
            landmark: 'قرب الدوار',
        })
        assert.equal(loc.governorateId, 1)
        assert.equal(loc.districtId, 101)
        assert.equal(loc.villageId, 10101)
        assert.equal(loc.landmark, 'قرب الدوار')
        assert.equal(loc.label, 'السويداء . منطقة السويداء . عتيل')
    })

    it('falls back to user.location when detail has no location parts', () => {
        const loc = normalizeLocation(null, { location: 'Swaida' })
        assert.equal(loc.label, 'Swaida')
    })
})

describe('normalizeCarDetails', () => {
    it('preserves legacy car fields without overwriting missing fields', () => {
        const car = normalizeCarDetails({
            company: 'Toyota',
            model: 'Corolla',
            carClass: 'sedan',
            transmission: 'automatic',
        })
        assert.equal(car.company, 'Toyota')
        assert.equal(car.model, 'Corolla')
        assert.equal(car.bodyType, 'sedan')
        assert.equal(car.year, undefined)
        assert.equal(car.odometer, undefined)
        assert.equal(car.brandId, undefined)
    })

    it('normalizes v4.0 car fields including brandId, modelId, bodyType, fuelType, and usedPartsDetails', () => {
        const car = normalizeCarDetails({
            brandId: 'brand-uuid',
            modelId: 'model-uuid',
            brand: { id: 'brand-uuid', name: 'Kia' },
            model: { id: 'model-uuid', name: 'Cerato' },
            bodyType: 'sedan',
            fuelType: 'gasoline',
            mechanicalCondition: 'used_parts',
            usedPartsDetails: 'Replaced engine in 2023',
            year: 2018,
            odometer: 120000,
        })
        assert.equal(car.brandId, 'brand-uuid')
        assert.equal(car.modelId, 'model-uuid')
        assert.equal(car.company, 'Kia')
        assert.equal(car.model, 'Cerato')
        assert.equal(car.bodyType, 'sedan')
        assert.equal(car.fuelType, 'gasoline')
        assert.equal(car.usedPartsDetails, 'Replaced engine in 2023')
    })
})

describe('normalizeRealEstateDetails', () => {
    it('normalizes legacy floors and v4.0 floorNumber/totalFloors', () => {
        const apt = normalizeRealEstateDetails({ floorNumber: 3, areaResidential: 120 })
        assert.equal(apt.floorNumber, 3)
        assert.equal(apt.floorLabel, 'طابق 3')

        const villa = normalizeRealEstateDetails({ totalFloors: 2, areaLand: 500, rooms: 6 })
        assert.equal(villa.totalFloors, 2)
        assert.equal(villa.floorLabel, '2 طوابق')

        const legacy = normalizeRealEstateDetails({ floors: 4 })
        assert.equal(legacy.floors, 4)
        assert.equal(legacy.floorLabel, 'طابق 4')

        const empty = normalizeRealEstateDetails({})
        assert.equal(empty.floorLabel, '')
        assert.equal(empty.floorNumber, undefined)
        assert.equal(empty.totalFloors, undefined)
    })
})
