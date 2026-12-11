import { climbEnd, climbStart, roadContour, roadEnd } from "./terrain";

export function Road() {
  return (
    <>
      <defs>
        <pattern id="road-detail" width="192" height="49" patternUnits="userSpaceOnUse">
          <path d="M5 28q16-.5 39-.4m33 .4 39-.4m33 .4 38-.5" fill="none" stroke="#d6c693" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M27 9l9-.2m-24 33 9-.5m37-22 12-.5m47-9 14-.4m24 33h10m-74-5h8m75-21h8" fill="none" stroke="#b6b7a3" strokeWidth=".7" strokeLinecap="round" opacity=".38" />
        </pattern>
        <pattern id="verge-detail" width="250" height="25" patternUnits="userSpaceOnUse">
          <path d="M28 19q-1-6-4-7m5 7 1-5m51 3 2-4m61 6q1-7 5-9m-6 9-4-4m84 3 2-4m7 5 1-6" stroke="#788868" strokeWidth="1.15" fill="none" strokeLinecap="round" />
          <path d="M54 15h4m41 6 9-.5m75-7 9-.5m4 9h5" stroke="#f0ddac" strokeWidth="1.05" strokeLinecap="round" />
        </pattern>
      </defs>
      <g data-road>
        <path d={`${roadContour(280)}V350H-20Z`} fill="#a9ae89" />
        <path d={`${roadContour(281)}V329H-20Z`} fill="#555e55" />
        <path d={`${roadContour(329)}V350H-20Z`} fill="#a9ae89" />
        <rect x="-20" y="281" width={climbStart + 20} height="48" fill="url(#road-detail)" />
        <rect x={climbEnd} y="281" width={roadEnd - climbEnd} height="48" fill="url(#road-detail)" />
        <path d={roadContour(322, true)} fill="none" stroke="#d6c693" strokeWidth="2.2" strokeDasharray="39 33" strokeLinecap="round" />
        <rect x="-20" y="333" width={roadEnd + 20} height="17" fill="url(#verge-detail)" />
        <path d={`${roadContour(281)}${roadContour(328)}`} fill="none" stroke="#3f493f" strokeWidth="1.5" />
        <path d={`${roadContour(285)}${roadContour(324)}`} fill="none" stroke="#c9c3a3" strokeWidth=".85" opacity=".78" />
        <path d={roadContour(333)} fill="none" stroke="#c6c19a" strokeWidth="1" />
      </g>
    </>
  );
}
