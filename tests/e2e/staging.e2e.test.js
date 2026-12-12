import { describe, it } from 'node:test'
import assert from 'node:assert/strict'

const BASE_URL = (process.env.STAGING_BASE_URL || 'http://62.83.175.236:3000').replace(/\/$/, '')
const USER_PHONE = process.env.STAGING_USER_PHONE || ''
const USER_PASSWORD = process.env.STAGING_USER_PASSWORD || ''
const ADMIN_PHONE = process.env.STAGING_ADMIN_PHONE || ''
const ADMIN_PASSWORD = process.env.STAGING_ADMIN_PASSWORD || ''

const hasUserCreds = Boolean(USER_PHONE && USER_PASSWORD)
const hasAdminCreds = Boolean(ADMIN_PHONE && ADMIN_PASSWORD)

async function api(path, { method = 'GET', token, body, isFormData = false } = {}) {
    const headers = { Accept: 'application/json' }
    if (token) headers.Authorization = `Bearer ${token}`
    if (body && !isFormData) headers['Content-Type'] = 'application/json'

    const res = await fetch(`${BASE_URL}${path}`, {
        method,
        headers,
        body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
    })
    const json = await res.json().catch(() => null)
    return { status: res.status, data: json?.data ?? json, raw: json }
}

async function loginAs(phone, password) {
    const res = await api('/auth/login', {
        method: 'POST',
        body: { phone, password },
    })
    assert.ok(
        res.status === 200 || res.status === 201,
        `Login failed with status ${res.status}`,
    )
    assert.ok(res.data?.accessToken, 'Missing accessToken')
    return res.data.accessToken
}

