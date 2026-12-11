import { arrival, classQuote, milestones, roadsideMessages, stressModel } from "../../content/journey";
import { wellnessFocus } from "../../content/wellness";
import { WellnessTranscript } from "./WellnessWheel";

const focusPassages: Record<string, string> = {
  "emotional-focus": wellnessFocus.emotional,
  "spiritual-focus": wellnessFocus.spiritual,
  "intellectual-focus": wellnessFocus.intellectual,
};

export function RoadJournal() {
  return (
    <div className="road-journal" data-road-journal>
      <div className="journal-scroll" data-journal-scroll>
        {milestones.map((milestone) => (
          <div key={milestone.id} className="journal-thread" data-thread={milestone.id}>
            {milestone.reflections.map((reflection) => (
              <article
                key={reflection.id}
                className="journal-beat"
                aria-labelledby={`${reflection.id}-title`}
                data-beat={reflection.id}
                data-distance={reflection.distance}
                data-position={reflection.position}
              >
                <div className="journal-copy">
                  {reflection.label && <p className="journal-label eyebrow">{reflection.label}</p>}
                  <h2 id={`${reflection.id}-title`} className={reflection.quiet ? "sr-only" : undefined}>{reflection.title}</h2>
                  {reflection.paragraphs && (
                    <div className="journal-prose">
                      {reflection.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    </div>
                  )}
                  {focusPassages[reflection.id] && <p className="journal-prose">{focusPassages[reflection.id]}</p>}
                  {reflection.id === "assumptions" && (
                    <p className="journal-aside roadside-transcript">
                      The roadside signs leave {roadsideMessages.assumptions.map(({ text }) => `“${text}”`).join(", ")} behind.
                      Later signs read {roadsideMessages.understanding.map((text) => `“${text}”`).join(", ")}.
                    </p>
                  )}
                  {reflection.id === "stress-model" && <StressKey />}
                  {reflection.id === "wellness-wheel" && <WellnessTranscript />}
                  {reflection.id === "looking-back" && <blockquote className="journal-quote" lang="ceb">“{classQuote}”</blockquote>}
                  {reflection.id === "overlook" && (
                    <div className="journal-colophon">
                      <p className="journal-label eyebrow">{arrival.next}</p>
                      <p className="journal-prose">{arrival.thanks}</p>
                      <p className="journal-signature">
                        {arrival.signature}<br />
                        <time dateTime="2026-12">{arrival.date}</time>
                      </p>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function StressKey() {
  return (
    <dl className="stress-key">
      <div><dt>Car capacity</dt><dd>{stressModel.capacity}</dd></div>
      <div><dt>Luggage</dt><dd>{stressModel.luggage.map(({ label }) => label.toLowerCase()).join(" · ")}</dd></div>
      <div><dt>Uphill road</dt><dd>{stressModel.road}</dd></div>
      <div><dt>Personal susceptibility</dt><dd>{stressModel.susceptibility}</dd></div>
      <div><dt>Protective factors</dt><dd>{stressModel.protection}</dd></div>
    </dl>
  );
}
