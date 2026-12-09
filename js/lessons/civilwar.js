// Official question text and answers come from data/uscis-2025-questions.json (matched by number n).
// Pictures, stickers and tricks here are our own study aids.
export default {
  id: "civilwar",
  title: "The 1800s: Growth & Civil War",
  emoji: "🎩",
  layout: "path",
  intro: "A country that doubled in size, split in a war over slavery, and then widened who counts: the 1800s in three stops.",
  rooms: [
    { id: "grow", name: "Growing & wars", job: "The Louisiana Purchase and early wars", photo: "louisiana", color: "#8A5A2B", emoji: "🗺️" },
    { id: "war", name: "The Civil War", job: "North against South, and Lincoln", photo: "gettysburg", color: "#2F6FE0", emoji: "🎩" },
    { id: "after", name: "Rights after the war", job: "Citizenship, voting and women's rights", photo: "reconstruction", color: "#E0502F", emoji: "🗳️" },
  ],
  questions: [
    { n: 90, room: "grow", photo: "louisiana", sticker: "🗺️2️⃣✖️",
      trick: "In 1803 Jefferson bought Louisiana from France. The country suddenly became twice as big." },
    { n: 91, room: "grow", photo: "louisiana", sticker: "1️⃣8️⃣1️⃣2️⃣",
      trick: "The easiest to say: the War of 1812 (named after its year), or the Civil War." },

    { n: 92, room: "war", photo: "gettysburg", sticker: "⚔️🏘️",
      trick: "CIVIL means fighting among citizens of the same country: the North against the South." },
    { n: 93, room: "war", photo: "gettysburg", sticker: "📜",
      trick: "Easiest to say: the Emancipation Proclamation, or the Battle of Gettysburg." },
    { n: 94, room: "war", star: true, photo: "lincoln", sticker: "🎩🪙",
      trick: "Lincoln is on the penny and the $5 bill. He freed the slaves and saved the Union." },
    { n: 95, room: "war", photo: "emancipation", sticker: "🔓",
      trick: "EMANCIPATE means set free. The Emancipation Proclamation freed the slaves in the Confederate states." },
    { n: 96, room: "war", photo: "gettysburg", sticker: "⛓️➡️🔓",
      trick: "Slavery ended because of the Civil War. The war ended it, and the 13th Amendment made it final." },

    { n: 97, room: "after", photo: "reconstruction", sticker: "1️⃣4️⃣",
      trick: "The 14th Amendment says: if you are born or naturalized here, you are a citizen. 14 means citizenship." },
    { n: 98, room: "after", photo: "reconstruction", sticker: "1️⃣5️⃣",
      trick: "The 15th Amendment, 1870: just after the Civil War (1865), men of every race got the right to vote." },
    { n: 99, room: "after", photo: "susanbanthony", sticker: "👩‍🦳🪙",
      trick: "Say 'Susan B. Anthony.' She was on a U.S. dollar coin. Others: Elizabeth Cady Stanton, Sojourner Truth, Harriet Tubman." },
  ],
};
