import { describe, it, expect } from 'vitest'
import { INTERVAL_NAMES, interval, intervalName } from './intervals.js'

describe('interval', () => {
    it('should return correct interval between two intervals', () => {
        expect(interval(0, 4)).toBe(4)
        expect(interval(0, 7)).toBe(7)
        expect(interval(9, 0)).toBe(3)
        expect(interval(5, 5)).toBe(0)
        expect(intervalName(0)).toBe('R')
        expect(intervalName(10)).toBe('b7')
    });
})