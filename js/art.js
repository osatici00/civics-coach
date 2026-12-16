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
  return `<svg viewBox="0 0 320 205" role="img" aria-label="The Constitution is the highest law, above federal and state laws">
    <rect x="70" y="18" width="180" height="48" rx="10" fill="#F5C518" stroke="${INK}" stroke-width="3"/>
    <text x="160" y="40" text-anchor="middle" font-size="16" font-weight="800" fill="${INK}">THE CONSTITUTION</text>
    <text x="160" y="58" text-anchor="middle" font-size="12.5" font-weight="700" fill="${INK}">the highest law</text>
    <rect x="50" y="76" width="220" height="44" rx="10" fill="#2F6FE0" stroke="${INK}" stroke-width="3"/>
    <text x="160" y="104" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">federal laws</text>
    <rect x="30" y="130" width="260" height="44" rx="10" fill="#1E9E5A" stroke="${INK}" stroke-width="3"/>
    <text x="160" y="158" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">state and local laws</text>
    <text x="160" y="196" text-anchor="middle" font-size="12.5" font-weight="700" fill="${INK}">every law must follow the one above it</text>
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

// ---- small drawing helpers for the scenes below
const T = (x, y, t, size = 14, w = 800, fill = INK, anchor = "middle") =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${w}" fill="${fill}">${t}</text>`;
const person = (x, y, c = "#2F6FE0", hat = "") =>
  `<g><circle cx="${x}" cy="${y}" r="7" fill="#F2C9A0" stroke="${INK}" stroke-width="2"/><path d="M${x - 9} ${y + 28} Q${x} ${y + 6} ${x + 9} ${y + 28} Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>${hat}</g>`;
