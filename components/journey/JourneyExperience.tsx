"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { journey } from "../../content/journey";
import type { WellnessId } from "../../content/wellness";
import { JourneyCover } from "./JourneyCover";
import { JourneyLoading } from "./JourneyLoading";
import { JourneyScene } from "./JourneyScene";
import { RoadJournal } from "./RoadJournal";
import { useJourneyMotion, type ExperiencePhase } from "./useJourneyMotion";
import { WellnessStop, WellnessWheel } from "./WellnessWheel";

export function JourneyExperience() {
  const [phase, setPhase] = useState<ExperiencePhase>("loading");
  const [wheelActive, setWheelActive] = useState(false);
  const [dimension, setDimension] = useState<WellnessId>("physical");
  const frame = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  useJourneyMotion(frame, phase, setPhase, setWheelActive);
  const wellness = { active: phase === "journey" && wheelActive, selected: dimension, onSelect: setDimension };

  const revealCover = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setPhase("ready");
  }, []);

  useLayoutEffect(() => {
    if (phase === "journey") title.current?.focus({ preventScroll: true });
  }, [phase]);

  return (
    <main className="journey" data-experience={phase} data-wellness-active={wellness.active || undefined}>
      {phase !== "journey" && (
        <JourneyLoading loading={phase === "loading"} onReady={revealCover} />
      )}
      <div className="journey-frame" ref={frame}>
        <header className="masthead frame-inset">
          <div className="journal-mark">
            <svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true">
              <circle cx="18" cy="18" r="15.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <path d="m24.3 11.7-4 8.6-8.6 4 4-8.6Z" fill="currentColor" />
              <circle cx="18" cy="18" r="1.3" fill="var(--paper)" />
              <path d="M18 5.5v2m0 21v2m-12.5-12.5h2m21 0h2" stroke="currentColor" strokeLinecap="round" />
            </svg>
            <span className="eyebrow">The Reflection Journal</span>
          </div>
          <JourneyProgress />
        </header>

        <div className="narratives">
          <div className="departure">
            {phase !== "journey" && (
              <JourneyCover ready={phase === "ready"} onStart={() => setPhase("starting")} />
            )}
            <article className="narrative opening" aria-labelledby="journey-title" data-opening>
              <p className="mile-label eyebrow">{journey.opening.label}</p>
              <h1 id="journey-title" ref={title} tabIndex={-1}>
                {journey.opening.title} <em>{journey.opening.year}</em>
              </h1>
              <p className="subtitle">{journey.opening.subtitle}</p>
              <div className="story-rule" aria-hidden="true"><span /></div>
              <div className="departure-copy">
                <div className="story-copy departure-paragraphs" data-departure-paragraphs>
                  {journey.opening.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
                <p className="story-copy departure-bridge" data-departure-bridge>{journey.opening.bridge}</p>
              </div>
            </article>
          </div>
          <article className="narrative first-mile" aria-labelledby="first-mile-title" data-first-mile>
            <p className="mile-label eyebrow">{journey.firstMile.label}</p>
            <h2 id="first-mile-title">{journey.firstMile.title}</h2>
            <div className="story-rule" aria-hidden="true"><span /></div>
            <p className="story-copy">{journey.firstMile.body}</p>
          </article>
        </div>

        <RoadJournal />
        <JourneyScene stationWheel={<WellnessWheel />} />
        <WellnessStop {...wellness} />

        <footer className="journey-footer frame-inset">
          <p className="eyebrow figure-caption"><span>Fig. 01</span> The Open Road</p>
          <ScrollIndicator />
          <div className="course-note">
            <p className="eyebrow">MH–TBCY <span>·</span> 2026</p>
            <Link className="references-link" href="/references" prefetch={false}>References</Link>
          </div>
        </footer>
      </div>
      <div className="journey-runway" data-runway aria-hidden="true" />
      <div className="journal-distance" aria-hidden="true" />
    </main>
  );
}

function JourneyProgress() {
  return (
    <div className="route-progress eyebrow select-none" aria-hidden="true">
      <span>Route Progress</span>
      <span className="route-track"><span data-track-fill /></span>
      <span className="route-count" data-route-count>00%</span>
    </div>
  );
}

function ScrollIndicator() {
  return (
    <div className="scroll-indicator eyebrow select-none" aria-hidden="true" data-scroll-cue>
      <span>Scroll to drive</span>
      <svg width="16" height="18" viewBox="0 0 16 18" fill="none">
        <path d="M8 2v12m-4-4 4 4 4-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
