import { describe, it, expect } from 'vitest'
import { STANDARD, soundingNotes, bassNote } from './fretboard.js'

const openC = { tuning: STANDARD, frets: [null, 3, 2, 0, 1, 0] }
const openG = { tuning: STANDARD, frets: [3, 2, 0, 0, 3, 3] }
const fullOpenG = { tuning: STANDARD, frets: [3, 2, 0, 0, 3, 3] }



describe('fretboard', () => {
    it('turns open C into C E G C E', () => {
        const names = soundingNotes(openC).map((n) => n.name)
        expect(names).toEqual(['C', 'E', 'G', 'C', 'E'])
    })

    it('finds C as the bass of open C', () => {
        expect(bassNote(openC).name).toBe('C')
    })

    it('returns an empty list and null bass when every string is muted', () => {
        const silent = { tuning: STANDARD, frets: [null, null, null, null, null, null] }

        expect(soundingNotes(silent)).toEqual([])
        expect(bassNote(silent)).toBe(null)
        expect(bassNote(silent)).toBe(null)
    })
})