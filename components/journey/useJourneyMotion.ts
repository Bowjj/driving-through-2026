import { useLayoutEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { wheelRadius } from "./IllustratedCar";

gsap.registerPlugin(ScrollTrigger);

const routeDistance = 910; // SVG units; the car and camera share this distance.
const skySpeed = .1;
const farHillSpeed = .25;
const nearHillSpeed = .55;
const motionQuery = "(prefers-reduced-motion: no-preference) and (height > 345px)";
const pullAwayProgress = .048;

export type ExperiencePhase = "loading" | "ready" | "starting" | "journey";

export function useJourneyMotion(
  frame: RefObject<HTMLDivElement | null>,
  phase: ExperiencePhase,
  setPhase: (phase: ExperiencePhase) => void,
) {
  const scrollDriver = useRef<ScrollTrigger | null>(null);

  useLayoutEffect(() => {
    const element = frame.current;
    const route = element?.closest(".journey");
    if (!element || !route) return;

    const restoration = history.scrollRestoration;
    history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, behavior: "instant" });

    const media = gsap.matchMedia();
    media.add(motionQuery, () => {
      const select = gsap.utils.selector(element);
      const [car, sky, farHills, nearHills, roadside, road] = [
        "car", "sky", "far-hills", "near-hills", "roadside", "road",
      ].map((name) => select(`[data-${name}]`)[0]);
      const wheels = select("[data-wheel]");
      const [opening, firstMile, cue, track] = [
        "opening", "first-mile", "scroll-cue", "track-fill",
      ].map((name) => select(`[data-${name}]`)[0] as HTMLElement);
      const count = select("[data-route-count]")[0];
      const clamp = gsap.utils.clamp(0, 1);
      const ease = gsap.parseEase("sine.inOut");
      let advance = readAdvance();
      let previousPercent = -1;

      function readAdvance() {
        return Number(getComputedStyle(element!).getPropertyValue("--car-advance"));
      }

      function reveal(node: HTMLElement, opacity: number, offset = 0) {
        node.style.opacity = String(opacity);
        node.style.transform = `translateY(${offset}px)`;
        node.style.pointerEvents = opacity === 0 ? "none" : "auto";
      }

      function render(progress: number) {
        const distance = progress * routeDistance;
        const carOffset = progress * advance;
        const camera = carOffset - distance;

        car.setAttribute("transform", `translate(${carOffset} 0)`);
        sky.setAttribute("transform", `translate(${camera * skySpeed} 0)`);
        farHills.setAttribute("transform", `translate(${camera * farHillSpeed} 0)`);
        nearHills.setAttribute("transform", `translate(${camera * nearHillSpeed} 0)`);
        roadside.setAttribute("transform", `translate(${camera} 0)`);
        road.setAttribute("transform", `translate(${camera} 0)`);

        const rotation = (distance / wheelRadius) * (180 / Math.PI);
        wheels.forEach((wheel) => wheel.setAttribute("transform", `rotate(${rotation})`));

        const departure = ease(clamp((progress - .35) / .23));
        const arrival = ease(clamp((progress - .61) / .23));
        reveal(opening, 1 - departure, -16 * departure);
        reveal(firstMile, arrival, 16 * (1 - arrival));
        reveal(cue, 1 - clamp((progress - .05) / .2));

        track.style.transform = `scaleX(${progress})`;
        const percent = Math.round(progress * 100);
        if (percent !== previousPercent) {
          count.textContent = `${String(percent).padStart(2, "0")}%`;
          previousPercent = percent;
        }
      }

      const trigger = ScrollTrigger.create({
        trigger: route,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => render(self.progress),
        onRefresh: (self) => {
          advance = readAdvance();
          render(self.progress);
        },
      });

      scrollDriver.current = trigger;
      render(trigger.progress);

      return () => {
        scrollDriver.current = null;
        trigger.kill();
        [car, sky, farHills, nearHills, roadside, road, ...wheels].forEach((node) => {
          node.removeAttribute("transform");
        });
        [opening, firstMile, cue, track].forEach((node) => node.removeAttribute("style"));
        count.textContent = "00%";
      };
    });

    return () => {
      media.revert();
      history.scrollRestoration = restoration;
    };
  }, [frame]);

  useLayoutEffect(() => {
    if (phase === "journey") {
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
      y: driver.start + (driver.end - driver.start) * pullAwayProgress,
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
