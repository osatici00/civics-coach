// Text-to-speech and speech recognition, with graceful fallbacks.

let voice = null;
function pickVoice() {
  const vs = window.speechSynthesis ? speechSynthesis.getVoices() : [];
  voice = vs.find((v) => v.lang === "en-US" && /Samantha|Google US English|Aria|Jenny/i.test(v.name))
    || vs.find((v) => v.lang === "en-US") || vs.find((v) => v.lang.startsWith("en")) || null;
}
if (window.speechSynthesis) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }

export const canSpeak = !!window.speechSynthesis;
export function say(text, rate = 0.95) {
  return new Promise((resolve) => {
    if (!canSpeak) return resolve();
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    if (voice) u.voice = voice;
    u.lang = "en-US"; u.rate = rate;
    u.onend = u.onerror = () => resolve();
    speechSynthesis.speak(u);
  });
}
export function stopSpeaking() { if (canSpeak) speechSynthesis.cancel(); }

const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
export const canListen = !!Rec;

// Listen once; resolves with the best transcript ("" if nothing was heard).
export function listen() {
  return new Promise((resolve, reject) => {
    if (!Rec) return reject(new Error("Speech recognition is not available in this browser."));
    const r = new Rec();
    r.lang = "en-US"; r.interimResults = false; r.maxAlternatives = 3;
    let done = false;
    r.onresult = (e) => {
      done = true;
      const alts = [...e.results[0]].map((a) => a.transcript);
      resolve(alts.join(" | "));
    };
    r.onerror = (e) => { if (!done) { done = true; e.error === "no-speech" ? resolve("") : reject(new Error(e.error)); } };
    r.onend = () => { if (!done) resolve(""); };
    r.start();
  });
}
