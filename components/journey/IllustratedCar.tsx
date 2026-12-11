export const wheelRadius = 14.5;

export function IllustratedCar({ cargo = false }: { cargo?: boolean }) {
  return (
    <g data-car>
      <g className="car-home">
        <ellipse cx="85" cy="315" rx="88" ry="4" fill="#343a36" opacity=".34" />
        <g stroke="#343a36" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 291q-1-12 7-16l22-8 17-21q6-7 16-8l37-1q10 0 16 6l21 24 17 5q11 3 14 11l2 11-8 9-152 1-10-6Z" fill="#bc6c53" />
          <path d="m42 267 15-18q4-5 12-5l33-1q9 0 14 5l17 19Z" fill="#dfebe0" />
          <path d="m48 264 12-13 23-4 8-.1-24 17Z" fill="#fbf3db" stroke="none" opacity=".7" />
          <path d="m100 244-2 22m-28-21-5 22" fill="none" strokeWidth="2.2" />
          <path d="m10 282 28-7 105-3 17 5M17 296l143-.8m-62-27-2 22" fill="none" stroke="#773f31" strokeWidth="1.15" />
          <path d="M106 278h9m-61 0h8" stroke="#f1d9a9" />
          <path d="M4 287h8v5H4zm159-8q6 2 8 7h-8q-5-2 0-7Z" fill="#eed49b" />
          <path d="M2 298h16m141-1h17" stroke="#343a36" strokeWidth="5" />
          <path d="M2 298h16m141-1h17" stroke="#eddfbc" strokeWidth="2.5" />
          <path d="M24 301a16 16 0 0 1 32 0m67 0a16 16 0 0 1 32 0" fill="#673d32" />
          <path d="m62 234 46-1m-41 0 1 4m35-4 1 4" fill="none" strokeWidth="1.4" />
          <path d="M73 232v-10q0-3 3-3h20q4 0 4 3l1 10Z" fill="#d9b971" strokeWidth="1.4" />
          <path d="M81 220v12m12-12v12m-10-13v-3h7v3" fill="none" strokeWidth="1.1" />
        </g>
        {cargo && <RoofLuggage />}
        <Wheel x={40} />
        <Wheel x={139} />
      </g>
    </g>
  );
}

function RoofLuggage() {
  return (
    <g stroke="#414438" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
      <g data-cargo="first" opacity="0">
        <path d="M101 232v-11q0-2 3-3l13 .5 3 4v9Z" fill="#a1aa90" />
        <path d="M108 219v12m6-12v12m-7-13 1-3h5l1 3" fill="none" strokeWidth=".9" />
      </g>
      <g data-cargo="second" opacity="0">
        <path d="m62 218-1-10 3-4 29-1 4 4 1 10Z" fill="#b27a61" />
        <path d="m69 205 1 12m20-12 1 11m-15-12v-3h8v2m-11 8 5-.1" fill="none" strokeWidth=".9" />
      </g>
      <g data-cargo="third" opacity="0">
        <path d="m97 216 1-10q8-7 16 0l4 10Z" fill="#a5b7bc" />
        <path d="m105 205 1 10m8-8.5 1.5 8.5" fill="none" strokeWidth=".85" />
      </g>
    </g>
  );
}

function Wheel({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 299)`}>
      <g data-wheel>
        <circle r={wheelRadius} fill="#333a36" stroke="#292e2b" strokeWidth="1.3" />
        <circle r="10.8" fill="none" stroke="#777c6c" strokeWidth=".85" />
        <circle r="7.5" fill="#e8dabc" stroke="#333a36" />
        <path d="M0-6v4m0 4v4m-6-6h4m4 0h4" stroke="#696c5c" strokeWidth="1.2" />
        <path d="M-9.5-5.8a11 11 0 0 1 4-4" stroke="#ece2cb" fill="none" strokeWidth="1.4" />
        <circle r="2" fill="#9a5844" />
      </g>
    </g>
  );
}
