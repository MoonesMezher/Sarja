import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
    canDeleteListing,
    canEditListing,
    canResubmitListing,
} from '../listingNormalizers.js'

describe('listing status permissions', () => {
    it('canEditListing allows only approved and rejected', () => {
        assert.equal(canEditListing('pending'), false)
        assert.equal(canEditListing('approved'), true)
        assert.equal(canEditListing('rejected'), true)
        assert.equal(canEditListing('archived'), false)
        assert.equal(canEditListing(undefined), false)
    })

    it('canDeleteListing allows only pending and approved', () => {
        assert.equal(canDeleteListing('pending'), true)
        assert.equal(canDeleteListing('approved'), true)
        assert.equal(canDeleteListing('rejected'), false)
        assert.equal(canDeleteListing('archived'), false)
        assert.equal(canDeleteListing(null), false)
    })

    it('canResubmitListing allows only rejected', () => {
        assert.equal(canResubmitListing('pending'), false)
        assert.equal(canResubmitListing('approved'), false)
        assert.equal(canResubmitListing('rejected'), true)
        assert.equal(canResubmitListing('archived'), false)
        assert.equal(canResubmitListing(''), false)
    })
})
