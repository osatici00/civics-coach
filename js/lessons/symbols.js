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
      trick: "Washington, D.C. is named after George Washington. D.C. stands for District of Columbia, and it is not a state." },
    { n: 120, room: "symbols", photo: "statueofliberty", sticker: "🗽",
      trick: "Lady Liberty holds her torch in New York Harbor, on Liberty Island." },
    { n: 121, room: "symbols", star: true, photo: "flag", sticker: "1️⃣3️⃣",
      trick: "13 stripes for the 13 original colonies: 7 red and 6 white, like candy stripes." },
    { n: 122, room: "symbols", photo: "flag", sticker: "5️⃣0️⃣⭐",
      trick: "One star for each state: 50 states, 50 stars." },
    { n: 123, room: "symbols", photo: "starspangled", sticker: "⭐🎶",
      trick: "Stars and stripes make a 'star-spangled banner.' It is the national anthem." },
    { n: 124, room: "symbols", photo: "greatseal", sticker: "➕➡️1️⃣",
      trick: "PLURibus sounds like PLURAL (many), and UNum sounds like UNIT (one). 'E Pluribus Unum' means 'Out of many, one.'" },

    { n: 125, room: "holidays", photo: "fireworks", sticker: "🎂🎆",
      trick: "July 4th is the USA's birthday party: a holiday to celebrate independence from Britain." },
    { n: 126, room: "holidays", star: true, need: 3, photo: "holidays", sticker: "🎄🦃🎆",
      trick: "You need three. Easiest: New Year's Day, Independence Day and Thanksgiving. Christmas counts too." },
    { n: 127, room: "holidays", photo: "arlington", sticker: "🕯️🪖",
      trick: "MEMORIAL sounds like MEMORY: Memorial Day is to remember soldiers who DIED in service." },
    { n: 128, room: "holidays", photo: "veterans", sticker: "🎖️🙂",
      trick: "VETERANS are the ones who served, and many are still with us. Veterans Day honors everyone who served; Memorial Day remembers those who died." },
  ],
};
