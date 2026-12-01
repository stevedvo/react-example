import { useEffect, useState } from 'react';

export function useSimulatedLoad(initialWatts: number)
{
    const [watts, setWatts] = useState(initialWatts);
    const [isSimulating, setIsSimulating] = useState(false);

    useEffect(() =>
    {
        if (!isSimulating)
        {
            return;
        }

        const timerId = window.setInterval(() =>
        {
            setWatts(previous => previous + 100);
        }, 1000);

        return () => window.clearInterval(timerId);
    }, [isSimulating]);

    function toggleSimulation()
    {
        setIsSimulating(previous => !previous);
    }

    return { watts, setWatts, isSimulating, toggleSimulation };
}