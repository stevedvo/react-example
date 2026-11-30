import { useState } from 'react'

type PowerReadingProps =
{
    label: string;
    watts: number;
}

function PowerReading({ label, watts }: PowerReadingProps)
{
    return <p>{label}: {watts} W</p>;
}

type PowerSliderProps =
{
    id: string;
    label: string;
    watts: number;
    onWattsChange: (watts: number) => void;
};

function PowerSlider({ id, label, watts, onWattsChange }: PowerSliderProps)
{
    return (
        <div>
            <label htmlFor={id}>{label}</label>
            <input id={id} type="range" min={0} max={1000} step={50} value={watts} onChange={event => onWattsChange(event.currentTarget.valueAsNumber)}
            />
        </div>
    );
}

export default function App()
{
    const [watts, setWatts] = useState(0);

    const [solarWatts, setSolarWatts] = useState(450);
    const [batteryWatts, setBatteryWatts] = useState(200);
    const gridWatts = watts - solarWatts - batteryWatts;
    const importExport = gridWatts > 0 ? 'Importing' : gridWatts < 0 ? 'Exporting' : 'Balanced';

    const readings =
    [
        { id: 'load', label: 'Current load', watts },
        { id: 'solar', label: 'Solar generation', watts: solarWatts },
        { id: 'battery', label: 'Battery discharge', watts: batteryWatts },
    ];

    const [loadError, setLoadError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    async function loadSampleReadings()
    {
        setLoadError(null);
        setIsLoading(true);

        try
        {
            const response = await fetch('/api/power');

            if (!response.ok)
            {
                throw new Error(`HTTP ${response.status}`);
            }

            const snapshot = await response.json();
            setWatts(snapshot.loadWatts);
            setSolarWatts(snapshot.solarWatts);
            setBatteryWatts(snapshot.batteryWatts);
        }
        catch
        {
            setLoadError('Could not load the sample readings.');
        }
        finally
        {
            setIsLoading(false);
        }
    }

    return (
        <main>
            <h1>Power monitor</h1>
            {readings.map((reading) =>
            (
                <PowerReading key={reading.id} label={reading.label} watts={reading.watts} />
            ))}

            <PowerSlider id="battery-watts" label="Adjust battery discharge" watts={batteryWatts} onWattsChange={setBatteryWatts} />
            <PowerSlider id="solar-watts" label="Adjust solar generation" watts={solarWatts} onWattsChange={setSolarWatts} />

            <p>Grid power: {gridWatts} W</p>
            <p>{importExport} {Math.abs(gridWatts)} W</p>

            <button onClick={() => setWatts(previous => previous + 100)}>Add 100 W</button>
            <button onClick={() => setWatts(0)}>Reset</button>
            <button onClick={loadSampleReadings} disabled={isLoading}>
                {isLoading ? 'Loading...' : 'Load sample readings'}
            </button>
            {loadError && <p role="alert">{loadError}</p>}
            <br />
        </main>
    );
}