import type { ReactNode } from "react";
import { Roadside } from "./Roadside";
import { roadGrade } from "./terrain";

const trees = [
  [71, 268, .72], [129, 271, 1.17], [194, 274, .58],
  [845, 255, .46], [902, 265, .69], [978, 273, .83],
  [1175, 274, 1.22], [1247, 276, .77], [1300, 277, .44],
  [1508, 273, .68], [1566, 271, 1.04], [1750, 268, .58],
  [1890, 276, .84], [1955, 269, 1.22], [2015, 275, .71],
  [2220, 273, .77], [2310, 274, 1.08],
  [2675, 278, .71], [2736, 277, .98], [2810, 279, .53],
  [3050, 278, .98], [3305, 278, .74], [3374, 279, .49],
  [3680, 278, .69], [3760, 278, .92], [4110, 277, .70], [4173, 279, .50],
  [4565, 277, .78], [4635, 279, .94], [4775, 277, .54],
  [4860, 277, .82], [5270, 276, .84], [5330, 278, .59], [5610, 275, .65],
  [5930, 278, .48], [6150, 276, .58], [7040, 279, .55], [7110, 277, .76],
];

export function Landscape({ stationWheel }: { stationWheel: ReactNode }) {
  return (
    <>
      <g data-sky aria-hidden="true">
        <g className="sun" data-daylight>
          <circle cx="1114" cy="93" r="35" fill="#e4ce94" />
          <path d="M1093 114q14-3 33-.5m-28 7 22-.5m-16 7 12-.5" fill="none" stroke="#aa8c55" strokeWidth=".75" opacity=".48" />
        </g>
        <g data-evening opacity="0">
          <circle cx="1400" cy="173" r="41" fill="#dfbd86" />
          <path d="M1374 186q22-3 50-1m-42 8q19-2 35-1m-27 7h20" fill="none" stroke="#ad8660" strokeWidth="1" opacity=".65" />
          <path d="M1290 181q20-1 35 0m139 5q28-3 49-1" fill="none" stroke="#bd9f79" strokeLinecap="round" opacity=".65" />
        </g>
        <Cloud x={210} y={112} />
        <Cloud x={500} y={156} scale={.54} />
        <Cloud x={922} y={116} scale={.57} />
        <Cloud x={1297} y={153} scale={.82} />
        <Cloud x={1563} y={103} scale={.75} />
        <path d="M298 164q5-4 10 1 5-4 10-1m19-9q3-3 7 1 3-3 7-2m706-11q4-3 8 1 4-3 8-2" fill="none" stroke="#727c6f" strokeWidth="1.05" strokeLinecap="round" />
      </g>

      <g data-far-hills aria-hidden="true">
        <path d="M-180 255Q-94 199 8 204C103 208 138 146 235 153c94 7 128 69 218 71 103 2 162-56 258-46 80 8 111 40 198 35 86-5 134-68 235-58 91 9 128 54 223 61 80 6 130-38 215-40 91-3 141 48 219 43 88-5 132-67 226-59 79 7 143 71 237 60C2410 202 2450 193 2580 208S2770 238 2900 217 3120 213 3290 224V288H-180Z" fill="#c7d0c8" />
        <path d="M-180 247c109 6 207-44 306-42 106 1 181 51 288 39 99-10 135-46 225-47 94 0 145 52 233 49 96-4 154-58 241-49 89 9 147 50 240 44 95-6 164-43 252-36 75 6 116 47 197 43 84-4 159-47 246-46 90 1 141 45 227 38C2390 229 2490 218 2620 231S2840 245 2930 235 3160 232 3290 240V287H-180Z" fill="#b4c3ad" />
        <path d="M111 194q52-32 105-31 61-2 107 36m660 3q56-36 133-34m17 1q26 3 49 12M497 235q78-31 145-28 32 0 61 9" stroke="#7e9282" strokeWidth="1" fill="none" opacity=".6" strokeLinecap="round" />
      </g>

      <g data-near-hills aria-hidden="true">
        <path d="M-180 257c101 10 193-26 285-23 90 4 140 30 226 31 123 1 148-27 251-27 85 0 150 20 226 13 98-9 154-26 235-12 88 15 128 18 205 8 75-9 169-30 262-12 98 19 140 29 215 15 93-17 154-24 224-7 81 20 149 22 230-3 78-17 121-15 188-4C2510 262 2620 222 2760 223S2910 249 3070 245 3270 223 3430 232 3590 258 3740 251 3960 227 4140 239 4350 259 4500 253 4740 242 4990 253V292H-180Z" fill="#9fae90" />
        <path d="M-180 267c94 1 155-12 229-10 128 3 201 26 301 23 119-3 153-29 275-26 111 2 164 22 272 16 115-6 148-20 249-13 87 6 151 16 264 15 115-1 156-16 258-15 111 1 184 22 291 16 101-6 167-23 238-20 76 2 169 6 252 5C2560 253 2640 251 2770 260S2910 268 3050 260 3240 255 3390 266 3650 265 3810 263 4120 262 4320 267 4680 265 4990 267V293H-180Z" fill="#b8bd98" />
        <path d="M-45 263c51-14 100-21 144-19m247 32q91-2 149-18m550-12c48 5 89 25 150 21m268-22q43 2 86 10m48 13q53 8 115-6" fill="none" stroke="#76886d" strokeWidth="1" opacity=".7" strokeLinecap="round" />
        <path d="M442 269l3-5m7 3 2-4m6 2 1-3m18-1 3-4m260 8 2-4m8 5 2-3m8 4 2-4m325-6 2-4m7 6 3-5m8 6 2-3m223 14 2-5m9 5 3-4m9 4 2-4" fill="none" stroke="#6e8266" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M2560 250q116-24 208-18m72 18q56 11 115 8m244-14q102-14 193-5m605 18q89-11 162-3m358 12q101-9 183-5" fill="none" stroke="#76886d" strokeWidth="1" opacity=".64" strokeLinecap="round" />
      </g>

      <g data-roadside>
        {trees.map(([x, y, scale], index) => (
          <Tree key={x} x={x} y={y + roadGrade(x).lift} scale={scale} pointed={index % 3 === 0} />
        ))}
        <g fill="#b7a879">
          <path d="M0 279q17-22 33-7 11-6 25 7zm220 0q22-21 37-7 12-8 25 7zm1034 0q10-16 21-9 8-15 20-7 11-3 23 16zm594 0q20-23 35-12 10-4 22 12Z" />
          <path d="M670 280q20-17 33-7 8-13 19-6 7-2 21 13zm-89-1q14-11 27 0zm860 1q23-16 37 0Z" fill="#a4ab81" />
        </g>
        <g className="departure-sign"><RoadSign x={302} number="00" /></g>
        <RoadSign x={1690} number="01" />
        <path d="M311 279q16-4 34 0m1352 1q15-6 34-1M125 276q15-4 27 1m1012-2q17-5 33 1" fill="none" stroke="#6c795f" strokeWidth="1" strokeLinecap="round" />
        <Roadside stationWheel={stationWheel} />
      </g>
    </>
  );
}

