import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { getPlatformFee } from '../src/services/payment/fees.js'

describe('getPlatformFee', () => {
    it('charges 40 up to 1000', () => {
        assert.equal(getPlatformFee(1000, false), 40)
    })

    it('charges 60 above 1000', () => {
        assert.equal(getPlatformFee(1001, false), 60)
    })

    it('is free for subscribers', () => {
        assert.equal(getPlatformFee(5000, true), 0)
    })
})