// Official question text and answers come from data/uscis-2025-questions.json (matched by number n).
// Pictures, stickers and tricks here are our own study aids.
export default {
  id: "govt2",
  title: "Government Up Close",
  emoji: "🏛️",
  layout: "path",
  intro: "Lesson 1 gave you the three branches. Now the details: how Congress is chosen, the President's team, the courts, and who does what: federal or state.",
  rooms: [
    { id: "congress", name: "Congress up close", job: "Who elects them, who they speak for", photo: "senatechamber", color: "#2F6FE0", emoji: "✍️" },
    { id: "president", name: "The President's team", job: "Terms, Cabinet and the Electoral College", photo: "cabinet", color: "#E0502F", emoji: "🖋️" },
    { id: "courts", name: "The courts", job: "What judges do", photo: "supremecourt", color: "#1E9E5A", emoji: "⚖️" },
    { id: "federal", name: "Federal vs. state", job: "Powers split between Washington and the states", photo: "statecapitol", color: "#8A5A2B", emoji: "🗺️" },
  ],
  questions: [
    { n: 32, room: "congress", photo: "statecapitol", sticker: "🗳️",
      trick: "The voters of each state elect their own senators." },
    { n: 33, room: "congress", photo: "capitol", sticker: "🏘️",
      trick: "A representative speaks for one congressional district, a smaller piece of a state." },
    { n: 34, room: "congress", photo: "voting", sticker: "🗳️🏘️",
      trick: "The voters in each district elect their own representative." },

    { n: 46, room: "president", photo: "whitehouse", sticker: "🧩",
      trick: "The executive branch: the President, the Cabinet, and the federal departments and agencies." },
    { n: 47, room: "president", photo: "cabinet", sticker: "🪑💬",
      trick: "The Cabinet is a group of top department heads who advise the President." },
    { n: 48, room: "president", need: 2, photo: "cabinet", sticker: "👔👔",
      trick: "Name two. Easy ones: the Attorney General and any “Secretary of” (State, Treasury, Education…)." },
    { n: 49, room: "president", photo: "electoralmap", sticker: "🎓🗳️",
      trick: "Electors from each state cast the votes that officially choose the President." },


    { n: 58, room: "federal", photo: "money", sticker: "💵🪖",
      trick: "Federal-only powers are national ones: print money, mint coins, declare war, create an army, make treaties." },
    { n: 59, room: "federal", photo: "statecapitol", sticker: "🚒🏫",
      trick: "State powers are local ones: schools, police, fire departments, driver's licenses." },
    { n: 60, room: "federal", photo: "billofrights", sticker: "🔟",
      trick: "The 10th Amendment: powers not given to the federal government belong to the states or the people." },
  ],
};
