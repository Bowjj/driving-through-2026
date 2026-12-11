// Distances and elevations are in the original illustration's SVG coordinates.
const grade = [
  { x: 3060, y: 0 },
  { x: 3870, y: -44 },
  { x: 4250, y: -44 },
  { x: 4870, y: 0 },
];

export const roadEnd = 7900;
export const climbStart = grade[0].x;
export const climbEnd = grade[grade.length - 1].x;

export function roadContour(y: number, climbOnly = false) {
  let path = climbOnly ? `M${climbStart} ${y}` : `M-20 ${y}H${climbStart}`;
  for (let i = 1; i < grade.length; i++) {
    const from = grade[i - 1];
    const to = grade[i];
    const third = (to.x - from.x) / 3;
    path += `C${from.x + third} ${y + from.y} ${to.x - third} ${y + to.y} ${to.x} ${y + to.y}`;
  }
  return climbOnly ? path : `${path}H${roadEnd}`;
}

export function roadGrade(x: number) {
  for (let i = 1; i < grade.length; i++) {
    const from = grade[i - 1];
    const to = grade[i];
    if (x < from.x || x > to.x) continue;

    const width = to.x - from.x;
    const t = (x - from.x) / width;
    return {
      lift: from.y + (to.y - from.y) * t * t * (3 - 2 * t),
      angle: Math.atan((to.y - from.y) * 6 * t * (1 - t) / width) * 180 / Math.PI,
    };
  }
  return { lift: 0, angle: 0 };
}
