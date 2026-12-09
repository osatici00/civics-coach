// Official question text and answers come from data/uscis-2025-questions.json (matched by number n).
// Pictures, stickers and tricks here are our own study aids.
export default {
  id: "ideas",
  title: "The Constitution & Big Ideas",
  emoji: "📜",
  layout: "path",
  intro: "Three stops: the big ideas of our government, the Constitution that writes them down, and the Declaration of Independence that started it all.",
  rooms: [
    { id: "system", name: "Our system", job: "What kind of government and economy we have", photo: "voting", color: "#2F6FE0", emoji: "🗳️" },
    { id: "constitution", name: "The Constitution", job: "The rulebook of the country", photo: "billofrights", color: "#8A5A2B", emoji: "📜" },
    { id: "declaration", name: "The Declaration of Independence", job: "The 'we are free' letter to Britain", photo: "declaration", color: "#E0502F", emoji: "🔔" },
  ],
  questions: [
    { n: 1, room: "system", photo: "capitol", sticker: "🗳️👥",
      trick: "RE-PUBLIC: the public picks REpresentatives to speak for them. That is why we are a republic and a representative democracy." },
    { n: 12, room: "system", photo: "money", sticker: "🏪💵",
      trick: "CAPITAL-ism: people use their own capital (money) to start their own businesses. Free market: sellers and buyers decide the prices, like at a farmers' market." },
    { n: 13, room: "system", photo: "jury", sticker: "📖⚖️",
      trick: "One law book, and nobody is above it: not the President, not the police, not you. Everyone follows the same rules." },

    { n: 3, room: "constitution", photo: "constitution_signing", sticker: "📘🔧",
      trick: "The Constitution is the instruction manual of the government. It builds it (forms), says who does what (defines the parts and powers) and locks in your rights (protects)." },
    { n: 4, room: "constitution", photo: "constitution", crop: [2.6, 50, 3], sticker: "👥👆",
      trick: "'WE the People' means the people are the boss. The boss picks the government and can change it: self-government, consent of the governed." },
    { n: 5, room: "constitution", photo: "billofrights", sticker: "🩹",
      trick: "To AMEND is to fix or improve. A change to the Constitution is an amendment: an update added to the rulebook." },
    { n: 6, room: "constitution", photo: "billofrights", crop: [1.6, 70, 40], sticker: "🛡️",
      trick: "The Bill of Rights is a shield. It protects the basic rights of the people living in the United States." },
    { n: 7, room: "constitution", star: true, photo: "constitution_signing", sticker: "🔟➕1️⃣7️⃣",
      trick: "The first 10 amendments are the Bill of Rights, and 17 more came later: 10 + 17 = 27." },
    { n: 14, room: "constitution", photo: "declaration", sticker: "🧱",
      trick: "Easy to remember: the Declaration of Independence or the Articles of Confederation (the 'first draft' of our government) influenced the Constitution." },

    { n: 8, room: "declaration", photo: "declaration", sticker: "💌🇬🇧",
      trick: "Think of a breakup letter to King George of Britain: 'We are free from you, and by the way, all people are created equal.'" },
    { n: 9, room: "declaration", photo: "independencehall", sticker: "📢",
      trick: "To DECLARE is to announce. The Declaration of Independence announces: 'We are independent!'" },
    { n: 10, room: "declaration", need: 2, photo: "libertybell", sticker: "⚖️🕊️",
      trick: "You need two. Remember E and L: Equality and Liberty. Everyone is equal and everyone is free." },
    { n: 11, room: "declaration", photo: "declaration", sticker: "❤️🕊️😀",
      trick: "Three wishes in the Declaration: ❤️ Life, 🕊️ Liberty and 😀 the pursuit of Happiness." },
  ],
};
