// Official question text and answers come from data/uscis-2025-questions.json (matched by number n).
// Pictures, stickers and tricks here are our own study aids.
export default {
  id: "rights",
  title: "Rights & Responsibilities",
  emoji: "🗳️",
  layout: "path",
  intro: "What citizens can do, what everyone living here can do, and what new citizens promise.",
  rooms: [
    { id: "vote", name: "Voting & becoming a citizen", job: "Who can vote and how people become citizens", photo: "voting", color: "#2F6FE0", emoji: "🗳️" },
    { id: "rights", name: "Your rights", job: "Rights of everyone living in the United States", photo: "speech", color: "#E0502F", emoji: "🗣️" },
    { id: "promises", name: "Pledge & Oath", job: "What we promise to the country", photo: "oath", color: "#1E9E5A", emoji: "✋" },
    { id: "serve", name: "Serving the country", job: "Taxes, the draft and getting involved", photo: "taxform", color: "#8A5A2B", emoji: "🤝" },
  ],
  questions: [
    { n: 63, room: "vote", photo: "suffrage", sticker: "1️⃣8️⃣",
      trick: "Four amendments widened voting: 15th (any race), 19th (women), 24th (no poll tax), 26th (age 18). Describe one." },
    { n: 64, room: "vote", photo: "voting", sticker: "🗳️🏛️🧑‍⚖️",
      trick: "Only U.S. citizens can vote in federal elections, run for federal office, and serve on a jury." },
    { n: 68, room: "vote", photo: "statueofliberty", sticker: "🚪🚪🚪",
      trick: "Three ways: be born here, naturalize, or get it through your parents." },

    { n: 65, room: "rights", need: 3, photo: "speech", sticker: "🗣️🤝🙏",
      trick: "Name three. For example: freedom of speech, of assembly, and of religion." },

    { n: 66, room: "promises", star: true, photo: "pledge", sticker: "🖐️🇺🇸",
      trick: "We pledge loyalty to the flag and to the United States." },
    { n: 67, room: "promises", need: 2, photo: "oath", sticker: "✋📜",
      trick: "Name two. For example: give up loyalty to other countries, defend the Constitution, obey the laws." },

    { n: 69, room: "serve", need: 2, photo: "speech", sticker: "🙋",
      trick: "Name two. For example: vote, join a community group, run for office." },
    { n: 70, room: "serve", photo: "voting", sticker: "🗳️",
      trick: "The easiest to say: vote." },
    { n: 71, room: "serve", photo: "taxform", sticker: "🧾",
      trick: "Taxes pay for government services, and paying them is required by law." },
    { n: 72, room: "serve", photo: "draft", sticker: "📝",
      trick: "Men 18 to 25 must register. It is required by law, and it keeps a draft fair." },
  ],
};
