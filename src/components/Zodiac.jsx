// The drawings: the home page orb, the North Indian kundli and the Western wheel.
const norm = (x) => ((x % 360) + 360) % 360;

const TEXT = "︎"; // asks for a plain symbol, not a colour emoji
export const SIGN_GLYPHS = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"].map((g) => g + TEXT);
export const BODY_GLYPHS = Object.fromEntries(Object.entries({ sun: "☉", moon: "☽", mercury: "☿", venus: "♀", mars: "♂", jupiter: "♃", saturn: "♄", uranus: "♅", neptune: "♆", pluto: "♇", rahu: "☊", ketu: "☋" }).map(([k, g]) => [k, g + TEXT]));

const at = (cx, cy, deg, r) => [cx + r * Math.cos((deg * Math.PI) / 180), cy - r * Math.sin((deg * Math.PI) / 180)];

export function ChartOrb({ className }) {
  const bodies = [["☉", 72], ["☽", 16], ["♂", -38], ["♃", -106], ["♄", -161], ["♀", 138]];
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="orb">
          <stop offset="0%" stopColor="hsl(258 62% 62%)" stopOpacity="0.3" />
          <stop offset="65%" stopColor="hsl(258 62% 45%)" stopOpacity="0.08" />
          <stop offset="100%" stopColor="hsl(246 44% 5%)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" r="196" fill="url(#orb)" />
      <g fill="none" stroke="hsl(42 68% 64% / 0.32)">
        <circle cx="200" cy="200" r="168" /><circle cx="200" cy="200" r="130" />
        <circle cx="200" cy="200" r="66" stroke="hsl(258 62% 71% / 0.35)" />
      </g>
      {SIGN_GLYPHS.map((glyph, i) => {
        const [x1, y1] = at(200, 200, i * 30, 130);
        const [x2, y2] = at(200, 200, i * 30, 168);
        const [gx, gy] = at(200, 200, i * 30 + 15, 149);
        return (
          <g key={glyph}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="hsl(42 68% 64% / 0.28)" />
            <text x={gx} y={gy} textAnchor="middle" dominantBaseline="central" fontSize="19" className="font-symbol" fill="hsl(42 68% 72% / 0.9)">{glyph}</text>
          </g>
        );
      })}
      {bodies.map(([glyph, deg]) => {
        const [x, y] = at(200, 200, deg, 98);
        return (
          <g key={glyph}>
            <circle cx={x} cy={y} r="16" fill="hsl(258 62% 71% / 0.12)" stroke="hsl(258 62% 71% / 0.4)" />
            <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize="18" className="font-symbol" fill="hsl(42 78% 82%)">{glyph + TEXT}</text>
          </g>
        );
      })}
      <path d="M200 168l7.5 24.5L232 200l-24.5 7.5L200 232l-7.5-24.5L168 200l24.500-7.500z" fill="hsl(42 72% 70%)" />
    </svg>
  );
}

// North Indian chart: where each house keeps its planets, and where its sign number sits.
const HOUSES = [
  [200, 92, 200, 176], [100, 36, 100, 82], [36, 100, 82, 100], [92, 200, 176, 200], [36, 300, 82, 300], [100, 364, 100, 318],
  [200, 308, 200, 224], [300, 364, 300, 318], [364, 300, 318, 300], [308, 200, 224, 200], [364, 100, 318, 100], [300, 36, 300, 82],
];
const NARROW = new Set([2, 4, 8, 10]); // the side triangles, which are tall and thin

