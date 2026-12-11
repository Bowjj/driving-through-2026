import { journey } from "../../content/journey";

export function JourneyCover({ ready, onStart }: { ready: boolean; onStart: () => void }) {
  return (
    <div className="narrative journey-cover">
      <h1>{journey.opening.title} <em>{journey.opening.year}.</em></h1>
      <p className="subtitle">{journey.cover.description}</p>
      <button className="journey-start" type="button" onClick={onStart} disabled={!ready}>
        Start the journey
        <svg viewBox="0 0 18 14" width="18" height="14" fill="none" aria-hidden="true">
          <path d="M2 7h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <p className="cover-credit eyebrow">{journey.cover.author}</p>
    </div>
  );
}
