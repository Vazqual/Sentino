const NUM_FRETS = 15
const NUM_STRING = 6

const LEFT = 40 // espaço à esquerda da pestana, para os "x" e "o"
const TOP = 30

const STRING_SPACING = 30
const NUT_WIDTH = 10
const FRET_SPACING = 90
const FRET_LENGTH = NUM_FRETS * FRET_SPACING
const FRET_HEIGHT = NUM_STRING * STRING_SPACING

const WIDTH = LEFT + NUT_WIDTH + FRET_LENGTH
const HEIGHT = TOP + NUM_STRING * STRING_SPACING

function stringY(stringIndex) {
    return TOP + ((2 * (5 - stringIndex) + 1) * STRING_SPACING) / 2
}
function fretX(fret) {
    return LEFT + NUT_WIDTH + fret * FRET_SPACING
}

function circleX(k) {
    return LEFT + NUT_WIDTH + k * FRET_SPACING - FRET_SPACING / 2
}

export default function Fretboard({ frets, onChange }) {
    function handleFretClick(stringIndex, fret) {
        const copy = [...frets]
        copy[stringIndex] = frets[stringIndex] === fret ? 0 : fret
        onChange(copy)
    }

    function handleNutClick(stringIndex) {
        const copy = [...frets]
        copy[stringIndex] = frets[stringIndex] === null ? 0 : null
        onChange(copy)
    }

    return (
        <svg width={WIDTH} height={HEIGHT}>
            {/*fretboard*/}
            <rect
                x={LEFT}
                y={TOP}
                width={WIDTH - LEFT}
                height={FRET_HEIGHT}
                fill="#B19F85"
            />
            {/*nut*/}
            <rect
                x={LEFT}
                y={TOP}
                width={NUT_WIDTH}
                height={FRET_HEIGHT}
                stroke="grey"
                fill="#F6F6F6"
            />
            {[3, 5, 7, 9].map((k) => (
                <circle
                    key={k}
                    cx={circleX(k)}
                    cy={TOP + FRET_HEIGHT / 2}
                    r={10}
                    stroke="grey"
                    fill="silver"
                />
            ))}
            <circle
                cx={circleX(12)}
                cy={TOP + FRET_HEIGHT / 3}
                r={10}
                stroke="grey"
                fill="silver"
            />
            <circle
                cx={circleX(12)}
                cy={TOP + (2 * FRET_HEIGHT) / 3}
                r={10}
                stroke="grey"
                fill="silver"
            />
            {Array.from({ length: NUM_FRETS }, (_, i) => i + 1).map((k) => (
                <line
                    key={k}
                    x1={fretX(k)}
                    y1={TOP}
                    x2={fretX(k)}
                    y2={HEIGHT}
                    stroke="silver"
                    strokeWidth={2}
                />
            ))}
            {Array.from({ length: NUM_STRING }, (_, i) => i).map((k) => (
                <line
                    key={k}
                    x1={LEFT}
                    y1={stringY(k)}
                    x2={WIDTH}
                    y2={stringY(k)}
                    stroke="black"
                    strokeWidth={2}
                />
            ))}
            {frets.map((fret, i) => {
                if (fret === null)
                    return (
                        <text
                            key={i}
                            x={LEFT / 2}
                            y={stringY(i)}
                            textAnchor="middle"
                            dominantBaseline="middle"
                        >
                            X
                        </text>
                    )
                if (fret === 0)
                    return (
                        <text
                            key={i}
                            x={LEFT / 2}
                            y={stringY(i)}
                            textAnchor="middle"
                            dominantBaseline="middle"
                        >
                            o
                        </text>
                    )
                return (
                    <circle
                        key={i}
                        cx={circleX(fret)}
                        cy={stringY(i)}
                        r={10}
                        stroke="darkred"
                        fill="red"
                        opacity={0.5}
                    />
                )
            })}
            {Array.from({ length: NUM_FRETS }, (_, f) => f + 1).map((f) =>
                Array.from({ length: NUM_STRING }, (_, i) => i).map((i) => (
                    <rect
                        key={`${i}-${f}`}
                        x={fretX(f - 1)}
                        y={stringY(i) - STRING_SPACING / 2}
                        width={FRET_SPACING}
                        height={STRING_SPACING}
                        fill="transparent"
                        onClick={() => handleFretClick(i, f)}
                    />
                )),
            )}

            {Array.from({ length: NUM_STRING }, (_, i) => i).map((i) => (
                <rect
                    key={`nut-${i}`}
                    x={0}
                    y={stringY(i) - STRING_SPACING / 2}
                    width={LEFT}
                    height={STRING_SPACING}
                    fill="transparent"
                    onClick={() => handleNutClick(i)}
                />
            ))}
        </svg>
    )
}
