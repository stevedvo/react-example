import { useEffect, useState } from 'react';
import { PowerReading } from './PowerReading';
import { PowerSlider } from './PowerSlider';
import { useSimulatedLoad } from './useSimulatedLoad';

type SavedReading =
{
    id: string;
    loadWatts: number;
    gridWatts: number;
    note?: string;
};

const readingsStorageKey = 'power-monitor.saved-readings';

export default function App()
{
    const { watts, setWatts, isSimulating, toggleSimulation } = useSimulatedLoad(0);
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

    useEffect(() =>
    {
        document.title = `${gridWatts == 0 ? `${importExport}` : `${importExport} ${Math.abs(gridWatts)} W`} | Power monitor`;
    }, [gridWatts, importExport]);

    const [savedReadings, setSavedReadings] = useState<SavedReading[]>(() =>
    {
        try
        {
            const stored = localStorage.getItem(readingsStorageKey);
            return stored === null ? [] : JSON.parse(stored);
        }
        catch
        {
            return [];
        }
    });

    useEffect(() =>
    {
        localStorage.setItem(readingsStorageKey, JSON.stringify(savedReadings));
    }, [savedReadings]);

    function saveReading()
    {
        const reading =
        {
            id: crypto.randomUUID(),
            loadWatts: watts,
            gridWatts,
        };

        setSavedReadings(previous => [...previous, reading]);
    }

    function removeReading(id: string)
    {
        setSavedReadings(previous => previous.filter(reading => reading.id !== id));
    }

    function updateReadingNote(id: string, note: string)
    {
        setSavedReadings(previous => previous.map(reading =>
        {
            if (reading.id === id)
            {
                return { ...reading, note };
            }

            return reading;
        }));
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
            <button onClick={toggleSimulation}>{isSimulating ? 'Stop simulation' : 'Start simulation'}</button>
            <button onClick={loadSampleReadings} disabled={isLoading}>{isLoading ? 'Loading...' : 'Load sample readings'}</button>
            {loadError && <p role="alert">{loadError}</p>}

            <br />

            <button onClick={saveReading}>Save reading</button>

            <ul>
                {savedReadings.map(reading => (
                    <li id={reading.id} key={reading.id}>Load {reading.loadWatts} W, grid {reading.gridWatts} W
                        <label>&nbsp;Note&nbsp;<input value={reading.note ?? ''} onChange={event => updateReadingNote(reading.id, event.currentTarget.value)} /></label>
                        <button onClick={() => removeReading(reading.id)}>Remove</button>
                    </li>
                ))}
            </ul>
        </main>
    );
}