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
      trick: "The President lives in the White House. Say the name shown here. You need the person in office on the day of your interview." },
    { n: 39, room: "washington", photo: "oval", sticker: "➕",
      trick: "VICE means 'in place of.' The Vice President is the President's backup." },
    { n: 30, room: "washington", photo: "house", sticker: "📣",
      trick: "The Speaker SPEAKS for the House and runs it, like the class monitor." },
    { n: 57, room: "washington", photo: "supremecourt", sticker: "👨‍⚖️",
      trick: "The Chief Justice is the chief (the head) of the nine Supreme Court justices." },

    { n: 61, room: "yours", photo: "statecapitol", sticker: "🧑‍💼",
      trick: "The governor is the boss of your state, like a President for your state." },
    { n: 62, room: "yours", photo: "statecapitol", sticker: "🏛️",
      trick: "The state capital is the city where the state's capitol building stands, with the dome and the lawmakers." },
    { n: 23, room: "yours", photo: "senatechamber", sticker: "👟👟",
      trick: "Senators come in pairs, two per state. You only need to say ONE of your state's two." },
    { n: 29, room: "yours", photo: "house", sticker: "🏘️",
      trick: "Your representative speaks for your district. Look yours up once at house.gov and save it here." },
  ],
};
