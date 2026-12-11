import { useEffect, useState } from "react";
import gsap from "gsap";
import { IllustratedCar } from "./IllustratedCar";

function preparationMessage(percent: number) {
  if (percent < 30) return "Starting the engine...";
  if (percent < 75) return "Getting ready for the road...";
  if (percent < 100) return "Almost ready...";
  return "Ready to go.";
}

export function JourneyLoading({ loading, onReady }: { loading: boolean; onReady: () => void }) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (!loading) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const progress = { percent: 0 };
    let active = true;
    let assetsReady = false;
    let completion: gsap.core.Timeline | undefined;

    const updatePercent = () => setPercent(Math.floor(progress.percent));
    const preparation = gsap.to(progress, {
      paused: true,
      percent: 96,
      duration: 1.95,
      ease: "sine.out",
      onUpdate: updatePercent,
      onComplete: finishWhenReady,
    });

    function finishWhenReady() {
      if (!assetsReady) return;
      if (motion.matches) {
        onReady();
        return;
      }
      if (preparation.progress() < 1 || completion) return;

      completion = gsap.timeline();
      completion.to(progress, {
        percent: 100,
        duration: .22,
        ease: "sine.inOut",
        onUpdate: updatePercent,
      });
      completion.call(onReady, [], "+=.28");
    }

    function applyMotionPreference() {
      preparation.paused(motion.matches);
      if (motion.matches) completion?.pause();
      finishWhenReady();
    }

    motion.addEventListener("change", applyMotionPreference);
    applyMotionPreference();

    // The journey initializes in a layout effect, before this effect runs.
    // Its illustrations are inline, so only the local fonts need to settle.
    Promise.allSettled([
      document.fonts?.load('530 64px "Fraunces"'),
      document.fonts?.load('italic 460 64px "Fraunces"'),
      document.fonts?.load('680 16px "DM Sans"'),
    ]).then(() => {
      if (!active) return;
      assetsReady = true;
      finishWhenReady();
    });

    return () => {
      active = false;
      motion.removeEventListener("change", applyMotionPreference);
      preparation.kill();
      completion?.kill();
    };
  }, [loading, onReady]);

  return (
    <div className="journey-loading" aria-hidden={!loading}>
      <div className="loading-composition">
        <svg className="loading-car" viewBox="0 0 272 128" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeLinecap="round">
            <path d="M9 107q81-1 156 0t98 0m-240 14q93-1 160 0t64-.1" opacity=".48" />
            <svg x="12" y="109" width="248" height="10" overflow="hidden">
              <path className="loading-road-dashes" d="M-24 5h307" strokeDasharray="12 12" opacity=".64" />
            </svg>
          </g>
          <g transform="translate(47 -207)">
            <g className="loading-drive"><IllustratedCar /></g>
          </g>
        </svg>
        <p className="loading-message" role="status">{preparationMessage(percent)}</p>
        <div className="loading-meter" aria-hidden="true">
          <div className="loading-track">
            <span style={{ transform: `scaleX(${percent / 100})` }} />
          </div>
          <p className="loading-count eyebrow">{String(percent).padStart(2, "0")}%</p>
        </div>
      </div>
    </div>
  );
}