/** items: [{ house: 1-12, text, retro }]. firstSign: 0-11, the sign in the first house. */
export function Kundli({ items, firstSign, label }) {
  return (
    <svg viewBox="-3 -3 406 406" role="img" aria-label={label} className="mx-auto block w-full max-w-[26rem]">
      <g fill="none" stroke="hsl(42 60% 60% / 0.6)" strokeWidth="1.5" strokeLinejoin="round">
        <rect x="0" y="0" width="400" height="400" rx="3" fill="hsl(246 40% 7% / 0.7)" />
        <path d="M0 0L400 400M400 0L0 400M200 0L400 200L200 400L0 200Z" />
      </g>
      {HOUSES.map(([x, y, nx, ny], i) => {
        const here = items.filter((item) => item.house === i + 1);
        const perRow = NARROW.has(i) ? 1 : [0, 3, 6, 9].includes(i) && here.length === 4 ? 2 : 3;
        const size = here.length > 5 ? 15 : here.length > 3 && NARROW.has(i) ? 17 : 19;
        const rows = [];
        for (let k = 0; k < here.length; k += perRow) rows.push(here.slice(k, k + perRow));
        const step = size + (NARROW.has(i) ? 3 : 4);
        return (
          <g key={i}>
            <text x={nx} y={ny} textAnchor="middle" dominantBaseline="central" fontSize="13" fill="hsl(244 16% 68%)">{((firstSign + i) % 12) + 1}</text>
            {rows.map((row, r) => (
              <text key={r} x={x} y={y + (r - (rows.length - 1) / 2) * step} textAnchor="middle" dominantBaseline="central" fontSize={size} fontWeight="500" fill="hsl(42 50% 92%)">
                {row.map((item, k) => (
                  <tspan key={item.text} dx={k ? 7 : 0} fill={item.accent ? "hsl(42 78% 70%)" : undefined}>
                    {item.text}{item.retro && <tspan fontSize={size * 0.6} dy={-size * 0.3} fill="hsl(258 70% 80%)">R</tspan>}{item.retro && <tspan fontSize={size} dy={size * 0.3}>{"​"}</tspan>}
                  </tspan>
                ))}
              </text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

/** Nudges glyphs apart so that planets close together stay readable. */
function spread(bodies, minGap = 11) {
  const list = bodies.map((b) => ({ ...b, show: b.lon })).sort((a, b) => a.lon - b.lon);
  for (let pass = 0; pass < 60; pass++) {
    let moved = false;
    for (let i = 0; i < list.length; i++) {
      const a = list[i];
      const b = list[(i + 1) % list.length];
      const gap = norm(b.show - a.show);
      if (a !== b && gap < minGap) {
        a.show = norm(a.show - (minGap - gap) / 2);
        b.show = norm(b.show + (minGap - gap) / 2);
        moved = true;
      }
    }
    if (!moved) break;
  }
  return list;
}

const LINE = { trine: "hsl(190 60% 62% / 0.65)", sextile: "hsl(190 60% 62% / 0.45)", square: "hsl(350 75% 70% / 0.6)", opposition: "hsl(350 75% 70% / 0.6)" };

export function Wheel({ bodies, asc, mc, aspects, label }) {
  const base = asc ?? 0;
  const turn = (lon) => 180 + (lon - base); // ascendant on the left, signs running anticlockwise
  const lonOf = Object.fromEntries(bodies.map((b) => [b.id, b.lon]));
  return (
    <svg viewBox="-12 -12 424 424" role="img" aria-label={label} className="mx-auto block w-full max-w-[28rem]">
      <g fill="none" stroke="hsl(42 60% 60% / 0.5)">
        <circle cx="200" cy="200" r="184" fill="hsl(246 40% 7% / 0.7)" /><circle cx="200" cy="200" r="148" /><circle cx="200" cy="200" r="92" stroke="hsl(258 62% 71% / 0.35)" />
      </g>
      {SIGN_GLYPHS.map((glyph, i) => {
        const [x1, y1] = at(200, 200, turn(i * 30), 92);
        const [x2, y2] = at(200, 200, turn(i * 30), 184);
        const [gx, gy] = at(200, 200, turn(i * 30 + 15), 166);
        return (
          <g key={glyph}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="hsl(42 60% 60% / 0.22)" />
            <text x={gx} y={gy} textAnchor="middle" dominantBaseline="central" fontSize="19" className="font-symbol" fill="hsl(42 68% 70%)">{glyph}</text>
          </g>
        );
      })}
      {aspects.filter((a) => LINE[a.type]).map((a) => {
        const [x1, y1] = at(200, 200, turn(lonOf[a.a]), 92);
        const [x2, y2] = at(200, 200, turn(lonOf[a.b]), 92);
        return <line key={a.a + a.b} x1={x1} y1={y1} x2={x2} y2={y2} stroke={LINE[a.type]} strokeWidth="1" />;
      })}
      {[["AC", asc], ["MC", mc]].filter(([, lon]) => lon !== null).map(([name, lon]) => {
        const [x1, y1] = at(200, 200, turn(lon), 92);
        const [x2, y2] = at(200, 200, turn(lon), 184);
        const [ex, ey] = at(200, 200, turn(lon), 191);
        const [tx, ty] = at(200, 200, turn(lon), 200);
        return (
          <g key={name}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="hsl(42 78% 70% / 0.45)" strokeDasharray="2 4" />
            <line x1={x2} y1={y2} x2={ex} y2={ey} stroke="hsl(42 78% 70%)" strokeWidth="2.5" />
            <text x={tx} y={ty} textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="600" fill="hsl(42 78% 74%)" stroke="hsl(246 44% 5%)" strokeWidth="3" paintOrder="stroke">{name}</text>
          </g>
        );
      })}
      {spread(bodies).map((b) => {
        const [tx, ty] = at(200, 200, turn(b.lon), 148);
        const [ux, uy] = at(200, 200, turn(b.lon), 142);
        const [gx, gy] = at(200, 200, turn(b.show), 122);
        return (
          <g key={b.id}>
            <line x1={tx} y1={ty} x2={ux} y2={uy} stroke="hsl(42 50% 88%)" strokeWidth="1.3" />
            <text x={gx} y={gy} textAnchor="middle" dominantBaseline="central" fontSize="20" className="font-symbol" fill="hsl(42 50% 92%)">{BODY_GLYPHS[b.id]}</text>
            {b.retro && <text x={gx + 11} y={gy + 8} fontSize="8" fill="hsl(258 70% 80%)">R</text>}
          </g>
        );
      })}
    </svg>
  );
}
