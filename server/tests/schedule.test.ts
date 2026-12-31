import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { parseBidTime, parseSchedule } from '../src/utils/schedule.js'

const HOUR = 60 * 60 * 1000
const fromNow = (hours: number) => new Date(Date.now() + hours * HOUR).toISOString()

describe('parseSchedule', () => {
    it('uses the same start and end for an exact time', () => {
        const schedule = parseSchedule({ kind: 'exact', end: fromNow(2) })
        assert.equal(schedule.start.getTime(), schedule.end.getTime())
    })

    it('rejects a time less than 1 hour away', () => {
        assert.throws(() => parseSchedule({ kind: 'exact', end: fromNow(0.5) }), /at least 1 hour/)
    })

    it('rejects a time more than 10 days away', () => {
        assert.throws(() => parseSchedule({ kind: 'exact', end: fromNow(11 * 24) }), /10 days/)
    })

    it('moves a past start to at least 1 hour from now', () => {
        const before = Date.now()
        const schedule = parseSchedule({ kind: 'flexible', start: fromNow(-5), end: fromNow(48) })
        assert.ok(schedule.start.getTime() >= before + HOUR)
    })

    it('rejects a range that ends before it starts', () => {
        assert.throws(
            () => parseSchedule({ kind: 'flexible', start: fromNow(5), end: fromNow(3) }),
            /Invalid time range/
        )
    })

    it('rejects a missing schedule', () => {
        assert.throws(() => parseSchedule(undefined), /Select when/)
    })
})

describe('parseBidTime', () => {
    it('accepts a time inside the requested window', () => {
        const schedule = parseSchedule({ kind: 'flexible', start: fromNow(2), end: fromNow(10) })
        const time = fromNow(4)
        assert.equal(parseBidTime(time, schedule).toISOString(), time)
    })

    it('rejects a past time', () => {
        const schedule = parseSchedule({ kind: 'exact', end: fromNow(3) })
        assert.throws(() => parseBidTime(fromNow(-1), schedule), /at least 1 hour/)
    })
})