function Cloud({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M1 22q5-9 19-8 7-14 25-10 9 1 14 8 11-5 19 4 14-2 18 7-37 4-95-1Z" fill="#f9f5eb" stroke="#b2b8a8" strokeWidth="1" strokeLinejoin="round" />
      <path d="M14 27q27 2 48 1m6 0 12-1" stroke="#b2b8a8" strokeWidth=".75" strokeLinecap="round" fill="none" />
    </g>
  );
}

function Tree({ x, y, scale, pointed }: { x: number; y: number; scale: number; pointed: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d={pointed
        ? "M-26-23Q-14-39-4-73q2-6 4-1 9 28 26 50 5 7-2 8-26 6-49-2-4-2-1-5Z"
        : "M-31-37q-1-16 12-23 4-15 19-13 13-5 22 13 15 6 14 21 5 14-8 23-11 10-28 5-13 6-23-4-14-7-8-22Z"}
        fill={pointed ? "#7f927a" : "#8fa085"} stroke="#657861" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M-1 0q2-22 1-53m0 23-13-12m13 19 13-14m-13-6 7-7" fill="none" stroke="#576950" strokeWidth="1.4" strokeLinecap="round" />
      <path d="m-20-34 3-4m3-13 3-4m27 26 3-4m-8 15 3-3m-23 1-4-4" stroke="#ced2ad" strokeWidth="1.1" strokeLinecap="round" />
    </g>
  );
}

function RoadSign({ x, number }: { x: number; number: string }) {
  return (
    <g transform={`translate(${x} 278) rotate(-4)`} stroke="#645d46" strokeLinejoin="round">
      <path d="m12 0 1-46 4-.4L17 0" fill="#a38c62" strokeWidth="1.15" />
      <path d="m-3-57 33-1 10 12-10 12-34-1Z" fill="#e6ce93" strokeWidth="1.25" />
      <path d="m-.2-54 29-.7 7 8.7-7 8.7-29-.7Z" fill="none" strokeWidth=".65" />
      <text x="15" y="-42" textAnchor="middle" fill="#544a38" stroke="none" fontSize="11" fontWeight="700" letterSpacing="1.4">{number}</text>
    </g>
  );
}
