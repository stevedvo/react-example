type PowerReadingProps =
{
    label: string;
    watts: number;
}

export function PowerReading({ label, watts }: PowerReadingProps)
{
    return <p>{label}: {watts} W</p>;
}
