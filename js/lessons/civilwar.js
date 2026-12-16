// Official question text and answers come from data/uscis-2025-questions.json (matched by number n).
// Pictures, stickers and tricks here are our own study aids.
export default {
  id: "civilwar",
  title: "The 1800s: Growth & Civil War",
  emoji: "🎩",
  layout: "path",
  intro: "A country that doubled in size, split in a war over slavery, and then widened who counts: the 1800s in order.",
  rooms: [
    { id: "grow", name: "Growing & wars", job: "The Louisiana Purchase and early wars", photo: "louisiana", color: "#8A5A2B", emoji: "🗺️" },
    { id: "war", name: "The Civil War", job: "North against South, and Lincoln", photo: "gettysburg", color: "#2F6FE0", emoji: "🎩" },
    { id: "after", name: "Rights after the war", job: "Citizenship, voting and women's rights", photo: "reconstruction", color: "#E0502F", emoji: "🗳️" },
  ],
  questions: [
    { n: 90, room: "grow", photo: "louisiana", sticker: "🗺️2️⃣✖️",
      trick: "The Louisiana Territory (the Louisiana Purchase, 1803). It doubled the size of the country." },
    { n: 91, room: "grow", photo: "louisiana", sticker: "1️⃣8️⃣1️⃣2️⃣",
      trick: "Name one: War of 1812, Mexican-American War, Civil War or Spanish-American War." },

    { n: 92, room: "war", photo: "emancipation", sticker: "⚔️🏘️",
      trick: "The Civil War: the North (the Union) against the South (the Confederacy)." },
    { n: 93, room: "war", photo: "gettysburg", sticker: "📜",
      trick: "The easiest: the Emancipation Proclamation or the Battle of Gettysburg." },
    { n: 94, room: "war", star: true, photo: "lincoln", sticker: "🎩🪙",
      trick: "Name one. For example: freed the slaves, saved the Union, led the country during the Civil War." },
    { n: 95, room: "war", photo: "emancipation", sticker: "🔓",
      trick: "It freed the slaves in the Confederate states." },
    { n: 96, room: "war", photo: "lincoln", sticker: "⛓️➡️🔓",
      trick: "The Civil War ended slavery. The 13th Amendment made it final." },

    { n: 97, room: "after", photo: "reconstruction", sticker: "1️⃣4️⃣",
      trick: "The 14th Amendment: everyone born or naturalized here is a citizen." },
    { n: 98, room: "after", photo: "reconstruction", sticker: "1️⃣5️⃣",
      trick: "The 15th Amendment (1870), after the Civil War: men of all races could vote." },
    { n: 99, room: "after", photo: "susanbanthony", sticker: "👩‍🦳🪙",
      trick: "Name one: Susan B. Anthony, Elizabeth Cady Stanton, Sojourner Truth or Harriet Tubman." },
  ],
};
