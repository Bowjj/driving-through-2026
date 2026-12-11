import type { ReactNode } from "react";
import { IllustratedCar } from "./IllustratedCar";
import { Landscape } from "./Landscape";
import { Road } from "./Road";

export function JourneyScene({ stationWheel }: { stationWheel: ReactNode }) {
  return (
    <div className="scene">
      <svg className="world" viewBox="0 0 1440 350" preserveAspectRatio="xMidYMax slice" focusable="false">
        <g className="countryside"><Landscape stationWheel={stationWheel} /></g>
        <g aria-hidden="true" pointerEvents="none">
          <Road />
          <IllustratedCar cargo />
        </g>
      </svg>
    </div>
  );
}
