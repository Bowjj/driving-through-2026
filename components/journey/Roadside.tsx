import { roadsideMessages, wellnessStop } from "../../content/journey";
import { roadGrade } from "./terrain";

const signs = [
  { x: 2015, id: "get-over-it", tilt: -5 },
  { x: 2300, id: "handle-it", tilt: 4 },
  { x: 2560, id: "only-sadness", tilt: -4 },
] as const;

export function Roadside() {
  return (
    <>
      {signs.map(({ x, id, tilt }) => (
        <Plank key={id} x={x} tilt={tilt} text={roadsideMessages.find((sign) => sign.id === id)!.text} crossed={id === "only-sadness"} />
      ))}
      <Plank x={2860} tilt={-3} text="Listen first" kind />
      <Plank x={3660} tilt={3} text="Slow grade" kind />
      <Plank x={4420} tilt={-2} text="Rest ahead" kind />
      <Crates x={3180} />
      <Crates x={3885} />
      <ServiceStation />
      <Plank x={6965} tilt={-3} text="2026 overlook" kind />
      <g transform="translate(6540 278)">
        <Bench />
        <path d="M-90 0q2-10 7-13m-7 13-6-7m169 7q2-10 7-13m-7 13-5-8m27 8 6-12m-6 12-5-9" fill="none" stroke="#75846b" strokeLinecap="round" />
      </g>
    </>
  );
}

function Plank({ x, tilt, text, crossed, kind }: { x: number; tilt: number; text: string; crossed?: boolean; kind?: boolean }) {
  return (
    <g transform={`translate(${x} ${278 + roadGrade(x).lift}) rotate(${tilt})`} stroke="#665e4b" strokeLinejoin="round">
      <path d="m-4 0 1-69 6-1 1 70" fill="#9d8863" strokeWidth="1.15" />
      <g transform="translate(0 -11)">
        <path d={kind ? "M-56-69l100 1 13 14-14 13-99-2Z" : "m-65-69 128-1 2 27-129 1Z"} fill={kind ? "#dfcf9e" : "#d5c7a7"} strokeWidth="1.25" />
        <path d="m-57-65 18-.4m78 18 13-.3" fill="none" strokeWidth=".65" opacity=".56" strokeLinecap="round" />
        <text x={kind ? -4 : 0} y="-51" textAnchor="middle" fill="#493f32" stroke="none" fontSize="13" fontFamily="var(--serif)" fontWeight="600">{text}</text>
        {crossed && <path d="m-53-50 104-7m-99 9 93-6" fill="none" stroke="#984b37" strokeWidth="1.4" strokeLinecap="round" />}
      </g>
    </g>
  );
}

function Crates({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} ${279 + roadGrade(x).lift})`} stroke="#76644e" strokeWidth="1" strokeLinejoin="round">
      <path d="m-32-1 4-12 10-5 12 4 3 13Z" fill="#a6aa87" />
      <path d="m-5-1-1-19 27-1v20Zm28 0 1-13 21 .5 2 13Z" fill="#c2a77a" />
      <path d="m-2-18 19 15m0-15L0-3m26-9L42-2m0-10L27-2" fill="none" opacity=".78" />
    </g>
  );
}

function ServiceStation() {
  return (
    <g transform="translate(5020 279)" stroke="#535d4e" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" data-service-station>
      <path d="M-155 0q68-8 178-6 64 1 180 6" fill="#a6aa82" stroke="none" />
      <path d="m-111 0 1-82 158-2 2 84Z" fill="#e9dec1" />
      <path d="m-119-78 11-21 155-1 11 22Z" fill="#a86451" />
      <path d="M-111-84h162m-145-11-5 11m25-11-3 11m24-11-2 11m24-11v11m23-11 2 11m22-11 4 11m22-11 4 11" fill="none" stroke="#794b3f" strokeWidth="1" />
      <path d="M-103-76h144v15h-144Z" fill="#eddfb8" strokeWidth="1" />
      <text x="-31" y="-65" textAnchor="middle" stroke="none" fill="#384435" fontSize="9.5" letterSpacing="2" fontWeight="750">{wellnessStop.sign.toUpperCase()}</text>
      <path d="M-99-48h67v48h-67Z" fill="#9aa589" />
      <path d="M-95-44h59v18h-59Z" fill="#c3cfc5" />
      <path d="M-65-44v18m-30 13h59m-59 6h59" fill="none" strokeWidth="1" />
      <path d="M-19-46h28v46h-28Z" fill="#8d9b80" />
      <path d="M-15-42H5v18h-20Zm10 27h1" fill="#d6ddd1" strokeWidth="1" />
      <path d="M19-44h19v17H19Zm9 0v17m-9-8h19" fill="#b6c7bd" strokeWidth="1" />
      <path d="M-116 0h173" fill="none" strokeWidth="2" />
      <g transform="translate(111 -55)">
        <path d="M-5 54V10H5v44" fill="#9d8863" strokeWidth="1.3" />
        <WellnessWheel />
      </g>
      <path d="M86-6h50l-3 6H90Z" fill="#c2a97f" strokeWidth="1" />
      <g transform="translate(183 0)"><Bench /></g>
    </g>
  );
}

export function WellnessWheel() {
  return (
    <g stroke="#535d4e" strokeWidth="1.7" strokeLinecap="round">
      <circle r="37" fill="#4f594c" />
      <circle r="30" fill="#efdfb3" stroke="#415047" />
      <path d="M0 0v-28a28 28 0 0 1 24 14Z" fill="#a5b19a" stroke="none" />
      <path d="M0 0l24 14a28 28 0 0 1-24 14Z" fill="#c68b72" stroke="none" />
      <path d="M0 0v28a28 28 0 0 1-24-14Z" fill="#adbec3" stroke="none" />
      <path d="M0 0l-24-14a28 28 0 0 1 24-14Z" fill="#d1bd87" stroke="none" />
      <path d="M0-29v58m-25-14 50-30m-50 0 50 30" fill="none" stroke="#646e57" strokeWidth="1" />
      <circle r="8" fill="#f5eacb" strokeWidth="1.25" />
    </g>
  );
}

function Bench() {
  return (
    <g fill="#b79b73" stroke="#6b694f" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
      <path d="M-18 0v-18m36 18v-18m-38 13h42m-41-15 41-.5v6h-41Z" />
      <path d="m-23-9 47-.2v4.2h-47Z" />
    </g>
  );
}
