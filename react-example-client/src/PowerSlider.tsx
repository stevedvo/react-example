type PowerSliderProps =
{
    id: string;
    label: string;
    watts: number;
    onWattsChange: (watts: number) => void;
};

export function PowerSlider({ id, label, watts, onWattsChange }: PowerSliderProps)
{
    return (
        <div>
            <label htmlFor={id}>{label}</label>
            <input id={id} type="range" min={0} max={1000} step={50} value={watts} onChange={event => onWattsChange(event.currentTarget.valueAsNumber)}
            />
        </div>
    );
}
