// Each chord type as intervals from the root, sorted and without repeats
// (the same format intervalSet returns).
// 0 = root, 2 = 2nd, 3 = minor 3rd, 4 = major 3rd, 5 = 4th,
// 6 = flat 5th, 7 = 5th, 8 = sharp 5th, 10 = minor 7th, 11 = major 7th
export const CHORD_FORMULAS = [
    { suffix: '', name: 'maior', intervals: [0, 4, 7] },
    { suffix: 'm', name: 'menor', intervals: [0, 3, 7] },
    { suffix: 'dim', name: 'diminuto', intervals: [0, 3, 6] },
    { suffix: 'aug', name: 'aumentado', intervals: [0, 4, 8] },
    { suffix: 'sus2', name: 'sus2', intervals: [0, 2, 7] },
    { suffix: 'sus4', name: 'sus4', intervals: [0, 5, 7] },
    { suffix: '7', name: 'dominante', intervals: [0, 4, 7, 10] },
    { suffix: 'maj7', name: 'maior com 7ª', intervals: [0, 4, 7, 11] },
    { suffix: 'm7', name: 'menor com 7ª', intervals: [0, 3, 7, 10] },
]
