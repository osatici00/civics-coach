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
      trick: "Voting grew step by step: any race (15th), women (19th), no poll tax (24th), age 18 (26th). Easiest to say: 'Citizens 18 and older can vote.'" },
    { n: 64, room: "vote", photo: "voting", sticker: "🗳️🏛️🧑‍⚖️",
      trick: "Only citizens get the three big jobs: vote, run for federal office, and serve on a jury. It is the citizen's power pack." },
    { n: 68, room: "vote", photo: "statueofliberty", sticker: "🚪🚪🚪",
      trick: "Three doors to citizenship: be BORN here, NATURALIZE (that is you!), or DERIVE it through your parents." },

    { n: 65, room: "rights", need: 3, photo: "speech", sticker: "🗣️🤝🙏",
      trick: "You need three. Speak, meet, pray: freedom of speech, freedom of assembly, freedom of religion." },

    { n: 66, room: "promises", star: true, photo: "pledge", sticker: "🖐️🇺🇸",
      trick: "Hand on heart, eyes on the flag: you pledge loyalty to the flag and to the country it stands for." },
    { n: 67, room: "promises", need: 2, photo: "oath", sticker: "✋📜",
      trick: "You need two. Drop, Defend, Obey: DROP your old loyalty to other countries, DEFEND the Constitution, OBEY the laws." },

    { n: 69, room: "serve", need: 2, photo: "speech", sticker: "🙋",
      trick: "You need two. Civic participation means getting involved. Easiest: vote, and join a community group." },
    { n: 70, room: "serve", photo: "voting", sticker: "🗳️",
      trick: "Vote is the first answer on the list and the easiest to remember." },
    { n: 71, room: "serve", photo: "taxform", sticker: "🧾",
      trick: "Taxes are the country's membership fee: they pay for roads, schools and the army. It is required by law (16th Amendment)." },
    { n: 72, room: "serve", photo: "draft", sticker: "📝",
      trick: "Men 18 to 25 REGISTER. Why? It is required by law, it is a civic duty and it keeps the draft fair." },
  ],
};
