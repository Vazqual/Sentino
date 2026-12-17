import { useState } from 'react'
import Fretboard from './components/Fretboard.jsx'

function App() {
    const [frets, setFrets] = useState([null, null, null, null, null, null])

    const OFFSETS = [4, 9, 14, 19, 23, 28]
    const NOTES = [
        'C',
        'C#/Db',
        'D',
        'D#/Eb',
        'E',
        'F',
        'F#/Gb',
        'G',
        'G#/Ab',
        'A',
        'A#/Bb',
        'B',
    ]

    const stringNames = frets.map((fret, i) =>
        fret === null ? 'X' : NOTES[(fret + OFFSETS[i]) % 12],
    )

    return (
        <main>
            <h1>Hello Sentino</h1>
            <h2>Learn Guitar with Me</h2>
            <h3>Strings: </h3>

            <Fretboard frets={frets} onChange={setFrets} />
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

            <p>String notes: {stringNames.join(' ')}</p>
            <pre>{JSON.stringify(frets)}</pre>
        </main>
    )

    function updateFret(index, raw) {
        const copy = [...frets] // copy the array; never change state directly
        copy[index] = raw === '' ? null : Number(raw)
        setFrets(copy) // → React runs App again with the new frets
    }
}

export default App
