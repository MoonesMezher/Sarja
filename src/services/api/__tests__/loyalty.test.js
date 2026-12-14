import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const loyaltySource = readFileSync(
    resolve(import.meta.dirname, '../loyalty.js'),
    'utf8',
)

test('loyalty.js uses /loyalty/me/balance and /loyalty/me/redeem-key (not outdated paths)', () => {
    assert.match(loyaltySource, /apiClient\.get\('\/loyalty\/me\/balance'\)/)
    assert.match(loyaltySource, /apiClient\.get\('\/loyalty\/me\/redeem-key'\)/)
    assert.doesNotMatch(loyaltySource, /\/loyalty\/balance['"`]/)
    assert.doesNotMatch(loyaltySource, /\/loyalty\/redeem-key['"`]/)
})

test('loyalty.js integrates all 11 documented OpenAPI endpoints', () => {
    const expectedCalls = [
        "apiClient.get('/loyalty/me/balance')",
        "apiClient.get('/loyalty/me/redeem-key')",
        "apiClient.get('/loyalty/rewards'",
        "apiClient.post('/loyalty/fuel/claim'",
        "apiClient.post('/loyalty/redemptions/verify'",
        "apiClient.get('/loyalty/worker/me')",
        "apiClient.post('/loyalty/fuel/report'",
        "apiClient.get('/loyalty/admin/workers')",
        "apiClient.post('/loyalty/admin/workers'",
        'apiClient.patch(`/loyalty/admin/workers/${encodeURIComponent(id)}`',
        "apiClient.get('/loyalty/admin/fraud-report'",
    ]
    for (const call of expectedCalls) {
        assert.ok(loyaltySource.includes(call), `Missing expected call: ${call}`)
    }
})
