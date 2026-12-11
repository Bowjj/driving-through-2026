import { milestones, roadsideMessages, stressors } from "../../content/journey";
import { WellnessWheel } from "./Roadside";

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
                  <h2 id={`${reflection.id}-title`}>{reflection.title}</h2>
                  <p>{reflection.body}</p>
                  {reflection.id === "assumptions" && (
                    <p className="journal-aside roadside-transcript">The roadside signs show examples of stigma: {roadsideMessages.map(({ text }) => `“${text}”`).join(", ")}.</p>
                  )}
                  {reflection.id === "wellness-wheel" && (
                    <svg className="static-wheel" viewBox="-40 -40 80 80" aria-hidden="true">
                      <WellnessWheel />
                    </svg>
                  )}
                  {reflection.id === "what-i-carry" && (
                    <p className="journal-aside">
                      <span>On the packing list</span> {stressors.map(({ label }) => label.toLowerCase()).join(" · ")}
                    </p>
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
