import { IllustratedCar } from "./IllustratedCar";
import { Landscape } from "./Landscape";
import { Road } from "./Road";

export function JourneyScene() {
  return (
    <div className="scene" aria-hidden="true">
      <svg className="world" viewBox="0 0 1440 350" preserveAspectRatio="xMidYMax slice" focusable="false">
        <g className="countryside"><Landscape /></g>
        <Road />
        <IllustratedCar cargo />
      </svg>
    </div>
  );
}
