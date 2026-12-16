// Official question text comes from data/uscis-2025-questions.json (matched by number n).
// The ANSWERS to these eight questions are not fixed: they come from data/officials.json and from what the
// person saves on the lesson page (see js/officials.js).
export default {
  id: "officials",
  title: "Your Leaders & Your State",
  emoji: "📍",
  layout: "path",
  intro: "The last eight questions have answers that depend on who is in office or where you live. Set up your state once, and the app answers for you.",
  setup: true,
  rooms: [
    { id: "washington", name: "Leaders in Washington", job: "President, Vice President, Speaker and Chief Justice", photo: "whitehouse", color: "#2F6FE0", emoji: "🏛️" },
    { id: "yours", name: "Your state & district", job: "Your senators, representative, governor and capital", photo: "statecapitol", color: "#1E9E5A", emoji: "📍" },
  ],
  questions: [
    { n: 38, room: "washington", photo: "whitehouse", sticker: "🏠⚪",
      trick: "The President lives and works in the White House." },
    { n: 39, room: "washington", photo: "oval", sticker: "➕",
      trick: "The Vice President takes over if the President can't serve." },
    { n: 30, room: "washington", photo: "house", sticker: "📣",
      trick: "The Speaker is the leader of the House of Representatives." },
    { n: 57, room: "washington", photo: "supremecourt", sticker: "👨‍⚖️",
      trick: "The Chief Justice leads the Supreme Court." },

    { n: 61, room: "yours", photo: "statecapitol", sticker: "🧑‍💼",
      trick: "The governor is the head of your state's government." },
    { n: 62, room: "yours", photo: "statecapitol", sticker: "🏛️",
      trick: "The capital is the city where your state government meets." },
    { n: 23, room: "yours", photo: "senatechamber", sticker: "👟👟",
      trick: "Each state has two senators. Say either one." },
    { n: 29, room: "yours", photo: "house", sticker: "🏘️",
      trick: "You have one representative for your district. Look yours up at house.gov." },
  ],
};
