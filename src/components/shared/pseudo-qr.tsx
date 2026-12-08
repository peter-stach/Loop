import { seededRandom } from "@/lib/mock/random";

const SIZE = 21;

function isFinder(x: number, y: number) {
  const inBox = (bx: number, by: number) => x >= bx && x < bx + 7 && y >= by && y < by + 7;
  return inBox(0, 0) || inBox(SIZE - 7, 0) || inBox(0, SIZE - 7);
}

function finderCell(x: number, y: number) {
  const lx = x % (SIZE - 7) === x ? x : x - (SIZE - 7);
  const ly = y % (SIZE - 7) === y ? y : y - (SIZE - 7);
  const ring = Math.max(Math.abs(lx - 3), Math.abs(ly - 3));
  return ring !== 2;
}

/** Decorative QR-like code for previews. Not scannable — real codes come from the backend. */
export function PseudoQr({ value, className }: { value: string; className?: string }) {
  let seed = 0;
  for (const char of value) seed = (seed * 33 + char.charCodeAt(0)) >>> 0;
  const random = seededRandom(seed);
  const cells: [number, number][] = [];
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const on = isFinder(x, y) ? finderCell(x, y) : random() > 0.52;
      if (on) cells.push([x, y]);
    }
  }
  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className={className} shapeRendering="crispEdges" role="img" aria-label="Membership code">
      {cells.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="currentColor" />
      ))}
    </svg>
  );
}