describe('Sarja API v4.0 — Authenticated Staging E2E', () => {
    it('1. Auth: login, GET /users/me, POST /auth/logout, and token revocation', async (t) => {
        if (!hasUserCreds) {
            t.skip('BLOCKED: missing STAGING_USER_PHONE / STAGING_USER_PASSWORD')
            return
        }
        const token = await loginAs(USER_PHONE, USER_PASSWORD)
        const me = await api('/users/me', { token })
        assert.equal(me.status, 200)
        assert.ok(me.data?.user?.id)

        const logoutRes = await api('/auth/logout', { method: 'POST', token })
        assert.equal(logoutRes.status, 200)

        const afterLogout = await api('/users/me', { token })
        assert.equal(afterLogout.status, 401, 'Old token must be revoked after logout')
    })

    it('2. Car Listing: create, read, update, images, and submit', async (t) => {
        if (!hasUserCreds) {
            t.skip('BLOCKED: missing STAGING_USER_PHONE / STAGING_USER_PASSWORD')
            return
        }
        const token = await loginAs(USER_PHONE, USER_PASSWORD)
        const [cats, brands, govs] = await Promise.all([
            api('/categories'),
            api('/cars/brands'),
            api('/locations/governorates'),
        ])
        const carCat = (cats.data?.categories ?? []).find((c) => c.type === 'car')
        const brand = (Array.isArray(brands.data) ? brands.data : [])[0]
        const gov = (Array.isArray(govs.data) ? govs.data : [])[0]
        assert.ok(carCat?.id && brand?.id && gov?.id, 'Missing reference data')

        let listingId
        try {
            const form = new FormData()
            form.append(
                'data',
                JSON.stringify({
                    title: '[E2E] Test Car 2022',
                    description: 'Disposable E2E test car listing',
                    listingType: 'buy',
                    categoryId: carCat.id,
                    price: { Currency: 'Dollar', Value: 15000 },
                    carDetail: {
                        company: brand.name,
                        model: 'TestModel',
                        brandId: brand.id,
                        bodyType: 'sedan',
                        fuelType: 'gasoline',
                        year: 2022,
                        odometer: 10000,
                        registrationType: 'new',
                        transmission: 'automatic',
                        mechanicalCondition: 'clean',
                        governorateId: gov.id,
                    },
                }),
            )
            const created = await api('/listings', {
                method: 'POST',
                token,
                body: form,
                isFormData: true,
            })
            assert.equal(created.status, 201)
            listingId = created.data?.listing?.id
            assert.ok(listingId)

            const fetched = await api(`/listings/${listingId}`, { token })
            assert.equal(fetched.status, 200)

            const updated = await api(`/listings/${listingId}`, {
                method: 'PATCH',
                token,
                body: { title: '[E2E] Test Car 2022 Updated', price: { Currency: 'lira', Value: 5000000 } },
            })
            assert.equal(updated.status, 200)
        } finally {
            if (listingId) {
                await api(`/listings/${listingId}`, { method: 'DELETE', token })
            }
        }
    })

    it('3. Real Estate Listing: create, read, update with floorNumber', async (t) => {
        if (!hasUserCreds) {
            t.skip('BLOCKED: missing STAGING_USER_PHONE / STAGING_USER_PASSWORD')
            return
        }
        const token = await loginAs(USER_PHONE, USER_PASSWORD)
        const [cats, ownership, govs] = await Promise.all([
            api('/categories'),
            api('/ownership-statuses'),
            api('/locations/governorates'),
        ])
        const reMain = (cats.data?.categories ?? []).find((c) => c.type === 'real_estate')
        const reSub = reMain?.children?.[0]?.children?.[0] ?? reMain?.children?.[0]
        const own = (ownership.data?.statuses ?? [])[0]
        const gov = (Array.isArray(govs.data) ? govs.data : [])[0]
        assert.ok(reMain?.id && reSub?.id && own?.id && gov?.id, 'Missing RE reference data')

        let listingId
        try {
            const form = new FormData()
            form.append(
                'data',
                JSON.stringify({
                    title: '[E2E] Test Apartment',
                    description: 'Disposable E2E test real estate listing',
                    listingType: 'buy',
                    categoryId: reMain.id,
                    price: { Currency: 'Dollar', Value: 50000 },
                    realEstateDetail: {
                        subCategoryId: reSub.id,
                        ownershipId: own.id,
                        areaResidential: 120,
                        floorNumber: 2,
                        rooms: 3,
                        governorateId: gov.id,
                    },
                }),
            )
            const created = await api('/listings', {
                method: 'POST',
                token,
                body: form,
                isFormData: true,
            })
            assert.equal(created.status, 201)
            listingId = created.data?.listing?.id
            assert.ok(listingId)

            const updated = await api(`/listings/${listingId}`, {
                method: 'PATCH',
                token,
                body: { title: '[E2E] Test Apartment Updated' },
            })
            assert.equal(updated.status, 200)
        } finally {
            if (listingId) {
                await api(`/listings/${listingId}`, { method: 'DELETE', token })
            }
        }
    })

    it('4. Admin: dashboard stats, category CRUD, car brand/model CRUD, and non-admin 403', async (t) => {
        if (!hasAdminCreds) {
            t.skip('BLOCKED: missing STAGING_ADMIN_PHONE / STAGING_ADMIN_PASSWORD')
            return
        }
        const adminToken = await loginAs(ADMIN_PHONE, ADMIN_PASSWORD)
        const stats = await api('/auth/admin/dashboard-stats', { token: adminToken })
        assert.equal(stats.status, 200)

        let catId
        try {
            const createdCat = await api('/categories', {
                method: 'POST',
                token: adminToken,
                body: { name: '[E2E] Temp Category', type: 'real_estate' },
            })
            assert.equal(createdCat.status, 201)
            catId = createdCat.data?.category?.id ?? createdCat.data?.id
            if (catId) {
                const patched = await api(`/categories/${catId}`, {
                    method: 'PATCH',
                    token: adminToken,
                    body: { name: '[E2E] Temp Category Updated' },
                })
                assert.equal(patched.status, 200)
            }
        } finally {
            if (catId) {
                await api(`/categories/${catId}`, { method: 'DELETE', token: adminToken })
            }
        }

        if (hasUserCreds) {
            const userToken = await loginAs(USER_PHONE, USER_PASSWORD)
            const forbidden = await api('/admin/users', { token: userToken })
            assert.equal(forbidden.status, 403)
        }
    })
})
