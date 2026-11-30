import { useState } from 'react'

type PowerReadingProps =
{
    label: string
    watts: number
}

function PowerReading({ label, watts }: PowerReadingProps)
{
    return <p>{label}: {watts} W</p>;
}

export default function App()
{
    const [watts, setWatts] = useState(0);

    const readings =
    [
        { id: 'load', label: 'Current load', watts },
        { id: 'solar', label: 'Solar generation', watts: 450 },
        { id: 'battery', label: 'Battery discharge', watts: 200 },
    ];

    return (
        <main>
            <h1>Power monitor</h1>
            {readings.map((reading) =>
            (
                <PowerReading key={reading.id} label={reading.label} watts={reading.watts} />
            ))}
            <button onClick={() => setWatts(previous => previous + 100)}>
                Add 100 W
            </button>
            <button onClick={() => setWatts(0)}>
                Reset
            </button>
            <br />
        </main>
    );
}