const box = (x, y, w, h, c, r = 10) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${INK}" stroke-width="3"/>`;
const svg = (label, inner) => `<svg viewBox="0 0 320 205" role="img" aria-label="${label}">${inner}</svg>`;
const arrow = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><path d="M${x2} ${y2} l-9 -3 M${x2} ${y2} l-3 9" stroke="${INK}" stroke-width="3.5" stroke-linecap="round" fill="none"/>`;

const SCENES = {
  republic: () => svg("The public picks representatives", `
    ${T(160, 24, "RE-PUBLIC", 22)}${T(160, 44, "the PUBLIC picks REpresentatives", 13, 700)}
    ${person(40, 80)}${person(72, 92, "#E0572F")}${person(104, 80, "#1E9E5A")}${person(56, 120, "#8A5AD0")}${person(90, 124, "#D9A25F")}
    ${T(72, 176, "THE PUBLIC", 14)}
    ${arrow(120, 108, 190, 108)}${T(155, 98, "votes", 12, 700)}
    ${box(200, 78, 100, 68, "#EEE7D6")}${T(250, 70, "REPRESENTATIVES", 12)}${person(228, 90, "#2F6FE0")}${person(272, 90, "#2F6FE0")}
    ${T(250, 176, "speak for you", 14)}`),
  capitalism: () => svg("A business stand run with your own money", `
    ${T(160, 22, "CAPITAL-ism", 22)}
    <path d="M60 60 H260 L275 92 H45 Z" fill="#E0572F" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M85 60 L78 92 M120 60 L118 92 M160 60 V92 M200 60 L202 92 M235 60 L242 92" stroke="#fff" stroke-width="7" opacity=".85"/>
    ${box(60, 92, 200, 62, "#EEE7D6", 4)}${T(160, 120, "MY BUSINESS", 17)}${T(160, 140, "price: you and buyers decide", 12, 700)}
    <circle cx="40" cy="170" r="14" fill="#F5C518" stroke="${INK}" stroke-width="3"/>${T(40, 176, "$", 17)}
    ${arrow(58, 168, 100, 160)}${T(190, 178, "your own money (capital)", 13, 700)}
    ${T(190, 196, "starts your own business", 13, 700)}`),
  ruleoflaw: () => svg("Everyone is under the same law", `
    ${box(40, 18, 240, 40, "#F6E7BE", 8)}${T(160, 44, "THE LAW", 24)}
    <line x1="40" y1="78" x2="280" y2="78" stroke="${INK}" stroke-width="3" stroke-dasharray="6 6"/>
    ${person(80, 100, "#2F6FE0", `<rect x="72" y="86" width="16" height="6" fill="${INK}"/><rect x="76" y="76" width="8" height="12" fill="${INK}"/>`)}
    ${person(160, 100, "#1B1B2F", `<path d="M150 96 Q160 82 170 96 Z" fill="#1B1B2F"/>`)}
    ${person(240, 100, "#1E9E5A")}
    ${T(80, 150, "President", 13, 700)}${T(160, 150, "Police", 13, 700)}${T(240, 150, "You", 13, 700)}
    ${T(160, 184, "NO ONE is above the law", 16, 800, "#B3261E")}`),
  doesthree: () => svg("The Constitution builds, divides and protects", `
    ${T(160, 22, "THE CONSTITUTION", 17)}
    ${box(14, 36, 92, 130, "#E3EEFF")}${box(114, 36, 92, 130, "#FFE9E0")}${box(214, 36, 92, 130, "#E3F6EA")}
    <g stroke="${INK}" stroke-width="3" fill="#2F6FE0"><rect x="34" y="96" width="14" height="22"/><rect x="52" y="82" width="14" height="36"/><rect x="70" y="96" width="14" height="22"/></g>${T(60, 76, "BUILDS", 14)}${T(60, 140, "the", 12, 700)}${T(60, 154, "government", 12, 700)}
    <g stroke="${INK}" stroke-width="3" fill="#fff"><rect x="136" y="72" width="48" height="16" rx="3"/><rect x="124" y="108" width="26" height="14" rx="3"/><rect x="170" y="108" width="26" height="14" rx="3"/></g><path d="M160 88 V100 M137 100 H183 M137 100 V108 M183 100 V108" stroke="${INK}" stroke-width="3" fill="none"/>${T(160, 64, "WHO DOES", 13)}${T(160, 140, "WHAT", 13)}${T(160, 154, "(the powers)", 12, 700)}
    <path d="M260 62 L290 72 V108 Q290 132 260 144 Q230 132 230 108 V72 Z" fill="#1E9E5A" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>${T(260, 112, "YOU", 14, 800, "#fff")}${T(260, 160, "PROTECTS rights", 11, 700)}`),
  wethepeople: () => svg("The people are the boss of the government", `
    ${T(160, 24, "WE THE PEOPLE", 21)}
    ${person(60, 56)}${person(100, 50, "#E0572F")}${person(140, 56, "#1E9E5A")}${person(180, 50, "#8A5AD0")}${person(220, 56, "#D9A25F")}${person(260, 50, "#2F6FE0")}
    ${box(100, 4, 120, 0.1, "none")}
    <path d="M130 14 l10 -10 l10 10 l10 -10 l10 10 l10 -10 l10 10 z" fill="#F5C518" stroke="${INK}" stroke-width="2" transform="translate(-8,52)"/>
    ${T(160, 116, "▼ the BOSS ▼", 15, 800, "#B3261E")}
    ${box(90, 128, 140, 54, "#EEE7D6")}<path d="M80 128 L160 100 L240 128 Z" fill="#D9A25F" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>${T(160, 160, "THE GOVERNMENT", 14)}${T(160, 176, "works for us", 12, 700)}`),
  amend: () => svg("An amendment is an update to the Constitution", `
    ${box(70, 20, 130, 150, "#F6E7BE")}${T(135, 56, "THE", 14)}${T(135, 76, "CONSTITUTION", 12)}
    <line x1="90" y1="96" x2="180" y2="96" stroke="${INK}" stroke-width="3" opacity=".4"/><line x1="90" y1="112" x2="180" y2="112" stroke="${INK}" stroke-width="3" opacity=".4"/><line x1="90" y1="128" x2="150" y2="128" stroke="${INK}" stroke-width="3" opacity=".4"/>
    <g transform="rotate(8 245 90)">${box(205, 56, 80, 70, "#F5C518")}${T(245, 84, "NEW", 15)}${T(245, 104, "AMENDMENT", 11.5)}${T(245, 120, "added!", 12, 700)}</g>
    ${arrow(205, 120, 188, 128)}
    ${T(160, 192, "AMEND = UPDATE the rulebook", 16, 800, "#B3261E")}`),
  billofrights: () => svg("The Bill of Rights is a shield", `
    <path d="M160 14 L238 36 V98 Q238 150 160 186 Q82 150 82 98 V36 Z" fill="#2F6FE0" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    ${T(160, 62, "BILL OF", 17, 800, "#fff")}${T(160, 82, "RIGHTS", 20, 800, "#fff")}${T(160, 112, "first 10", 15, 700, "#F5C518")}${T(160, 130, "amendments", 15, 700, "#F5C518")}
    ${T(50, 64, "speech", 13, 700)}${T(40, 92, "religion", 13, 700)}${T(46, 120, "press", 13, 700)}${T(278, 70, "fair trial", 13, 700)}${T(280, 98, "assembly", 13, 700)}
    ${T(160, 200, "a SHIELD for the people's rights", 12.5, 700)}`),
  twentyseven: () => {
    const sq = (i, c) => `<rect x="${14 + (i % 9) * 33}" y="${40 + Math.floor(i / 9) * 33}" width="28" height="28" rx="6" fill="${c}" stroke="${INK}" stroke-width="2.5"/>`;
    return svg("Ten plus seventeen makes twenty-seven amendments", `${T(160, 24, "10 + 17 = 27 amendments", 18)}
      ${Array.from({ length: 27 }, (_, i) => sq(i, i < 10 ? "#2F6FE0" : "#C9C9D6")).join("")}
      ${T(100, 160, "10 = Bill of Rights", 14, 800, "#2F6FE0")}${T(240, 160, "17 added later", 14, 800, "#6B6B80")}${T(160, 190, "27 in all", 18, 800, "#B3261E")}`);
  },
  influenced: () => svg("Four older documents fed into the Constitution", `
    ${T(160, 18, "NAME ONE of these:", 15, 800, "#B3261E")}
    ${box(10, 30, 70, 56, "#FFE9E0", 8)}${T(45, 54, "Declaration", 10.5)}${T(45, 68, "of Independence", 8.5, 700)}
    ${box(88, 30, 70, 56, "#E3EEFF", 8)}${T(123, 54, "Articles of", 10.5)}${T(123, 68, "Confederation", 9, 700)}
    ${box(166, 30, 70, 56, "#E3F6EA", 8)}${T(201, 54, "Federalist", 10.5)}${T(201, 68, "Papers", 10.5)}
    ${box(244, 30, 66, 56, "#FFF3C4", 8)}${T(277, 54, "Mayflower", 10.5)}${T(277, 68, "Compact", 10.5)}
    ${arrow(45, 92, 130, 128)}${arrow(123, 92, 150, 126)}${arrow(201, 92, 172, 126)}${arrow(277, 92, 192, 128)}
    ${box(100, 132, 120, 60, "#F6E7BE")}${T(160, 160, "THE", 13)}${T(160, 178, "CONSTITUTION", 15)}`),
  breakup: () => svg("The Declaration is a breakup letter to King George", `
    <rect x="30" y="14" width="260" height="178" rx="10" fill="#F6E7BE" stroke="${INK}" stroke-width="3" transform="rotate(-2 160 100)"/>
    <g transform="rotate(-2 160 100)">${T(60, 46, "Dear King George,", 15, 800, INK, "start")}
    ${T(60, 76, "We are FREE from you.", 15, 700, INK, "start")}${T(60, 100, "Also: ALL people are", 15, 700, INK, "start")}${T(60, 120, "created EQUAL.", 15, 700, INK, "start")}
    ${T(250, 160, "— America, 1776", 13, 800, "#B3261E", "end")}</g>
    <circle cx="258" cy="48" r="16" fill="#D63B2F" stroke="${INK}" stroke-width="3"/><path d="M250 48 l5 6 l10 -12" stroke="#fff" stroke-width="3" fill="none"/>`),
  declare: () => svg("To declare is to announce", `
    <path d="M70 90 L190 44 V146 L70 110 Z" fill="#F5C518" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><rect x="40" y="86" width="40" height="28" rx="6" fill="#E0572F" stroke="${INK}" stroke-width="3"/>
    <path d="M205 66 Q225 96 205 126 M222 54 Q252 96 222 138" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${T(160, 22, "DECLARE = ANNOUNCE", 18)}${T(150, 172, "“We are INDEPENDENT!”", 17, 800, "#B3261E")}${T(160, 194, "Declaration of Independence · 1776", 12.5, 700)}`),
  el: () => svg("Equality and Liberty", `
    ${box(14, 14, 142, 176, "#E3EEFF")}${T(85, 62, "E", 44, 800, "#2F6FE0")}${T(85, 92, "EQUALITY", 15)}
    <g fill="${INK}"><rect x="55" y="108" width="60" height="9" rx="3"/><rect x="55" y="126" width="60" height="9" rx="3"/></g>${T(85, 164, "everyone is equal", 12, 700)}
    ${box(164, 14, 142, 176, "#E3F6EA")}${T(235, 62, "L", 44, 800, "#1E9E5A")}${T(235, 92, "LIBERTY", 15)}
    <path d="M205 134 Q235 104 265 128 Q240 126 235 148 Q225 128 205 134 Z" fill="#F5C518" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>${T(235, 164, "everyone is free", 12, 700)}`),
  lifelib: () => svg("Life, Liberty and the pursuit of Happiness", `
    ${box(10, 30, 96, 150, "#FFE9E0")}<path d="M58 96 C20 66 40 46 58 66 C76 46 96 66 58 96 Z" fill="#D63B2F" stroke="${INK}" stroke-width="3" stroke-linejoin="round" transform="translate(0,6)"/>${T(58, 138, "LIFE", 17)}
    ${box(112, 30, 96, 150, "#E3F6EA")}<path d="M138 100 Q160 64 188 92 Q164 90 160 114 Q152 94 138 100 Z" fill="#F5C518" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>${T(160, 138, "LIBERTY", 17)}
    ${box(214, 30, 96, 150, "#FFF6D1")}<circle cx="270" cy="82" r="22" fill="#F5C518" stroke="${INK}" stroke-width="3"/><circle cx="262" cy="76" r="2.5" fill="${INK}"/><circle cx="278" cy="76" r="2.5" fill="${INK}"/><path d="M259 88 Q270 100 281 88" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>${arrow(232, 120, 252, 104)}${person(228, 112, "#2F6FE0")}
    ${T(262, 150, "PURSUIT of", 13)}${T(262, 166, "HAPPINESS", 13)}
    ${T(160, 18, "all three: Declaration of Independence", 12.5, 800, "#B3261E")}`),
};

Object.assign(SCENES, {
  senate: () => {
    const tiles = Array.from({ length: 50 }, (_, i) => { const x = 10 + (i % 10) * 21, y = 34 + Math.floor(i / 10) * 21;
      return `<rect x="${x}" y="${y}" width="17" height="17" rx="3" fill="#E3EEFF" stroke="${INK}" stroke-width="1.8"/><circle cx="${x + 5.5}" cy="${y + 8.5}" r="2.6" fill="#2F6FE0"/><circle cx="${x + 11.5}" cy="${y + 8.5}" r="2.6" fill="#2F6FE0"/>`; }).join("");
    return svg("Fifty states with two senators each makes one hundred", `
      ${T(110, 22, "50 STATES  x  2 senators", 15)}${tiles}
      ${T(268, 58, "= 100", 30, 800, "#B3261E")}${T(268, 80, "SENATORS", 15)}
      ${box(228, 96, 84, 34, "#FFF3C4", 8)}${T(270, 111, "6-YEAR", 14)}${T(270, 125, "term", 11.5, 700)}
      ${T(160, 156, "Each speaks for their whole STATE", 14, 800)}${T(160, 178, "2 per state = small states count", 13, 700)}${T(160, 194, "as much as big states", 13, 700)}`);
  },
  house: () => svg("The House has 435 members, more for bigger states", `
    ${box(10, 14, 120, 70, "#2F6FE0")}${T(70, 52, "435", 36, 800, "#fff")}${T(70, 72, "voting members", 12.5, 700, "#fff")}
    ${box(148, 14, 78, 70, "#EEE7D6")}${T(187, 30, "small state", 11, 700)}${person(187, 36, "#E0572F")}${T(187, 78, "few", 12, 800)}
    ${box(234, 14, 78, 70, "#EEE7D6")}${T(273, 30, "big state", 11, 700)}${person(246, 40, "#1E9E5A")}${person(273, 40, "#1E9E5A")}${person(300, 40, "#1E9E5A")}${T(273, 78, "MANY", 12, 800)}
    ${T(160, 106, "more people = more representatives", 14, 800)}
    <circle cx="60" cy="152" r="28" fill="#fff" stroke="${INK}" stroke-width="3.5"/><path d="M60 152 V132 M60 152 L74 160" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
    ${T(160, 146, "2-YEAR term", 20, 800, "#B3261E")}${T(190, 168, "short, so they stay close to voters", 12.5, 700)}${T(190, 186, "and face election again soon", 12.5, 700)}`),
  congress: () => svg("Congress: Senate and House, with pen, drum and wallet", `
    ${box(95, 8, 130, 32, "#F5C518")}${T(160, 30, "CONGRESS", 17)}
    <path d="M140 40 L95 62 M180 40 L225 62" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    ${box(20, 62, 120, 40, "#2F6FE0")}${T(80, 88, "SENATE", 17, 800, "#fff")}${box(180, 62, 120, 40, "#1E9E5A")}${T(240, 88, "HOUSE", 17, 800, "#fff")}
    ${T(160, 126, "its POWERS:", 13, 800, "#B3261E")}
    <g stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M40 140 L74 166" fill="none"/><path d="M74 166 L80 176 L68 172 Z" fill="#F5C518"/><rect x="130" y="142" width="40" height="26" rx="6" fill="#E0572F"/><path d="M130 150 H170 M130 160 H170" fill="none"/><rect x="236" y="144" width="50" height="30" rx="7" fill="#8A5A2B"/><circle cx="276" cy="159" r="5" fill="#F5C518"/></g>
    ${T(57, 192, "writes laws", 12.5, 800)}${T(150, 192, "declares war", 12.5, 800)}${T(261, 192, "the budget", 12.5, 800)}`),
  president: () => {
    const tag = (x, y, a, b) => `${box(x, y, 124, 40, "#fff", 9)}${T(x + 62, y + 17, a, 12.5, 800)}${T(x + 62, y + 32, b, 11, 700)}`;
    return svg("The President's term, powers and successor", `
      ${tag(4, 8, "4-YEAR term", "max 2 terms")}${tag(192, 8, "COMMANDER", "in Chief (military)")}
      ${tag(4, 58, "SIGNS bills", "or VETOES them")}${tag(192, 58, "APPOINTS", "federal judges")}
      ${tag(4, 108, "can't serve?", "VICE PRESIDENT steps in")}
      ${person(160, 70, "#1B1B2F", `<path d="M150 66 Q160 52 170 66 Z" fill="#1B1B2F"/>`)}
      <path d="M132 100 H188" stroke="${INK}" stroke-width="3"/>
      ${box(192, 108, 124, 40, "#FFF3C4", 9)}${T(254, 125, "runs the", 12.5, 800)}${T(254, 140, "EXECUTIVE branch", 11, 700)}
      ${T(160, 180, "PRESIDENT = the boss", 17, 800, "#B3261E")}${T(160, 198, "who carries out the laws", 12, 700)}`);
  },
  court: () => {
    const j = (i) => `${person(26 + i * 33.5, 70, i < 5 ? "#1E9E5A" : "#6B6B80")}`;
    return svg("Nine justices, five decide, life terms", `
      ${T(160, 22, "SUPREME COURT = the highest court", 15)}
      ${Array.from({ length: 9 }, (_, i) => j(i)).join("")}
      <path d="M12 118 H178" stroke="#1E9E5A" stroke-width="5" stroke-linecap="round"/>${T(95, 138, "5 = MAJORITY decides", 13, 800, "#1E9E5A")}
      ${T(160, 60, "9 seats", 13, 800, "#B3261E")}
      ${box(20, 152, 130, 40, "#FFF3C4", 9)}${T(85, 169, "LIFETIME term", 13, 800)}${T(85, 184, "so no one can pressure them", 9.5, 700)}
      ${box(170, 152, 130, 40, "#E3EEFF", 9)}${T(235, 169, "reviews laws", 13, 800)}${T(235, 184, "(explains what they mean)", 9.5, 700)}`);
  },
  amendments: () => {
    const sq = (i) => `<rect x="${14 + (i % 9) * 33}" y="${34 + Math.floor(i / 9) * 33}" width="28" height="28" rx="6" fill="${i < 10 ? "#2F6FE0" : "#C9C9D6"}" stroke="${INK}" stroke-width="2.5"/>`;
    return svg("Twenty-seven amendments: ten are the Bill of Rights", `
      ${T(160, 20, "AMEND = UPDATE the Constitution", 15)}
      ${Array.from({ length: 27 }, (_, i) => sq(i)).join("")}
      ${T(100, 150, "first 10 = BILL OF RIGHTS", 12.5, 800, "#2F6FE0")}${T(100, 166, "a shield for people's rights", 11.5, 700)}
      ${T(240, 150, "17 added later", 12.5, 800, "#6B6B80")}
      ${T(160, 192, "10 + 17 = 27", 20, 800, "#B3261E")}`);
  },
  declaration: () => svg("The Declaration of Independence", `
    <rect x="22" y="10" width="276" height="186" rx="10" fill="#F6E7BE" stroke="${INK}" stroke-width="3"/>
    ${T(160, 32, "DECLARATION OF INDEPENDENCE", 13.5)}${T(160, 48, "1776", 12, 800, "#B3261E")}
    ${T(40, 76, "Dear King George,", 14, 800, INK, "start")}
    ${T(40, 100, "We are FREE from Britain.", 14, 700, INK, "start")}
    ${T(40, 122, "All people are created EQUAL.", 14, 700, INK, "start")}
    ${T(40, 150, "Rights: LIFE, LIBERTY and the", 13, 700, INK, "start")}${T(40, 168, "pursuit of HAPPINESS", 13, 700, INK, "start")}
    ${T(276, 188, "E + L", 13, 800, "#B3261E", "end")}
    <circle cx="268" cy="68" r="15" fill="#D63B2F" stroke="${INK}" stroke-width="3"/>`),
});
export function artHtml(art) {
  if (art.type === "stool") return stool(art);
  if (art.type === "crown") return crown();
  if (art.type === "pair") return pair(art);
  if (SCENES[art.type]) return SCENES[art.type]();
  return "";
}
