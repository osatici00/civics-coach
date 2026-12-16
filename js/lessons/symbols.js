// Official question text and answers come from data/uscis-2025-questions.json (matched by number n).
// Pictures, stickers and tricks here are our own study aids.
export default {
  id: "symbols",
  title: "Symbols & Holidays",
  emoji: "🇺🇸",
  layout: "path",
  intro: "The flag, the capital, the anthem and the national holidays: the last ten official questions.",
  rooms: [
    { id: "symbols", name: "National symbols", job: "The capital, the flag, the anthem and the motto", photo: "flag", color: "#2F6FE0", emoji: "🇺🇸" },
    { id: "holidays", name: "Holidays", job: "Independence Day, Memorial Day, Veterans Day", photo: "fireworks", color: "#E0502F", emoji: "🎆" },
  ],
  questions: [
    { n: 119, room: "symbols", photo: "dc", sticker: "🏛️",
      trick: "Washington, D.C. (District of Columbia), named after George Washington." },
    { n: 120, room: "symbols", photo: "statueofliberty", sticker: "🗽",
      trick: "In New York Harbor, on Liberty Island." },
    { n: 121, room: "symbols", star: true, photo: "flag", sticker: "1️⃣3️⃣",
      trick: "13 stripes for the 13 original colonies." },
    { n: 122, room: "symbols", photo: "flag", sticker: "5️⃣0️⃣⭐",
      trick: "50 stars for the 50 states." },
    { n: 123, room: "symbols", photo: "starspangled", sticker: "⭐🎶",
      trick: "“The Star-Spangled Banner.”" },
    { n: 124, room: "symbols", photo: "greatseal", sticker: "➕➡️1️⃣",
      trick: "“Out of many, one”: many states and people, one nation." },

    { n: 125, room: "holidays", photo: "fireworks", sticker: "🎂🎆",
      trick: "July 4th celebrates independence from Britain. It is the country's birthday." },
    { n: 126, room: "holidays", star: true, need: 3, photo: "holidays", sticker: "🎄🦃🎆",
      trick: "Name three. For example: New Year's Day, Independence Day, Thanksgiving." },
    { n: 127, room: "holidays", photo: "arlington", sticker: "🕯️🪖",
      trick: "Memorial Day honors soldiers who died in military service." },
    { n: 128, room: "holidays", photo: "veterans", sticker: "🎖️🙂",
      trick: "Veterans Day honors everyone who served in the military." },
  ],
};
