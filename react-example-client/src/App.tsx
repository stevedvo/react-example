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

    const [solarWatts, setSolarWatts] = useState(450);
    const batteryWatts = 200;
    const gridWatts = watts - solarWatts - batteryWatts;
    const importExport = gridWatts > 0 ? 'Importing' : gridWatts < 0 ? 'Exporting' : 'Balanced';

    const readings =
    [
        { id: 'load', label: 'Current load', watts },
        { id: 'solar', label: 'Solar generation', watts: solarWatts },
        { id: 'battery', label: 'Battery discharge', watts: 200 },
    ];

    return (
        <main>
            <h1>Power monitor</h1>
            {readings.map((reading) =>
            (
                <PowerReading key={reading.id} label={reading.label} watts={reading.watts} />
            ))}

            <label htmlFor="solar-watts">Adjust solar generation</label>
            <input id="solar-watts" type="range" min={0} max={1000} step={50} value={solarWatts} onChange={event => setSolarWatts(event.currentTarget.valueAsNumber)} />

            <p>Grid power: {gridWatts} W</p>
            <p>{importExport} {Math.abs(gridWatts)} W</p>

            <button onClick={() => setWatts(previous => previous + 100)}>Add 100 W</button>
            <button onClick={() => setWatts(0)}>Reset</button>
            <br />
        </main>
    );
}