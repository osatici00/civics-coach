import { LESSONS, loadOfficial } from "./lessons.js";
import { PHOTOS } from "./photos.js";
import { isCorrect, countMatches, spoken } from "./match.js";
import { say, stopSpeaking, canSpeak, canListen, listen } from "./speech.js";
import { getMe, setMe, zipToState, officialsData } from "./officials.js";

const app = document.getElementById("app");
const lessonById = Object.fromEntries(LESSONS.map((L) => [L.id, L]));
let Q = [];          // every question in every lesson (filled in once the official data has loaded)
let byN = {};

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
const isKnown = (q) => !!progress[q.n]?.known;
const roomQs = (L, rid) => L.questions.filter((q) => q.room === rid);
const countKnown = (qs) => qs.filter(isKnown).length;

// ---------------------------------------------------------------- helpers
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function bg(key, color = "#333") {
  const p = PHOTOS[key];
  if (p?.url) return `background-color:${color};background-image:url('${p.url}');${p.pos ? `background-position:${p.pos};` : ""}`;
  return `background:linear-gradient(135deg,${color},#1B1A2E);`;
}
function render(html, fit = false) {
  stopSpeaking();
  document.body.classList.toggle("fit", fit);
  app.innerHTML = html;
  app.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
function shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

// A photo can be reused by several questions. So the cards don't all look the same, each reuse of a photo
// inside a lesson gets a different crop (zoom, x%, y%) unless the question sets its own `crop`.
const AUTO_CROPS = [[1, 50, 50], [1.7, 15, 35], [1.7, 85, 45], [2.3, 50, 15], [2.3, 25, 80], [2.3, 78, 78]];
function cropFor(q) {
  if (q.crop) return q.crop;
  const L = lessonById[q.lesson];
  const same = L.questions.filter((x) => x.photo === q.photo);
  return AUTO_CROPS[same.indexOf(q) % AUTO_CROPS.length];
}
// The picture area of a question card: one photo, or three side by side (photo: ["a","b","c"]), plus an optional big
// overlay emoji that shows the memory trick right on the picture (overlay: { e, x, y, size, rot }).
function pictureHtml(q, r) {
  let inner;
  if (Array.isArray(q.photo)) {
    inner = `<div class="triptych" style="grid-template-columns:repeat(${q.photo.length},1fr)">${q.photo.map((k, i) =>
      `<div class="tp" style="${bg(k, r.color)}">${q.labels ? `<span>${esc(q.labels[i])}</span>` : ""}</div>`).join("")}</div>`;
  } else {
    const [z, x, y] = cropFor(q);
    inner = `<div class="photo-img" style="${bg(q.photo, r.color)}transform:scale(${z});transform-origin:${x}% ${y}%"></div>`;
  }
  const o = q.overlay;
  const overlay = o ? `<span class="overlay" aria-hidden="true" style="left:${o.x}%;top:${o.y}%;font-size:${o.size || 64}px;transform:translate(-50%,-50%) rotate(${o.rot || 0}deg)">${o.e}</span>` : "";
  return inner + overlay;
}

// ---------------------------------------------------------------- "Your leaders & your state": set up once
const fmtDate = (iso) => new Date(iso + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
function asOfText() {
  const D = officialsData();
  const old = (Date.now() - new Date(D.asOf + "T12:00:00")) / 864e5 > 45;
  return `${old ? "⚠️ This list is more than 6 weeks old. " : ""}Officials as of ${fmtDate(D.asOf)}. President, Vice President, Speaker and Chief Justice: USCIS. Senators: senate.gov. Governors: nga.org. After an election or an appointment the answers change, so check <a href="https://www.uscis.gov/citizenship/testupdates" target="_blank" rel="noopener">uscis.gov/citizenship/testupdates</a> before your interview.`;
}
function mineHtml() {
  const me = getMe(), st = officialsData().states[me.state];
  if (!st) return `<p class="muted small">Choose your state to see your answers.</p>`;
  return `<ul class="mine-list">
    <li><b>Senators:</b> ${esc(st.senators.join(" and "))}</li>
    <li><b>Governor:</b> ${esc(st.governor)}</li>
    <li><b>Capital:</b> ${esc(st.capital)}</li>
    <li><b>Representative:</b> ${me.rep ? esc(me.rep) : "not set yet (look it up below)"}</li></ul>`;
}
function setupHtml() {
  const me = getMe(), D = officialsData();
  const opts = Object.entries(D.states).map(([ab, st]) => `<option value="${ab}" ${me.state === ab ? "selected" : ""}>${esc(st.name)}</option>`).join("");
  return `<div class="setup">
    <h2>Set up your answers</h2>
    <label>Your state<select id="st"><option value="">Choose your state…</option>${opts}</select></label>
    <label>…or type your ZIP code<input id="zip" inputmode="numeric" maxlength="5" autocomplete="off" placeholder="for example 53703"></label>
    <p class="muted small" id="zipmsg">Your ZIP code only picks your state. It stays on this phone.</p>
    <label>Your U.S. representative<input id="rep" autocomplete="off" value="${esc(me.rep || "")}" placeholder="the name you find at house.gov"></label>
    <a class="small" href="https://www.house.gov/representatives/find-your-representative" target="_blank" rel="noopener">Find your representative at house.gov ↗</a>
    <div id="mine">${mineHtml()}</div>
    <p class="asof">${asOfText()}</p>
  </div>`;
}
function bindSetup() {
  const D = officialsData();
  const st = app.querySelector("#st"), zip = app.querySelector("#zip"), rep = app.querySelector("#rep"), msg = app.querySelector("#zipmsg");
  const refresh = () => { app.querySelector("#mine").innerHTML = mineHtml(); };
  st.onchange = () => { setMe({ state: st.value }); refresh(); };
  zip.oninput = () => {
    const z = zip.value.replace(/\D/g, "").slice(0, 5); zip.value = z;
    if (z.length < 5) { msg.textContent = "Your ZIP code only picks your state. It stays on this phone."; return; }
    const ab = zipToState(z);
    if (ab && D.states[ab]) { setMe({ state: ab }); st.value = ab; msg.textContent = `ZIP ${z} looks like ${D.states[ab].name}. Wrong? Change the state above.`; refresh(); }
    else if (ab) msg.textContent = "Washington, D.C. and the territories have special answers: see the USCIS page below.";
    else msg.textContent = "I couldn't match that ZIP code. Please choose your state above.";
  };
  rep.oninput = () => { setMe({ rep: rep.value.trim() }); refresh(); };
}

// ---------------------------------------------------------------- home: the list of lessons
function home() {
  const k = Q.filter(isKnown).length;
  const wrong = Q.filter((q) => progress[q.n] && !progress[q.n].known).length;
  render(`
    <section class="stack">
      <div class="hero">
        <div class="kicker" style="color:var(--yellow)">U.S. citizenship civics test · 2025 version</div>
        <h1>Learn it with pictures. Practice it out loud.</h1>
        <p>The officer asks up to 20 of the 128 official questions, out loud. You need 12 right.
           Pick a lesson, then practice in the mock interview.</p>
        <div class="progress" aria-label="${k} of ${Q.length} known"><span style="width:${(100 * k) / Q.length}%"></span></div>
        <p style="font-size:14px">${k} of ${Q.length} questions known</p>
      </div>

      <h2 class="section-title">Lessons</h2>
      <div class="lessons">
        ${LESSONS.map((L) => {
          const kn = countKnown(L.questions);
          return `<a class="lesson-tile" href="#/lesson/${L.id}">
            <span class="lt-emoji" aria-hidden="true">${L.emoji}</span>
            <span class="lt-text">
              <span class="lt-num">Lesson ${L.number}</span>
              <strong>${esc(L.title)}</strong>
              <span class="muted">${plural(L.questions.length, "question")} · ${kn} known</span>
              <span class="progress"><span style="width:${(100 * kn) / L.questions.length}%"></span></span>
            </span>
          </a>`;
        }).join("")}
      </div>

      <h2 class="section-title">Practice</h2>
      <div class="tiles">
        <a class="tile" href="#/interview">
          <span class="big-emoji">🎙️</span>
          <h2>Mock interview</h2>
          <p>An "officer" asks 20 random questions aloud. You answer${canListen ? " by voice" : " by typing"}. Stops at 12 right or 9 wrong, like the real test.</p>
        </a>
        <a class="tile" href="#/review">
          <span class="big-emoji">🔁</span>
          <h2>Review mistakes</h2>
          <p>${wrong ? `${plural(wrong, "question")} to practice again.` : "Nothing to review yet."}</p>
        </a>
      </div>
    </section>`);
}

// ---------------------------------------------------------------- one lesson: its rooms (parts of the lesson)
function lessonPage(id) {
  const L = lessonById[id];
  if (!L) return (location.hash = "#/");
  const n = L.questions.length;
  const roomCard = (r) => {
    const qs = roomQs(L, r.id);
    return { r, qs, line: `${plural(qs.length, "question")} · ${countKnown(qs)} known` };
  };
  const first = (r) => roomQs(L, r.id)[0]?.photo;
  const thumb = (r) => { const p = r.photo || first(r); return Array.isArray(p) ? p[0] : p; };
  let rooms;
  if (L.layout === "house") {
    const top = L.rooms.filter((r) => r.id !== "foundation").map(roomCard);
    const f = L.rooms.find((r) => r.id === "foundation");
    const fc = f && roomCard(f);
    rooms = `
      <div class="palace" role="group" aria-label="The government house">
        <div class="roof"><span>THE U.S. GOVERNMENT</span></div>
        <div class="rooms">
          ${top.map(({ r, line }) => `
            <a class="room" href="#/study/${L.id}.${r.id}/0" style="${bg(thumb(r), r.color)}">
              <span class="room-emoji" aria-hidden="true">${r.emoji}</span>
              <span class="room-label">
                <span class="room-name">${esc(r.name)}</span>
                <span class="room-job">${esc(r.job)}</span>
                <span class="room-job"><b>${esc(line)}</b></span>
              </span>
            </a>`).join("")}
        </div>
        ${fc ? `<a class="foundation" href="#/study/${L.id}.${f.id}/0">
          <span style="font-size:28px" aria-hidden="true">${f.emoji}</span>
          <span><strong>${esc(f.name)}</strong><br><span style="font-size:13px">${esc(f.job)} · ${esc(fc.line)}</span></span>
        </a>` : ""}
      </div>`;
  } else {
    rooms = `<div class="stops">${L.rooms.map(roomCard).map(({ r, line }, i) => `
      <a class="stop" href="#/study/${L.id}.${r.id}/0">
        <span class="stop-photo" style="${bg(thumb(r), r.color)}"><span class="stop-num" style="background:${r.color}">${i + 1}</span></span>
        <span class="stop-text"><strong>${esc(r.name)}</strong><span>${esc(r.job)}</span><b>${esc(line)}</b></span>
        <span class="stop-go" aria-hidden="true">›</span>
      </a>`).join("")}</div>`;
  }
  render(`
    <section class="stack">
      <a href="#/" class="muted">← All lessons</a>
      <div class="kicker">Lesson ${L.number}</div>
      <h1 style="font-size:32px">${esc(L.title)}</h1>
      <p class="muted" style="margin:0;line-height:1.5">${esc(L.intro)}</p>
      <div class="how">
        <b>${plural(n, "question")}, split into ${plural(L.rooms.length, L.layout === "house" ? "room" : "stop")}.</b>
        Tap one to study just that part, or start at the beginning and go through everything in order.
      </div>
      ${L.setup ? setupHtml() : ""}
      ${rooms}
      <a class="btn primary big" href="#/study/${L.id}/0">Start at the beginning<span class="btn-sub">all ${n} questions, in order</span></a>
    </section>`);
  if (L.setup) bindSetup();
}

// ---------------------------------------------------------------- study: one question per screen, fits the phone
const LONG = 14, SHOWN = 6;   // a list longer than LONG shows SHOWN answers, with a button for the rest
function studyList(scope) {
  if (scope === "review") return Q.filter((q) => progress[q.n] && !progress[q.n].known);
  const [lid, rid] = scope.split(".");
  const L = lessonById[lid];
  if (!L) return [];
  const order = L.rooms.map((r) => r.id);
  return L.questions.filter((q) => !rid || q.room === rid).sort((a, b) => order.indexOf(a.room) - order.indexOf(b.room));
}

function study(scope, i) {
  const list = studyList(scope);
  if (!list.length) return (location.hash = "#/");
  i = Math.max(0, Math.min(list.length - 1, i));
  const q = list[i];
  const L = lessonById[q.lesson];
  const r = L.rooms.find((x) => x.id === q.room);
  const ans = q.shown || q.a;
  const notReady = q.ready === false;
  const pk = Array.isArray(q.photo) ? q.photo[0] : q.photo;
  const ph = PHOTOS[pk] || {};
  const isReview = scope === "review";
  const rid = scope.split(".")[1];
  const backHref = isReview ? "#/" : `#/lesson/${L.id}`;
  const backText = isReview ? "Home" : L.title;
  const where = isReview ? "Review" : rid ? r.name : `All ${list.length} questions`;
  render(`
    <section class="study">
      <div class="study-head">
        <a href="${backHref}" class="muted">← ${esc(backText)}</a>
        <span class="muted">${esc(where)} · <b>${i + 1} of ${list.length}</b></span>
      </div>
      <article class="qcard fit">
        <div class="photo" role="img" aria-label="${esc(ph.credit || r.name)}">
          ${pictureHtml(q, r)}
          <span class="roomtag" style="background:${r.color}">${esc(r.name)}</span>
          ${q.overlay || q.labels ? "" : `<span class="sticker" aria-hidden="true">${q.sticker}</span>`}
          ${ph.page && !Array.isArray(q.photo) ? `<a class="credit" href="${ph.page}" target="_blank" rel="noopener">${esc(ph.credit)}</a>` : ""}
        </div>
        <div class="qbody">
          <div class="qline">
            <span class="qnum">Official question #${q.n}${q.star ? '<span class="star">★ 65/20</span>' : ""}</span>
            ${canSpeak ? `<button class="btn icon sm" data-act="hear-q" aria-label="Hear the question">🔊</button>` : ""}
          </div>
          <h2 class="qtext">${esc(q.q)}</h2>
          ${q.need > 1 ? `<div class="need">Give ${q.need} answers</div>` : ""}
          <button class="btn primary" data-act="reveal">Show answer</button>
          <div id="reveal" hidden class="stack tight">
            <div class="answerbox ${notReady ? "todo" : ""}">
              <div class="lab">${notReady ? "⚙️ Set this up first" : "✅ The answer: say this"}</div>
              ${notReady
                ? `<p class="setmsg">${q.n === 29 ? "Look up your representative and save the name" : "Choose your state"} on the lesson page, and your answer shows here. <a href="#/lesson/officials">Set up now</a></p>`
                : `<ul class="answers ${ans.length > 5 ? "many" : ""}">${(ans.length > LONG ? ans.slice(0, SHOWN) : ans).map((a) => `<li>${esc(a)}</li>`).join("")}</ul>
              ${ans.length > LONG ? `<button class="more" data-act="more">+ ${ans.length - SHOWN} more accepted answers</button>` : ""}
              ${q.dynamic ? `<div class="asof-mini">As of ${fmtDate(officialsData().asOf)}. Check <a href="https://www.uscis.gov/citizenship/testupdates" target="_blank" rel="noopener">uscis.gov/citizenship/testupdates</a> before your interview.</div>` : ""}`}
            </div>
            <div class="trick">
              <div class="lab">🧠 Memory trick <span>(only a helper. You don't say it.)</span></div>
              <span>${esc(q.trick)}</span>
            </div>
            <div class="row nowrap">
              ${canSpeak ? `<button class="btn icon sm" data-act="hear-a" aria-label="Hear the answer">🔊</button>` : ""}
              <button class="btn good sm grow" data-act="knew">✓ I knew it</button>
              <button class="btn bad sm grow" data-act="notyet">Not yet</button>
            </div>
          </div>
        </div>
      </article>
      <div class="nav">
        <a class="btn sm" href="#/study/${scope}/${i - 1}" style="${i === 0 ? "visibility:hidden" : ""}">← Back</a>
        <a class="btn sm" href="#/study/${scope}/${i + 1}" style="${i === list.length - 1 ? "visibility:hidden" : ""}">Next →</a>
      </div>
    </section>`, true);
  const next = () => { location.hash = i < list.length - 1 ? `#/study/${scope}/${i + 1}` : backHref; };
  app.querySelector('[data-act="reveal"]').onclick = (e) => { app.querySelector("#reveal").hidden = false; e.currentTarget.hidden = true; app.querySelector(".qcard").classList.add("revealed"); };
  app.querySelector('[data-act="more"]')?.addEventListener("click", (e) => {
    const ul = app.querySelector(".answers"); ul.innerHTML = ans.map((x) => `<li>${esc(x)}</li>`).join("");
    ul.classList.add("lots"); e.currentTarget.remove();
  });
  app.querySelector('[data-act="hear-q"]')?.addEventListener("click", () => say(q.q));
  app.querySelector('[data-act="hear-a"]')?.addEventListener("click", () => say(spoken(ans[0] || "")));
  app.querySelector('[data-act="knew"]').onclick = () => { mark(q.n, true); next(); };
  app.querySelector('[data-act="notyet"]').onclick = () => { mark(q.n, false); next(); };
}

// ---------------------------------------------------------------- mock interview
let iv = null;
function interviewStart() {
  iv = { list: shuffle(Q.filter((q) => q.ready !== false)).slice(0, 20), i: 0, right: 0, wrong: 0, log: [] };
  interviewAsk();
}
function interviewAsk() {
  if (!iv) return interviewStart();
  if (iv.right >= 12 || iv.wrong >= 9 || iv.i >= iv.list.length) return interviewEnd();
  const q = iv.list[iv.i];
  render(`
    <section class="stack tight">
      <div class="row" style="justify-content:space-between">
        <a href="#/" class="muted">← Stop interview</a>
        <span class="muted">Question ${iv.i + 1} of up to ${iv.list.length}</span>
      </div>
      <div class="score" aria-live="polite">
        <div><b style="color:var(--good)">${iv.right}</b>right (need 12)</div>
        <div><b style="color:var(--bad)">${iv.wrong}</b>wrong (stop at 9)</div>
        <div><b>${iv.list.length - iv.i}</b>left</div>
      </div>
      <div class="officer"><span class="face" aria-hidden="true">👮</span>
        <div class="bubble">${esc(q.q)}${q.need > 1 ? `<div class="need" style="margin-top:6px">Give ${q.need} answers</div>` : ""}</div></div>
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
  app.querySelector("#typed").onsubmit = (e) => { e.preventDefault(); const v = app.querySelector("#ans").value.trim(); if (v) interviewGrade(q, v); };
  app.querySelector("#dontknow").onclick = () => interviewGrade(q, "");
  const mic = app.querySelector("#mic");
  if (mic) mic.onclick = async () => {
    stopSpeaking(); mic.classList.add("listening");
    const heard = app.querySelector("#heard"); heard.textContent = "Listening…";
    try {
      const t = await listen();
      mic.classList.remove("listening");
      if (!t) { heard.textContent = "I didn't hear anything. Try again, or type."; return; }
      heard.textContent = `You said: "${t.split(" | ")[0]}"`;
      interviewGrade(q, t);
    } catch {
      mic.classList.remove("listening");
      heard.textContent = "The microphone isn't available here. Please type your answer.";
    }
  };
}
function interviewGrade(q, reply) {
  let ok = false, got = 0;
  if (reply) {
    const alts = reply.split(" | ");
    if (q.need > 1) { got = Math.max(...alts.map((a) => countMatches(a, q.a))); ok = got >= q.need; }
    else ok = alts.some((a) => isCorrect(a, q.a));
  }
  finishGrade(q, reply, ok, false, got);
}
function finishGrade(q, reply, ok, overridden = false, got = 0) {
  if (overridden) { iv.wrong--; iv.right++; iv.log[iv.log.length - 1].ok = true; mark(q.n, true); }
  else { ok ? iv.right++ : iv.wrong++; iv.log.push({ n: q.n, ok, reply }); mark(q.n, ok); }
  const sc = app.querySelectorAll(".score b");
  if (sc.length === 3) { sc[0].textContent = iv.right; sc[1].textContent = iv.wrong; sc[2].textContent = iv.list.length - iv.i - 1; }
  const out = app.querySelector("#out");
  app.querySelectorAll("#typed button, #typed input, #dontknow, #mic").forEach((el) => (el.disabled = true));
  const head = ok ? "✓ Correct!" : q.need > 1 && got ? `✗ ${got} of ${q.need} needed.` : "✗ Not quite.";
  out.innerHTML = `
    <div class="stack tight">
      <div class="verdict ${ok ? "ok" : "no"}">${head}
        <div style="font-weight:400;margin-top:6px">Accepted answers: ${(q.shown || q.a).map(esc).join(" · ")}</div>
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
          ${passed ? "" : "On the real test you need 12 right before 9 wrong."}
          This app covers ${Q.length} of the 128 official questions, and the real test can ask any of them.</p>
      </div>
      ${missed.length ? `<h2>Practice these again</h2>
        <ul class="list">${missed.map((q) => `<li><b>${esc(q.q)}</b><br>${esc((q.shown || q.a).join(" · "))}</li>`).join("")}</ul>` : ""}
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
  const [page, a, b] = (location.hash.replace(/^#\/?/, "") || "").split("/");
  if (page === "lesson" && a) return lessonPage(a);
  if (page === "study" && a) return study(decodeURIComponent(a), parseInt(b, 10) || 0);
  if (page === "review") return study("review", 0);
  if (page === "interview") return iv ? interviewAsk() : interviewStart();
  return home();
}
window.addEventListener("hashchange", route);

loadOfficial()
  .then(() => {
    Q = LESSONS.flatMap((L) => L.questions);
    byN = Object.fromEntries(Q.map((q) => [q.n, q]));
    route();
  })
  .catch((err) => {
    app.innerHTML = `<p class="verdict no">Sorry, the questions could not be loaded. Check your connection and reload.<br><small>${esc(err.message)}</small></p>`;
  });

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
