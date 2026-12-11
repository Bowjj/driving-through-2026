import { wellnessDimensions, wellnessFocus, wellnessStop, type WellnessId } from "../../content/wellness";

export type WellnessSelection = {
  active: boolean;
  selected: WellnessId;
  onSelect: (id: WellnessId) => void;
};

const outerRadius = 34;
const steps = Array.from({ length: 10 }, (_, index) => outerRadius * (index + 1) / 10);
const sliceAngle = 360 / wellnessDimensions.length;
const labelPositions = [
  [22, -48], [44, -19], [44, 19], [22, 48],
  [-22, 48], [-44, 19], [-44, -19], [-22, -48],
] as const;

function point(radius: number, angle: number) {
  const radians = angle * Math.PI / 180;
  return `${(radius * Math.cos(radians)).toFixed(4)} ${(radius * Math.sin(radians)).toFixed(4)}`;
}

function sector(radius: number, index: number) {
  const start = index * sliceAngle - 90;
  return `M0 0L${point(radius, start)}A${radius} ${radius} 0 0 1 ${point(radius, start + sliceAngle)}Z`;
}

export function WellnessWheel({ selection }: { selection?: WellnessSelection }) {
  return (
    <g className={selection ? "wellness-wheel-face" : "station-wheel"} aria-hidden={!selection}>
      <circle r="38" fill="#4f594c" stroke="#535d4e" strokeWidth="1.7" />
      {wellnessDimensions.map((dimension, index) => {
        const [labelX, labelY] = labelPositions[index];
        const labelSide = Math.sign(labelX);
        const midpoint = (index + .5) * sliceAngle - 90;
        const choose = selection ? () => selection.onSelect(dimension.id) : undefined;
        return (
          <g
            key={dimension.id}
            className="wellness-slice"
            role={selection ? "button" : undefined}
            tabIndex={selection ? 0 : undefined}
            aria-pressed={selection ? selection.selected === dimension.id : undefined}
            aria-controls={selection ? "wellness-detail" : undefined}
            aria-label={selection ? `${dimension.name}, ${dimension.rating} out of 10` : undefined}
            onClick={choose}
            onKeyDown={choose ? (event) => {
              if (event.key !== "Enter" && event.key !== " ") return;
              event.preventDefault();
              choose();
            } : undefined}
          >
            <path d={sector(outerRadius, index)} fill="#f0e5c8" stroke="#646e57" strokeWidth=".5" />
            <path className="wellness-slice-fill" d={sector(steps[dimension.rating - 1], index)} fill={dimension.color} stroke="none" />
            <path className="wellness-slice-outline" d={sector(outerRadius, index)} fill="none" stroke="#5b4434" strokeWidth="1.7" />
            {dimension.id in wellnessFocus && (
              <circle cx="0" cy="-36" r="1.25" fill="#f5eacb" stroke="none" transform={`rotate(${sliceAngle * (index + .5)})`} />
            )}
            {selection && (
              <>
                <path className="wellness-touch-wedge" d={sector(38, index)} fill="transparent" stroke="none" />
                <rect className="wellness-touch-label" x={labelSide < 0 ? labelX - 47 : labelX - 3} y={labelY - 8} width="50" height="16" fill="transparent" stroke="none" />
                <path className="wellness-label-leader" d={`M${point(38, midpoint)}L${labelX - 2 * labelSide} ${labelY}`} />
                <text className="wellness-dimension-label" x={labelX} y={labelY} dy=".33em" textAnchor={labelSide < 0 ? "end" : "start"}>
                  {dimension.name}
                </text>
              </>
            )}
          </g>
        );
      })}
      <g fill="none" stroke="#536150" strokeWidth=".44" opacity=".55" pointerEvents="none">
        {steps.map((radius) => <circle key={radius} r={radius} />)}
      </g>
      <circle r="2.4" fill="#f5eacb" stroke="#535d4e" strokeWidth=".7" pointerEvents="none" />
    </g>
  );
}

export function WellnessStop({ active, selected, onSelect }: WellnessSelection) {
  if (!active) return null;

  const dimension = wellnessDimensions.find(({ id }) => id === selected)!;
  const focusArea = selected in wellnessFocus;
  return (
    <aside className="wellness-workbench" aria-labelledby="wellness-stop-heading">
      <h2 id="wellness-stop-heading">My Wellness Wheel</h2>
      <div className="wellness-reading">
        <label className="wellness-choice">
          <span className="sr-only">Wellness dimension</span>
          <select value={selected} onChange={(event) => onSelect(event.target.value as WellnessId)}>
            {wellnessDimensions.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
          </select>
          <span className="wellness-rating" aria-hidden="true">{dimension.rating}/10</span>
          {focusArea && <span className="wellness-focus-mark" aria-hidden="true">Focus area</span>}
        </label>
        <div id="wellness-detail" className="wellness-detail" role="status" aria-atomic="true">
          <span className="sr-only">{dimension.name}: {dimension.rating} out of 10.{focusArea && " One of my focus areas."}</span>
          <WellnessNotes good={dimension.good} improve={dimension.improve} />
        </div>
      </div>
      <figure className="wellness-chart">
        <figcaption id="wellness-instruction">{wellnessStop.instruction}</figcaption>
        <svg viewBox="-97 -55 194 110" aria-describedby="wellness-instruction">
          <WellnessWheel selection={{ active, selected, onSelect }} />
        </svg>
      </figure>
    </aside>
  );
}

export function WellnessTranscript() {
  return (
    <div className="wellness-transcript">
      {wellnessDimensions.map((item) => (
        <div key={item.id} className="wellness-entry">
          <h3>{item.name} <span>{item.rating}/10</span></h3>
          <WellnessNotes good={item.good} improve={item.improve} />
        </div>
      ))}
    </div>
  );
}

function WellnessNotes({ good, improve }: { good: string; improve: string }) {
  return (
    <>
      <p><strong>What&apos;s going well:</strong> {good}</p>
      <p><strong>What can improve:</strong> {improve}</p>
    </>
  );
}
