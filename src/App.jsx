import { STANDARD, soundingNotes, bassNote } from './theory/fretboard.js'
import { useState, useEffect } from 'react'
import Fretboard from './components/Fretboard.jsx'
import NotesDisplay from './components/NotesDisplay.jsx'
import { nameChord } from './theory/analyze.js'
import ChordDisplay from './components/ChordDisplay.jsx'
import { playString, strum } from './audio/player.js'
import { nextFreeSlot, saveSlot } from './state/slots.js'

function App() {
    const [frets, setFrets] = useState([null, null, null, null, null, null])
    const [slots, setSlots] = useState([
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
    ])
    const state = { tuning: STANDARD, frets: frets }
    const notes = soundingNotes(state)
    const bass = bassNote(state)
    const chordName = nameChord(state)

    useEffect(() => {
        function handleKeyDown(e) {
            if (e.target.tagName === 'INPUT' || e.repeat) return

            const code = e.code
            if (code.startsWith('Digit')) {
                const index = parseInt(code.at(-1)) - 1
                if (index < slots.length && index >= 0) {
                    if (e.shiftKey)
                        setSlots(
                            saveSlot(slots, index, {
                                tuning: STANDARD,
                                frets: frets,
                            }),
                        )
                    else if (slots[index]) setFrets(slots[index].frets)
                }
            } else if (e.code.startsWith('Key')) {
                const key = e.key.toLowerCase()
                if (key === 's') strum(notes, 'down')
                if (key === 'w') strum(notes, 'up')
            }
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [slots, frets, notes])

    return (
        <main>
            <h1>Hello Sentino</h1>
            <h2>Learn Guitar with Me</h2>
            <h3>Strings: </h3>
            <ChordDisplay chordName={chordName} />
            <Fretboard frets={frets} onChange={handleFretsChange} />
            <button onClick={() => strum(notes, 'down', 20)}>↓</button>
            <button onClick={() => strum(notes, 'up', 20)}>↑</button>
            <button onClick={() => saveSlot(slots, nextFreeSlot(slots), state)}>
                Save
            </button>
            <div className={'container'}>
                <label htmlFor="Mizona">Mizona (E):</label>
                <input
                    className={'stringInput'}
                    id="Mizona"
                    type="number"
                    min="0"
                    max="15"
                    value={frets[0] ?? ''}
                    onChange={(e) => updateFret(0, e.target.value)}
                />

                <label htmlFor="La">Lá (A): </label>
                <input
                    className={'stringInput'}
                    id="La"
                    type="number"
                    min="0"
                    max="15"
                    value={frets[1] ?? ''}
                    onChange={(e) => updateFret(1, e.target.value)}
                />

                <label htmlFor="Re">Ré (D):</label>
                <input
                    className={'stringInput'}
                    id="Re"
                    type="number"
                    min="0"
                    max="15"
                    value={frets[2] ?? ''}
                    onChange={(e) => updateFret(2, e.target.value)}
                />

                <label htmlFor="Sol">Sol (G):</label>
                <input
                    className={'stringInput'}
                    id="Sol"
                    type="number"
                    min="0"
                    max="15"
                    value={frets[3] ?? ''}
                    onChange={(e) => updateFret(3, e.target.value)}
                />

                <label htmlFor="Si">Si (B):</label>
                <input
                    className={'stringInput'}
                    id="Si"
                    type="number"
                    min="0"
                    max="15"
                    value={frets[4] ?? ''}
                    onChange={(e) => updateFret(4, e.target.value)}
                />

                <label htmlFor="Mizinha">Mizinha (e): </label>
                <input
                    className={'stringInput'}
                    id="Mizinha"
                    type="number"
                    min="0"
                    max="15"
                    value={frets[5] ?? ''}
                    onChange={(e) => updateFret(5, e.target.value)}
                />
            </div>
            <button
                type="button"
                onClick={() => setFrets([null, null, null, null, null, null])}
            >
                Clear
            </button>
            <NotesDisplay notes={notes} bass={bass} />
            <pre>{JSON.stringify(bass)}</pre>
        </main>
    )

    function updateFret(index, raw) {
        const copy = [...frets] // copy the array; never change state directly
        copy[index] = raw === '' ? null : Number(raw)
        handleFretsChange(copy) // → React runs App again with the new frets
    }

    function handleFretsChange(newFrets) {
        const changed = newFrets.findIndex((fret, i) => fret !== frets[i])
        if (changed !== -1) {
            playString(state.tuning, changed, newFrets[changed])
        }
        setFrets(newFrets)
    }
}

export default App
