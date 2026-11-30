import { useState } from 'react'

export default function App()
{
    const [watts, setWatts] = useState(0)

    return (
        <main>
            <h1>Power monitor</h1>
            <p>Current load: {watts} W</p>
            <button onClick={() => setWatts(previous => previous + 100)}>
                Add 100 W
            </button>
            <button onClick={() => setWatts(0)}>
                Reset
            </button>
        </main>
    )
}