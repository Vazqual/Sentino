import { describe, it, expect } from 'vitest'
import { NOTE_NAMES, pitchClass, noteName } from './notes.js'

describe('notes', () => {
    it('has 12 note names starting at C', () => {
        expect(NOTE_NAMES.length).toBe(12)
        expect(NOTE_NAMES[0]).toBe('C')
    })

    it('reduces MIDI numbers to pitch classes', () => {
        expect(pitchClass(60)).toBe(0)   // middle C
        expect(pitchClass(64)).toBe(4)   // E
        expect(pitchClass(40)).toBe(4)   // low E string, also E
    })

    it('names pitch classes', () => {
        expect(noteName(0)).toBe('C')
        expect(noteName(4)).toBe('E')
        expect(noteName(10)).toBe('A#')
    })
})