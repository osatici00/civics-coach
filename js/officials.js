// Answers that depend on who is in office or where you live (official questions 23, 29, 30, 38, 39, 57, 61, 62).
// The data lives in data/officials.json with an "asOf" date and its sources. Your state and representative are
// saved only on this phone (localStorage); nothing is sent anywhere.

const KEY = "civics-coach:me:v1";
let DATA = null;

export async function loadOfficials() {
  const res = await fetch("data/officials.json");
  if (!res.ok) throw new Error("Could not load the officials list");
  DATA = await res.json();
  return DATA;
}
export const officialsData = () => DATA;

function loadMe() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }
let me = loadMe();
export const getMe = () => me;
export function setMe(patch) {
  me = { ...me, ...patch };
  try { localStorage.setItem(KEY, JSON.stringify(me)); } catch { /* private mode: fine */ }
}
export const myState = () => (me.state && DATA?.states[me.state]) || null;

// "Charles E. Schumer" -> ["Charles E. Schumer", "Charles Schumer", "Schumer"] (what a person might say)
export function nameVariants(full) {
  const parts = full.replace(/,/g, "").split(/\s+/).filter(Boolean);
  while (parts.length > 1 && /^(jr|sr|ii|iii|iv)\.?$/i.test(parts[parts.length - 1])) parts.pop();
  return [...new Set([full, `${parts[0]} ${parts[parts.length - 1]}`, parts[parts.length - 1]])];
}

// Everything that counts as correct for question n ([] if the person has not set that up yet).
export function answersFor(n) {
  const nat = DATA.national, st = myState();
  switch (n) {
    case 38: return nat.president.accept;
    case 39: return nat.vicePresident.accept;
    case 30: return nat.speaker.accept;
    case 57: return nat.chiefJustice.accept;
    case 23: return st ? st.senators.flatMap(nameVariants) : [];
    case 61: return st ? nameVariants(st.governor) : [];
    case 62: return st ? [st.capital] : [];
    case 29: return me.rep ? nameVariants(me.rep) : [];
    default: return [];
  }
}
// What to show on the card: one clean line per answer.
export function shownFor(n) {
  const nat = DATA.national, st = myState();
  switch (n) {
    case 38: return [nat.president.name];
    case 39: return [nat.vicePresident.name];
    case 30: return [nat.speaker.name];
    case 57: return [nat.chiefJustice.name];
    case 23: return st ? st.senators : [];
    case 61: return st ? [st.governor] : [];
    case 62: return st ? [st.capital] : [];
    case 29: return me.rep ? [me.rep] : [];
    default: return [];
  }
}

// ZIP code -> state, from the first three digits. Only used to pre-select the state: a few ZIP codes
// cross a state line, so the person can always change it.
const ZIP3 = [[5, 5, "NY"], [6, 9, "PR"], [10, 27, "MA"], [28, 29, "RI"], [30, 38, "NH"], [39, 49, "ME"], [50, 59, "VT"], [60, 69, "CT"],
  [70, 89, "NJ"], [100, 149, "NY"], [150, 196, "PA"], [197, 199, "DE"], [200, 205, "DC"], [206, 219, "MD"], [201, 201, "VA"], [220, 246, "VA"],
  [247, 268, "WV"], [270, 289, "NC"], [290, 299, "SC"], [300, 319, "GA"], [320, 349, "FL"], [350, 369, "AL"], [370, 385, "TN"], [386, 397, "MS"],
  [398, 399, "GA"], [400, 427, "KY"], [430, 459, "OH"], [460, 479, "IN"], [480, 499, "MI"], [500, 528, "IA"], [530, 549, "WI"], [550, 567, "MN"],
  [569, 569, "DC"], [570, 577, "SD"], [580, 588, "ND"], [590, 599, "MT"], [600, 629, "IL"], [630, 658, "MO"], [660, 679, "KS"], [680, 693, "NE"],
  [700, 714, "LA"], [716, 729, "AR"], [730, 749, "OK"], [750, 799, "TX"], [800, 816, "CO"], [820, 831, "WY"], [832, 838, "ID"], [840, 847, "UT"],
  [850, 865, "AZ"], [870, 884, "NM"], [885, 885, "TX"], [889, 898, "NV"], [900, 961, "CA"], [967, 968, "HI"], [970, 979, "OR"], [980, 994, "WA"],
  [995, 999, "AK"]];
export function zipToState(zip) {
  if (!/^\d{5}$/.test(zip)) return null;
  const p = parseInt(zip.slice(0, 3), 10);
  const hit = ZIP3.filter(([lo, hi]) => p >= lo && p <= hi).pop();
  return hit ? hit[2] : null;
}
