import { useLayoutEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { wheelRadius } from "./IllustratedCar";
import { roadGrade } from "./terrain";
import { stressModel } from "../../content/journey";

gsap.registerPlugin(ScrollTrigger);

const departureDistance = 910;
const skySpeed = .1;
const farHillSpeed = .25;
const nearHillSpeed = .55;
const motionQuery = "(prefers-reduced-motion: no-preference) and (height > 345px)";
const portraitQuery = "(max-width: 640px) and (orientation: portrait)";
const pullAwayProgress = .048;

export type ExperiencePhase = "loading" | "ready" | "starting" | "journey";

type RoutePoint = { scroll: number; distance: number };

function distanceAlongRoute(points: RoutePoint[], scroll: number) {
  const index = points.findIndex((point) => point.scroll > scroll);
  if (index < 1) return points[points.length - 1].distance;

  const from = points[index - 1];
  const to = points[index];
  const width = to.scroll - from.scroll;
  const t = (scroll - from.scroll) / width;
  const pace = (to.distance - from.distance) / width;
  if (index === 1) return t * to.distance;

  // Join adjoining stretches at a shared speed; only the arrival has zero speed.
  const previous = points[index - 2];
  const next = points[index + 1];
  const previousPace = (from.distance - previous.distance) / (from.scroll - previous.scroll);
  const nextPace = next ? (next.distance - to.distance) / (next.scroll - to.scroll) : 0;
  const fromPace = index === 2 ? previousPace : 2 * pace * previousPace / (pace + previousPace);
  const toPace = next ? 2 * pace * nextPace / (pace + nextPace) : 0;
  return from.distance + t * t * (3 - 2 * t) * (to.distance - from.distance)
    + width * t * (1 - t) * ((1 - t) * fromPace - t * toPace);
}

export function useJourneyMotion(
  frame: RefObject<HTMLDivElement | null>,
  phase: ExperiencePhase,
  setPhase: (phase: ExperiencePhase) => void,
  setWheelActive: (active: boolean) => void,
) {
  const scrollDriver = useRef<ScrollTrigger | null>(null);
  const departureRun = useRef(0);

  useLayoutEffect(() => {
    const element = frame.current;
    const route = element?.closest<HTMLElement>(".journey");
    const runway = route?.querySelector<HTMLElement>("[data-runway]");
    if (!element || !route || !runway) return;

    const restoration = history.scrollRestoration;
    history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, behavior: "instant" });

    const media = gsap.matchMedia();
    media.add(motionQuery, () => {
      const portrait = window.matchMedia(portraitQuery);
      const select = gsap.utils.selector(element);
      const [car, sky, farHills, nearHills, roadside, road] = [
        "car", "sky", "far-hills", "near-hills", "roadside", "road",
      ].map((name) => select(`[data-${name}]`)[0]);
      const wheels = select("[data-wheel]");
      const cargo = select("[data-cargo]");
      const cargoLoads = cargo.map((bag) => stressModel.luggage.find(({ id }) => id === bag.getAttribute("data-cargo"))!);
      const [daylight, evening] = [select("[data-daylight]")[0], select("[data-evening]")[0]];
      const [opening, paragraphs, bridge, firstMile, cue, track] = [
        "opening", "departure-paragraphs", "departure-bridge", "first-mile", "scroll-cue", "track-fill",
      ].map((name) => select(`[data-${name}]`)[0] as HTMLElement);
      const count = select("[data-route-count]")[0];
      const journal = select("[data-road-journal]")[0] as HTMLElement;
      const stack = select("[data-journal-scroll]")[0] as HTMLElement;
      const closingReflection = select('[data-beat="carry-forward"]')[0] as HTMLElement;
      const beats = select("[data-beat]") as HTMLElement[];
      const wheelBeat = select('[data-beat="wellness-wheel"]')[0] as HTMLElement;
      const lastBeat = beats[beats.length - 1];
      const lastCopy = lastBeat.querySelector<HTMLElement>(".journal-copy")!;
      const destination = Number(lastBeat.dataset.distance);
      const clamp = gsap.utils.clamp(0, 1);
      const ease = gsap.parseEase("sine.inOut");
      let advance = 0;
      let home = 0;
      let journalHeight = 0;
      let previousPercent = -1;
      let wheelEntry = 0;
      let wheelHold = 0;
      let wheelActive = false;
      let readingRun = 0;
      let points: RoutePoint[] = [];

      function measureJourney() {
        const styles = getComputedStyle(element!);
        advance = Number(styles.getPropertyValue("--car-advance"));
        home = Number(styles.getPropertyValue("--car-home"));
        departureRun.current = element!.offsetHeight + runway!.offsetHeight - window.innerHeight;
        journalHeight = journal.clientHeight;
        const lead = Math.min(68, journalHeight * .24);
        const beatShift = (beat: HTMLElement) => {
          const copyHeight = beat.querySelector<HTMLElement>(".journal-copy")!.offsetHeight;
          const entryTop = Math.min(lead, Math.max(20, journalHeight - copyHeight - 20));
          return journalHeight + beat.offsetTop - entryTop;
        };
        wheelEntry = beatShift(wheelBeat);
        wheelHold = Math.min(330, Math.max(portrait.matches ? 285 : 210, journalHeight * .75));
        const finalLead = portrait.matches ? Math.max(lead, journalHeight * .29) : lead;
        const finalTop = Math.min(finalLead, journalHeight - lastCopy.offsetHeight - 24);
        readingRun = journalHeight + lastBeat.offsetTop - finalTop + wheelHold;
        const arrivalHold = Math.min(44, journalHeight * .12);
        route!.style.setProperty("--journal-run", `${readingRun}px`);
        points = [
          { scroll: 0, distance: 0 },
          { scroll: departureRun.current, distance: departureDistance },
          ...beats.flatMap((beat) => {
            const scroll = departureRun.current + beatShift(beat);
            const distance = Number(beat.dataset.distance);
            if (beat === wheelBeat) {
              // The reading stays still while the car rolls gently past the service station.
              return [{ scroll, distance }, { scroll: scroll + wheelHold, distance: distance + 46 }];
            }
            return [{ scroll: scroll + (beat.offsetTop > wheelBeat.offsetTop ? wheelHold : 0), distance }];
          }),
        ];
        points[points.length - 1].scroll = departureRun.current + readingRun - arrivalHold;
      }

      function reveal(node: HTMLElement, opacity: number, offset = 0) {
        node.style.opacity = String(opacity);
        node.style.transform = `translateY(${offset}px)`;
        node.style.pointerEvents = opacity === 0 ? "none" : "auto";
      }

      function render(scroll: number) {
        const mobile = portrait.matches;
        const distance = distanceAlongRoute(points, scroll);
        const departureProgress = clamp(distance / departureDistance);
        const arriving = ease(clamp((distance - 5550) / (destination - 5550)));
        const carOffset = departureProgress * advance + advance * .24 * arriving;
        const camera = carOffset - distance;
        const grade = roadGrade(home + distance + 89);
        const leavingFirstMile = ease(clamp((scroll - departureRun.current) / (journalHeight * .3)));

        car.setAttribute("transform", `translate(${carOffset} ${grade.lift}) rotate(${grade.angle} ${home + 89} 314)`);
        sky.setAttribute("transform", `translate(${camera * skySpeed} 0)`);
        farHills.setAttribute("transform", `translate(${camera * farHillSpeed} 0)`);
        nearHills.setAttribute("transform", `translate(${camera * nearHillSpeed} 0)`);
        roadside.setAttribute("transform", `translate(${camera} 0)`);
        road.setAttribute("transform", `translate(${camera} 0)`);

        const rotation = (distance / wheelRadius) * (180 / Math.PI);
        wheels.forEach((wheel) => wheel.setAttribute("transform", `rotate(${rotation})`));
        cargo.forEach((bag, index) => {
          const packing = ease(clamp((distance - cargoLoads[index].loadAt) / 185));
          const unpacking = ease(clamp((distance - (3910 - index * 125)) / 190));
          const loaded = packing * (1 - unpacking);
          bag.setAttribute("opacity", String(loaded));
          bag.setAttribute("transform", `translate(0 ${-9 * (1 - loaded)})`);
        });
        const sunset = ease(clamp((distance - 5200) / 690));
        daylight.setAttribute("opacity", String(1 - sunset));
        evening.setAttribute("opacity", String(sunset));

        const departure = ease(clamp((departureProgress - (mobile ? .4 : .35)) / .23));
        const arrival = ease(clamp((departureProgress - (mobile ? .65 : .61)) / (mobile ? .2 : .23)));
        reveal(opening, 1 - departure, -16 * departure);
        reveal(paragraphs, 1 - ease(clamp((departureProgress - (mobile ? .23 : .18)) / .12)));
        reveal(bridge, ease(clamp((departureProgress - (mobile ? .31 : .26)) / .12)));
        reveal(firstMile, arrival * (1 - leavingFirstMile), 16 * (1 - arrival - leavingFirstMile));
        reveal(cue, 1 - clamp((departureProgress - .05) / .2));
        if (mobile) {
          closingReflection.style.setProperty("--closing-opacity", String(1 - ease(clamp((distance - 6050) / 140))));
        }
        // On phones, the scroll reserve can outlast the artwork as browser bars retract.
        const elapsed = gsap.utils.clamp(0, readingRun, scroll - departureRun.current);
        const stationTime = elapsed - wheelEntry;
        const readingTravel = elapsed - gsap.utils.clamp(0, wheelHold, stationTime);
        stack.style.transform = `translateY(${journalHeight - readingTravel}px)`;
        const atStation = stationTime >= 0 && stationTime <= wheelHold;
        if (atStation !== wheelActive) {
          wheelActive = atStation;
          setWheelActive(atStation);
        }

        const progress = distance / destination;
        track.style.transform = `scaleX(${progress})`;
        const percent = Math.floor(progress * 100);
        if (percent !== previousPercent) {
          count.textContent = `${String(percent).padStart(2, "0")}%`;
          previousPercent = percent;
        }
      }

      measureJourney();
      const renderTrigger = (self: ScrollTrigger) => render(self.progress * (self.end - self.start));
      const trigger = ScrollTrigger.create({
        trigger: route,
        start: "top top",
        end: "bottom bottom",
        onRefreshInit: measureJourney,
        onUpdate: renderTrigger,
        onRefresh: renderTrigger,
      });

      scrollDriver.current = trigger;
      renderTrigger(trigger);

      return () => {
        scrollDriver.current = null;
        trigger.kill();
        [car, sky, farHills, nearHills, roadside, road, ...wheels].forEach((node) => {
          node.removeAttribute("transform");
        });
        [opening, paragraphs, bridge, firstMile, cue, track, stack].forEach((node) => node.removeAttribute("style"));
        closingReflection.style.removeProperty("--closing-opacity");
        cargo.forEach((bag) => {
          bag.setAttribute("opacity", "0");
          bag.removeAttribute("transform");
        });
        daylight.removeAttribute("opacity");
        evening.setAttribute("opacity", "0");
        route.style.removeProperty("--journal-run");
        count.textContent = "00%";
        if (wheelActive) setWheelActive(false);
      };
    });

    return () => {
      media.revert();
      history.scrollRestoration = restoration;
    };
  }, [frame, setWheelActive]);

  useLayoutEffect(() => {
    if (phase === "ready" || phase === "journey") {
      ScrollTrigger.refresh();
      return;
    }

    if (phase !== "starting") return;
    const driver = scrollDriver.current;
    if (!driver) {
      setPhase("journey");
      return;
    }

    driver.refresh();
    const position = { y: window.scrollY };
    // Advance the actual scroll position while input is locked so the same
    // renderer owns the car from pull-away through the first user scroll.
    const pullAway = gsap.to(position, {
      y: driver.start + departureRun.current * pullAwayProgress,
      duration: .76,
      ease: "power2.inOut",
      onUpdate: () => {
        window.scrollTo({ top: position.y, behavior: "instant" });
        ScrollTrigger.update();
      },
      onComplete: () => setPhase("journey"),
    });

    const motion = window.matchMedia(motionQuery);
    const finishWithoutMotion = (event: MediaQueryListEvent) => {
      if (event.matches) return;
      pullAway.kill();
      window.scrollTo({ top: 0, behavior: "instant" });
      setPhase("journey");
    };
    motion.addEventListener("change", finishWithoutMotion);

    return () => {
      motion.removeEventListener("change", finishWithoutMotion);
      pullAway.kill();
    };
  }, [phase, setPhase]);
}
