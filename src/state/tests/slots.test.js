import { describe, it, expect } from 'vitest'
import { STANDARD } from '../../theory/fretboard.js'
import { nextFreeSlot, saveSlot } from '../slots.js'

const openC = { tuning: STANDARD, frets: [null, 3, 2, 0, 1, 0] }
const openG = { tuning: STANDARD, frets: [3, 2, 0, 0, 3, 3] }
const openA = { tuning: STANDARD, frets: [null, 0, 2, 2, 2, 0] }
const empty = Array(9).fill(null)
const full = Array(9).fill(openC)

describe('saveSlot', () => {
    it('puts the shape at the given index', () => {
        const givenIndex = 2
        const halfFull = [
            openC,
            null,
            null,
            openG,
            openG,
            openA,
            null,
            openA,
            openC,
        ]

        const slots = saveSlot(halfFull, givenIndex, openC)

        expect(slots).toEqual([
            openC,
            null,
            openC,
            openG,
            openG,
            openA,
            null,
            openA,
            openC,
        ])
    })

    it('overwrites a slot that is already taken', () => {
        const originalArray = [
            openC,
            null,
            openC,
            null,
            openA,
            openG,
            openC,
            openA,
            openG,
        ]
        const givenIndex = 5

        const slots = saveSlot(originalArray, givenIndex, openC)

        expect(slots).toEqual([
            openC,
            null,
            openC,
            null,
            openA,
            openC,
            openC,
            openA,
            openG,
        ])
    })

    it('does not change the original array', () => {
        const originalArray = [
            openC,
            null,
            openC,
            null,
            openA,
            openG,
            openC,
            openA,
            openG,
        ]
        const copyArray = [...originalArray]

        const slots = saveSlot(originalArray, 0, openG)

        expect(slots).not.toBe(originalArray)
        expect(originalArray).toEqual(copyArray)
    })
})

describe('nextFreeSlot', () => {
    it('returns 0 when every slot is empty', () => {
        const index = nextFreeSlot(empty)

        expect(index).toEqual(0)
    })

    it('returns the first empty index when some slots are taken', () => {
        const halfFull = [
            openC,
            openC,
            openC,
            null,
            null,
            null,
            openA,
            openC,
            openG,
        ]

        const index = nextFreeSlot(halfFull)

        expect(index).toEqual(3)
    })

    it('returns the last index when every slot is taken', () => {
        const index = nextFreeSlot(full)

        expect(index).toEqual(8)
    })

    it('skips taken slots even when they are not at the start', () => {
        const slotsWithHoles = [
            openC,
            null,
            openC,
            null,
            openA,
            openG,
            openC,
            openA,
            openG,
        ]

        const index = nextFreeSlot(slotsWithHoles)

        expect(index).toEqual(1)
    })
})
