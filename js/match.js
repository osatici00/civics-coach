// Loose answer checking for spoken or typed answers.
// An answer counts if the reply contains the answer's key words (words in parentheses are optional),
// or the same number written as digits or words.

const STOP = new Set(["the", "a", "an", "of", "and", "or", "to", "in", "on", "for", "is", "are", "it", "its",
  "be", "by", "so", "that", "does", "not", "us", "u", "s", "national", "united", "states", "america", "american"]);

const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven",
  "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

const ORD = ["", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh",
  "twelfth", "thirteenth", "fourteenth", "fifteenth", "sixteenth", "seventeenth", "eighteenth", "nineteenth", "twentieth"];
const suffix = (n) => (n % 100 >= 11 && n % 100 <= 13 ? "th" : { 1: "st", 2: "nd", 3: "rd" }[n % 10] || "th");

// "fifteenth" and "twenty fourth" become "15th" and "24th", the way the official answers write them.
function ordinals(text) {
  const w = text.split(" "); const out = [];
  for (let i = 0; i < w.length; i++) {
    const o = ORD.indexOf(w[i]);
    if (o > 0) { out.push(o + suffix(o)); continue; }
    const tens = TENS.indexOf(w[i]); const nextO = ORD.indexOf(w[i + 1]);
    if (tens >= 2 && nextO > 0 && nextO < 10) { const n = tens * 10 + nextO; out.push(n + suffix(n)); i++; continue; }
    out.push(w[i]);
  }
  return out.join(" ");
}

export function norm(s) {
  return ordinals(s.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim());
}

// "four hundred thirty five" -> 435 (handles what speech recognition usually returns)
function wordsToNumbers(text) {
  const words = text.split(" "); const out = []; let cur = null;
  const flush = () => { if (cur !== null) { out.push(String(cur)); cur = null; } };
  for (const w of words) {
    const o = ONES.indexOf(w), t = TENS.indexOf(w);
    if (o >= 0) cur = (cur || 0) + o;
    else if (t >= 2) cur = (cur || 0) + t * 10;
    else if (w === "hundred") cur = (cur || 1) * 100;
    else if (w === "thousand") cur = (cur || 1) * 1000;
    else { flush(); out.push(w); }
  }
  flush();
  return out.join(" ");
}

function keyWords(answer) {
  const core = norm(answer.replace(/\([^)]*\)/g, " "));
  return core.split(" ").filter((w) => w && !STOP.has(w));
}

function numbersIn(s) {
  return [...s.matchAll(/\((\d+)\)/g)].map((m) => m[1]);   // "Nine (9)" -> ["9"]
}

export function isCorrect(reply, answers) {
  const r = wordsToNumbers(norm(reply));
  if (!r) return false;
  const rWords = new Set(r.split(" "));
  for (const ans of answers) {
    const nums = numbersIn(ans);
    if (nums.length && nums.some((n) => rWords.has(n))) return true;
    const keys = keyWords(ans);
    if (!keys.length) continue;
    const hit = keys.filter((w) => rWords.has(w) || [...rWords].some((x) => x.length > 4 && (x.startsWith(w) || w.startsWith(x)))).length;
    if (hit >= (keys.length <= 2 ? keys.length : Math.round(keys.length * 0.67))) return true;
  }
  return false;
}

// For questions that ask for several answers ("Name three…"): how many different official answers appear in the reply.
export function countMatches(reply, answers) {
  return answers.filter((a) => isCorrect(reply, [a])).length;
}

// Answer text without the optional parts, for reading aloud and display: "(U.S.) Constitution" -> "U.S. Constitution"
export function spoken(answer) {
  return answer.replace(/[()]/g, "").replace(/\s+/g, " ").trim();
}
