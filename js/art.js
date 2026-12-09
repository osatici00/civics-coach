// Memory pictures drawn as SVG. A question with `art: {...}` shows one of these instead of a photo.
// Types: "stool" (the three-legged government stool, with an optional lit-up leg and an optional flip),
//        "crown" (the Constitution wearing a crown), "pair" (two boxes, for Congress's two parts).
const INK = "#1B1B2F";
const LEGS = [
  { id: "leg", name: "LEGISLATIVE", sub: "makes laws", color: "#2F6FE0", x: 78, fx: 52 },
  { id: "exec", name: "EXECUTIVE", sub: "carries out laws", color: "#E0572F", x: 160, fx: 160 },
  { id: "jud", name: "JUDICIAL", sub: "explains laws", color: "#1E9E5A", x: 242, fx: 268 },
];
function stool({ hl, flip }) {
  const parts = LEGS.map((L) => {
    const lit = !hl || hl === L.id, op = lit ? 1 : 0.28, w = 26;
    return `<polygon opacity="${op}" fill="${L.color}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"
      points="${L.x - w / 2},64 ${L.x + w / 2},64 ${L.fx + w / 2},158 ${L.fx - w / 2},158"/>`;
  }).join("");
  const seat = `<rect x="38" y="38" width="244" height="30" rx="15" fill="#D9A25F" stroke="${INK}" stroke-width="3"/>
    <text x="160" y="59" text-anchor="middle" font-size="15" font-weight="800" fill="${INK}">U.S. GOVERNMENT</text>`;
  const labels = LEGS.map((L) => {
    const lit = !hl || hl === L.id, y = flip ? 24 : 178;
    return `<g opacity="${lit ? 1 : 0.4}"><text x="${L.fx}" y="${y}" text-anchor="middle" font-size="15" font-weight="800" fill="${INK}">${L.name}</text>
      <text x="${L.fx}" y="${y + 15}" text-anchor="middle" font-size="12.5" fill="${INK}">${L.sub}</text></g>`;
  }).join("");
  const floor = `<line x1="20" y1="160" x2="300" y2="160" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".35"/>`;
  const body = flip
    ? `<g transform="translate(0,200) scale(1,-1)">${parts}${seat.replace(/<text[^]*?<\/text>/, "")}</g>
       <text x="160" y="153" text-anchor="middle" font-size="15" font-weight="800" fill="${INK}" transform="rotate(180 160 150)">U.S. GOVERNMENT</text>`
    : `${floor}${parts}${seat}`;
  return `<svg viewBox="0 0 320 205" role="img" aria-label="A three-legged stool: legislative, executive and judicial branches">${body}${labels}</svg>`;
}
function crown() {
  return `<svg viewBox="0 0 320 205" role="img" aria-label="The Constitution wearing a crown">
    <polygon fill="#F5C518" stroke="${INK}" stroke-width="3" stroke-linejoin="round" points="105,62 118,22 140,48 160,14 180,48 202,22 215,62"/>
    <circle cx="118" cy="20" r="6" fill="#D63B2F" stroke="${INK}" stroke-width="2"/><circle cx="160" cy="12" r="6" fill="#D63B2F" stroke="${INK}" stroke-width="2"/><circle cx="202" cy="20" r="6" fill="#D63B2F" stroke="${INK}" stroke-width="2"/>
    <rect x="88" y="62" width="144" height="124" rx="10" fill="#F6E7BE" stroke="${INK}" stroke-width="3"/>
    <line x1="106" y1="62" x2="106" y2="186" stroke="${INK}" stroke-width="2" opacity=".35"/>
    <text x="169" y="102" text-anchor="middle" font-size="15" font-weight="800" fill="${INK}">THE</text>
    <text x="169" y="124" text-anchor="middle" font-size="14" font-weight="800" fill="${INK}">CONSTITUTION</text>
    <text x="169" y="156" text-anchor="middle" font-size="13" font-weight="700" fill="#B3261E">TOP LAW = KING</text>
    <text x="40" y="120" text-anchor="middle" font-size="12.5" fill="${INK}">all other</text><text x="40" y="136" text-anchor="middle" font-size="12.5" fill="${INK}">laws bow</text>
    <text x="280" y="120" text-anchor="middle" font-size="12.5" fill="${INK}">it is the</text><text x="280" y="136" text-anchor="middle" font-size="12.5" fill="${INK}">boss</text>
  </svg>`;
}
function pair({ a, b }) {
  const box = (x, c, t) => `<rect x="${x}" y="70" width="130" height="100" rx="14" fill="${c}" stroke="${INK}" stroke-width="3"/>
    <text x="${x + 65}" y="108" text-anchor="middle" font-size="19" font-weight="800" fill="#fff">${t[0]}</text>
    <text x="${x + 65}" y="134" text-anchor="middle" font-size="14" fill="#fff">${t[1]}</text>
    <text x="${x + 65}" y="154" text-anchor="middle" font-size="14" fill="#fff">${t[2]}</text>`;
  return `<svg viewBox="0 0 320 205" role="img" aria-label="Congress has two parts">
    <rect x="95" y="12" width="130" height="34" rx="17" fill="#F5C518" stroke="${INK}" stroke-width="3"/>
    <text x="160" y="35" text-anchor="middle" font-size="17" font-weight="800" fill="${INK}">CONGRESS</text>
    <path d="M140 46 L95 70 M180 46 L225 70" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${box(20, "#2F6FE0", a)}${box(170, "#1E9E5A", b)}</svg>`;
}
export function artHtml(art) {
  if (art.type === "stool") return stool(art);
  if (art.type === "crown") return crown();
  if (art.type === "pair") return pair(art);
  return "";
}
