// All lessons, in study order. Each lesson holds only pictures, stickers and tricks.
// The official question text, answers and 65/20 star are filled in from the USCIS data file.
import branches from "./lessons/branches.js";
import ideas from "./lessons/ideas.js";
import govt2 from "./lessons/govt2.js";
import rights from "./lessons/rights.js";
import founding from "./lessons/founding.js";
import civilwar from "./lessons/civilwar.js";
import modern from "./lessons/modern.js";
import symbols from "./lessons/symbols.js";
import officials from "./lessons/officials.js";
import { loadOfficials, answersFor, shownFor } from "./officials.js";

export const LESSONS = [branches, ideas, govt2, rights, founding, civilwar, modern, symbols, officials];

export async function loadOfficial() {
  const res = await fetch("data/uscis-2025-questions.json");
  if (!res.ok) throw new Error("Could not load the official questions");
  const off = Object.fromEntries((await res.json()).map((q) => [q.n, q]));
  LESSONS.forEach((L, li) => {
    L.number = li + 1;
    L.questions.forEach((q) => {
      const o = off[q.n];
      if (!o) throw new Error(`Question ${q.n} is not in the official list`);
      q.cl = (L.clusters || []).find((c) => c.qs.includes(q.n)) || null;
      if (q.cl) q.trick = q.cl.trick;   // related questions share one explanation
      q.q = o.q; q.a = o.answers; q.star = !!o.star; q.need = q.need || 1; q.lesson = L.id;
    });
  });
  await loadOfficials();
  // The eight "answers vary" questions: the answers are computed from the officials data and what the person saved.
  officials.questions.forEach((q) => {
    q.dynamic = true;
    Object.defineProperty(q, "a", { get: () => answersFor(q.n), set() {}, configurable: true });
    Object.defineProperty(q, "shown", { get: () => shownFor(q.n), configurable: true });
    Object.defineProperty(q, "ready", { get: () => answersFor(q.n).length > 0, configurable: true });
  });
  return off;
}
