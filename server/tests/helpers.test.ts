import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { calculateDistanceKm } from '../src/utils/distance.js'
import { getRatingAverage } from '../src/utils/rating.js'

describe('getRatingAverage', () => {
    it('returns null when there are no ratings', () => {
        assert.equal(getRatingAverage(0, 0), null)
    })

    it('rounds to one decimal', () => {
        assert.equal(getRatingAverage(14, 3), 4.7)
    })
})

describe('calculateDistanceKm', () => {
    it('is zero for the same point', () => {
        const point = { latitude: 23.25, longitude: 77.41 }
        assert.equal(calculateDistanceKm(point, point), 0)
    })

    it('is about 111 km for one degree of latitude', () => {
        const km = calculateDistanceKm({ latitude: 0, longitude: 0 }, { latitude: 1, longitude: 0 })
        assert.ok(Math.abs(km - 111.19) < 0.1)
    })
})