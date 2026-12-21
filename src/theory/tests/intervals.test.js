import { describe, it, expect } from 'vitest'
import { interval, intervalName } from '../intervals.js'

describe('interval', () => {
    it('should return correct interval between two intervals', () => {
        expect(interval(0, 4)).toBe(4)
        expect(interval(0, 7)).toBe(7)
        expect(interval(9, 0)).toBe(3)
        expect(interval(5, 5)).toBe(0)
        expect(intervalName(0)).toBe('R')
        expect(intervalName(10)).toBe('b7')
    })

    it('measures every note above C', () => {
        for (let note = 0; note < 12; note++) {
            expect(interval(0, note)).toBe(note)
        }
    })

    it('wraps around when the note is below the root', () => {
        expect(interval(11, 0)).toBe(1) // B → C: minor 2nd
        expect(interval(7, 2)).toBe(7) // G → D: perfect 5th
        expect(interval(4, 0)).toBe(8) // E → C: minor 6th
        expect(interval(2, 0)).toBe(10) // D → C: minor 7th
    })

    it('always stays between 0 and 11', () => {
        for (let root = 0; root < 12; root++) {
            for (let note = 0; note < 12; note++) {
                const result = interval(root, note)
                expect(result).toBeGreaterThanOrEqual(0)
                expect(result).toBeLessThanOrEqual(11)
            }
        }
    })

    it('adds up to an octave when the two notes swap places', () => {
        // C → E is a major 3rd (4), E → C is a minor 6th (8): 4 + 8 = 12
        for (let a = 0; a < 12; a++) {
            for (let b = 0; b < 12; b++) {
                if (a === b) continue
                expect(interval(a, b) + interval(b, a)).toBe(12)
            }
        }
    })
})

describe('intervalName', () => {
    it('names the intervals that build chords', () => {
        expect(intervalName(3)).toBe('b3') // minor 3rd
        expect(intervalName(4)).toBe('3') // major 3rd
        expect(intervalName(6)).toBe('b5') // diminished 5th
        expect(intervalName(7)).toBe('5') // perfect 5th
        expect(intervalName(8)).toBe('#5') // augmented 5th
        expect(intervalName(11)).toBe('7') // major 7th
    })

    it('names the interval between two real notes', () => {
        expect(intervalName(interval(9, 0))).toBe('b3') // A → C: Am has a minor 3rd
        expect(intervalName(interval(7, 11))).toBe('3') // G → B: G has a major 3rd
        expect(intervalName(interval(2, 9))).toBe('5') // D → A: the 5th of D
    })
})
