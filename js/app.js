import { LESSON } from "./lesson-branches.js";
import { PHOTOS } from "./photos.js";
import { isCorrect, spoken } from "./match.js";
import { say, stopSpeaking, canSpeak, canListen, listen } from "./speech.js";

const app = document.getElementById("app");
const Q = LESSON.questions;
const byN = Object.fromEntries(Q.map((q) => [q.n, q]));
const roomOf = Object.fromEntries(LESSON.rooms.map((r) => [r.id, r]));

// ---------------------------------------------------------------- progress (kept on this device only)
const KEY = "civics-coach:progress:v1";
function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }
function save(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* private mode: fine */ } }
let progress = load();
function mark(n, known) {
  const p = progress[n] || { seen: 0, wrong: 0 };
  p.seen++; p.known = known; if (!known) p.wrong++;
  progress[n] = p; save(progress);
}
const knownCount = () => Q.filter((q) => progress[q.n]?.known).length;

// ---------------------------------------------------------------- helpers
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function photoStyle(key) {
  const p = PHOTOS[key];
  return p?.url ? `background-image:url('${p.url}');${p.pos ? `background-position:${p.pos};` : ""}` : "";
}
function render(html) {
  stopSpeaking();
  app.innerHTML = html;
  app.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
function shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

// ---------------------------------------------------------------- screens
function home() {
  const k = knownCount();
  const wrong = Q.filter((q) => progress[q.n] && !progress[q.n].known).length;
  render(`
    <section class="stack">
      <div class="hero">
        <div class="kicker" style="color:var(--yellow)">U.S. citizenship civics test · 2025 version</div>
        <h1>Learn it with pictures. Practice it out loud.</h1>
        <p>The officer asks up to 20 of the 128 official questions, out loud. You need 12 right.
           Here you see the real places, remember them with a picture trick, and answer by speaking.</p>
      </div>
      <div class="tiles">
        <a class="tile" href="#/lesson">
          <span class="big-emoji">🏛️</span>
          <h2>Lesson 1: ${esc(LESSON.title)}</h2>
          <p>${Q.length} official questions about Congress, the President and the courts.</p>
          <div class="progress" aria-label="${k} of ${Q.length} known"><span style="width:${(100 * k) / Q.length}%"></span></div>
          <p>${k} of ${Q.length} known</p>
        </a>
        <a class="tile" href="#/interview">
          <span class="big-emoji">🎙️</span>
          <h2>Mock interview</h2>
          <p>An "officer" reads each question aloud. You answer by voice${canListen ? "" : " (or typing)"}. Real rules: stop at 12 right or 9 wrong.</p>
        </a>
        <a class="tile" href="#/review">
          <span class="big-emoji">🔁</span>
          <h2>Review mistakes</h2>
          <p>${wrong ? `${wrong} question${wrong > 1 ? "s" : ""} to practice again.` : "Nothing to review yet."}</p>
        </a>
      </div>
    </section>`);
}

function lesson() {
  const rooms = LESSON.rooms.filter((r) => r.id !== "foundation");
  const f = roomOf.foundation;
  const count = (id) => Q.filter((q) => q.room === id).length;
  render(`
    <section class="stack">
      <a href="#/" class="muted">← Home</a>
      <div class="kicker">Lesson 1</div>
      <h1 style="font-size:34px">${esc(LESSON.title)}</h1>
      <p class="muted" style="margin:0;line-height:1.5">${esc(LESSON.intro)}</p>
      <div class="palace" role="group" aria-label="The government house">
        <div class="roof"><span>THE U.S. GOVERNMENT</span></div>
        <div class="rooms">
          ${rooms.map((r) => `
            <a class="room" href="#/room/${r.id}" style="${photoStyle(r.photo)}">
              <span class="room-emoji" aria-hidden="true">${r.emoji}</span>
              <span class="room-label">
                <span class="room-name">${esc(r.name)}</span>
                <span class="room-job">${esc(r.job)}</span>
                <span class="room-job">${count(r.id)} questions</span>
              </span>
            </a>`).join("")}
        </div>
        <a class="foundation" href="#/room/foundation">
          <span style="font-size:28px" aria-hidden="true">${f.emoji}</span>
          <span><strong>${esc(f.name)}</strong><br><span style="font-size:13px">${esc(f.job)} · ${count("foundation")} questions</span></span>
        </a>
      </div>
      <a class="btn primary big" href="#/study/all/0">Study all ${Q.length} questions</a>
    </section>`);
}

function studyList(scope) {
  if (scope === "all") {
    const order = ["foundation", "legislative", "executive", "judicial"];
    return order.flatMap((r) => Q.filter((q) => q.room === r));
  }
  if (scope === "review") return Q.filter((q) => progress[q.n] && !progress[q.n].known);
  return Q.filter((q) => q.room === scope);
}

function study(scope, i) {
  const list = studyList(scope);
  if (!list.length) return location.hash = "#/";
  i = Math.max(0, Math.min(list.length - 1, i));
  const q = list[i], r = roomOf[q.room], ph = PHOTOS[q.photo] || {};
  const back = scope === "review" ? "#/" : "#/lesson";
  render(`
    <section class="stack">
      <div class="row" style="justify-content:space-between">
        <a href="${back}" class="muted">← ${scope === "review" ? "Home" : "The government house"}</a>
        <span class="muted">${i + 1} / ${list.length}</span>
      </div>
      <article class="qcard">
        <div class="photo" style="${photoStyle(q.photo)}" role="img" aria-label="${esc(ph.credit || "")}">
          <span class="roomtag" style="background:${r.color}">${esc(r.name)}</span>
          ${ph.page ? `<a class="credit" href="${ph.page}" target="_blank" rel="noopener">${esc(ph.credit)} · ${esc(ph.license)}</a>` : ""}
          <span class="sticker" aria-hidden="true">${q.sticker}</span>
        </div>
        <div class="qbody">
          <div class="qnum">Official question #${q.n}${q.star ? '<span class="star">★ 65/20</span>' : ""}</div>
          <h2 class="qtext">${esc(q.q)}</h2>
          <div class="row">
            ${canSpeak ? `<button class="btn icon" data-act="hear-q">🔊 Hear question</button>` : ""}
            <button class="btn primary" data-act="reveal">Show answer</button>
          </div>
          <div id="reveal" hidden class="stack">
            <ul class="answers">${q.a.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>
            <div class="trick"><b>🧠 Trick:</b> <span>${esc(q.trick)}</span></div>
            ${canSpeak ? `<button class="btn icon" data-act="hear-a">🔊 Hear answer</button>` : ""}
            <div class="row">
              <button class="btn good" data-act="knew">✓ I knew it</button>
              <button class="btn bad" data-act="notyet">Not yet</button>
            </div>
          </div>
        </div>
      </article>
      <div class="dots" aria-hidden="true">${list.map((x, j) => `<i class="${j === i ? "on" : progress[x.n]?.known ? "known" : ""}"></i>`).join("")}</div>
      <div class="nav">
        <a class="btn" href="#/study/${scope}/${i - 1}" ${i === 0 ? 'aria-disabled="true" style="visibility:hidden"' : ""}>← Back</a>
        <a class="btn" href="#/study/${scope}/${i + 1}" ${i === list.length - 1 ? 'style="visibility:hidden"' : ""}>Next →</a>
      </div>
    </section>`);
  const next = () => { location.hash = i < list.length - 1 ? `#/study/${scope}/${i + 1}` : (scope === "review" ? "#/" : "#/lesson"); };
  app.querySelector('[data-act="reveal"]').onclick = (e) => {
    app.querySelector("#reveal").hidden = false; e.target.hidden = true;
  };
  app.querySelector('[data-act="hear-q"]')?.addEventListener("click", () => say(q.q));
  app.querySelector('[data-act="hear-a"]')?.addEventListener("click", () => say(spoken(q.a[0])));
  app.querySelector('[data-act="knew"]').onclick = () => { mark(q.n, true); next(); };
  app.querySelector('[data-act="notyet"]').onclick = () => { mark(q.n, false); next(); };
}

// ---------------------------------------------------------------- mock interview
let iv = null;
function interviewStart() {
  iv = { list: shuffle(Q).slice(0, 20), i: 0, right: 0, wrong: 0, log: [] };
  interviewAsk();
}
function interviewAsk() {
  if (!iv) return interviewStart();
  if (iv.right >= 12 || iv.wrong >= 9 || iv.i >= iv.list.length) return interviewEnd();
  const q = iv.list[iv.i];
  render(`
    <section class="stack">
      <div class="row" style="justify-content:space-between">
        <a href="#/" class="muted">← Stop interview</a>
        <span class="muted">Question ${iv.i + 1} of up to ${iv.list.length}</span>
      </div>
      <div class="score" aria-live="polite">
        <div><b style="color:var(--good)">${iv.right}</b>right (need 12)</div>
        <div><b style="color:var(--bad)">${iv.wrong}</b>wrong (stop at 9)</div>
        <div><b>${iv.list.length - iv.i}</b>left</div>
      </div>
      <div class="officer"><span class="face" aria-hidden="true">👮</span><div class="bubble">${esc(q.q)}</div></div>
      ${canListen ? `
        <button class="mic" id="mic" aria-label="Answer by speaking">🎙️</button>
        <p class="heard" id="heard">Tap the microphone and say your answer.</p>` : ""}
      <form class="field" id="typed">
        <label class="sr" for="ans">Your answer</label>
        <input id="ans" autocomplete="off" placeholder="${canListen ? "…or type your answer" : "Type your answer"}">
        <button class="btn primary">Check</button>
      </form>
      <button class="btn" id="dontknow">I don't know</button>
      <div id="out"></div>
      ${canSpeak ? `<button class="btn icon" id="repeat">🔊 Repeat question</button>` : ""}
    </section>`);
  if (canSpeak) { setTimeout(() => say(q.q), 250); app.querySelector("#repeat").onclick = () => say(q.q); }
  const grade = (reply) => interviewGrade(q, reply);
  app.querySelector("#typed").onsubmit = (e) => { e.preventDefault(); const v = app.querySelector("#ans").value.trim(); if (v) grade(v); };
  app.querySelector("#dontknow").onclick = () => grade("");
  const mic = app.querySelector("#mic");
  if (mic) mic.onclick = async () => {
    stopSpeaking(); mic.classList.add("listening");
    const heard = app.querySelector("#heard"); heard.textContent = "Listening…";
    try {
      const t = await listen();
      mic.classList.remove("listening");
      if (!t) { heard.textContent = "I didn't hear anything. Try again, or type."; return; }
      heard.textContent = `You said: "${t.split(" | ")[0]}"`;
      grade(t);
    } catch (err) {
      mic.classList.remove("listening");
      heard.textContent = "The microphone isn't available here. Please type your answer.";
    }
  };
}
function interviewGrade(q, reply) {
  const ok = reply ? reply.split(" | ").some((alt) => isCorrect(alt, q.a)) : false;
  finishGrade(q, reply, ok);
}
function finishGrade(q, reply, ok, overridden = false) {
  if (overridden) { iv.wrong--; iv.right++; iv.log[iv.log.length - 1].ok = true; mark(q.n, true); }
  else { ok ? iv.right++ : iv.wrong++; iv.log.push({ n: q.n, ok, reply }); mark(q.n, ok); }
  const sc = app.querySelectorAll(".score b");
  if (sc.length === 3) { sc[0].textContent = iv.right; sc[1].textContent = iv.wrong; sc[2].textContent = iv.list.length - iv.i - 1; }
  const out = app.querySelector("#out");
  app.querySelectorAll("#typed button, #typed input, #dontknow, #mic").forEach((el) => (el.disabled = true));
  out.innerHTML = `
    <div class="stack">
      <div class="verdict ${ok ? "ok" : "no"}">${ok ? "✓ Correct!" : "✗ Not quite."}
        <div style="font-weight:400;margin-top:6px">Accepted answers: ${q.a.map(esc).join(" · ")}</div>
        ${ok ? "" : `<div style="font-weight:400;margin-top:6px">🧠 ${esc(q.trick)}</div>`}
      </div>
      <div class="row">
        <button class="btn primary big" id="next" style="flex:1">Next question →</button>
        ${!ok && reply && !overridden ? `<button class="btn" id="override">I was right</button>` : ""}
      </div>
    </div>`;
  app.querySelector("#next").onclick = () => { iv.i++; interviewAsk(); };
  app.querySelector("#override")?.addEventListener("click", () => finishGrade(q, reply, true, true));
  if (canSpeak) say(ok ? "Correct." : `The answer is: ${spoken(q.a[0])}.`);
  app.querySelector("#next").focus();
}
function interviewEnd() {
  const passed = iv.right >= 12;
  const missed = iv.log.filter((l) => !l.ok).map((l) => byN[l.n]);
  render(`
    <section class="stack">
      <div class="result">
        <div style="font-size:56px" aria-hidden="true">${passed ? "🎉" : "📚"}</div>
        <div class="display">${passed ? "You passed!" : "Not yet"}</div>
        <p class="muted">${iv.right} right, ${iv.wrong} wrong out of ${iv.log.length} asked.
          ${passed ? "" : `On the real test you need 12 right before 9 wrong.`}
          This lesson covers ${Q.length} of the 128 questions, so the real test will include others.</p>
      </div>
      ${missed.length ? `<h2>Practice these again</h2>
        <ul class="list">${missed.map((q) => `<li><b>${esc(q.q)}</b><br>${esc(q.a.join(" · "))}</li>`).join("")}</ul>` : ""}
      <div class="row">
        <a class="btn primary big" href="#/interview" id="again" style="flex:1">Try again</a>
        <a class="btn big" href="#/">Home</a>
      </div>
    </section>`);
  if (canSpeak) say(passed ? "Congratulations, you passed." : "Not yet. Keep practicing.");
  app.querySelector("#again").onclick = (e) => { e.preventDefault(); interviewStart(); };
  iv = null;
}

// ---------------------------------------------------------------- router
function route() {
  const parts = (location.hash.replace(/^#\/?/, "") || "").split("/");
  const [page, a, b] = parts;
  if (page === "lesson") return lesson();
  if (page === "room") return study(a, 0);
  if (page === "study") return study(a, parseInt(b, 10) || 0);
  if (page === "review") return study("review", 0);
  if (page === "interview") return iv ? interviewAsk() : interviewStart();
  return home();
}
window.addEventListener("hashchange", route);
route();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
