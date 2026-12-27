// ALL your personal details live here.
// Fill in a `value` and it replaces the dotted [placeholder] everywhere it is used.
// Leave `value` as "" to keep the placeholder showing.

const f = (label) => ({ label, value: "" });

export const content = {
  // Page 1: birth
  birthYear: f("year"),
  dob: f("date of birth"),
  birthplace: f("city / hospital"),
  birthDetails: f("who was there, what the weather was like, any dramatic details"),
  temperament: f("loud / calm / suspiciously alert"),
  firstWords: f("first words"),
  earlyStory: f("a story from his earliest years"),

  // Page 2: schooling
  firstSchool: f("first school"),
  teacherNotes: f("what they noticed"),
  favSubject: f("subject"),
  leastSubject: f("subject"),
  classFrom: f("class"),
  classTo: f("class"),
  nextSchool: f("next school"),
  teacherQuote: f("teacher quote"),
  mathsRemark: f("remark"),
  scienceRemark: f("remark"),
  conductRemark: f("remark"),
  localNews1: f("a real local news item from your area"),

  // Page 3: college
  campusStory: f("a campus story, club or friend"),
  campusNotice: f("a campus notice or club event"),

  // Page 4: hobbies and languages
  aquaStory: f("your tank, your best scape, how it started"),
  mushroomStory: f("what you have grown, how it went"),
  trekStory: f("favourite trek, highest point, worst weather"),
  lang1: f("language"),
  lang1Level: f("fluency"),
  lang2: f("language"),
  lang2Level: f("fluency"),
  lang3: f("language"),
  lang3Level: f("fluency"),

  // Page 5: confessions
  confWhen: f("when it happened"),
  confWhy: f("why he was chasing the dog"),
  confReaction: f("the reaction"),
  confTitle2: f("Headline"),
  confStory2: f("The full story, with names changed to protect the guilty"),
  confDenial: f("his denial"),

  // Page 6: letters
  letter1: f("a friend's message about him"),
  letter1From: f("friend"),
  letter2: f("a family member's message"),
  letter2From: f("relative"),
  trainChance: f("percent"),
  horoscope: f("a prediction about Yashas"),

  // Page 10: classifieds and contact
  personalAd: f("a classified ad about yourself"),
  nextIssue: f("a teaser for the next issue"),
  email: f("your email"),
  linkedin: f("your profile"),
};

// Photos: put image files in /public/photos and write the filename here.
// Empty string keeps the hatched placeholder. Photos turn greyscale automatically.
export const photos = {
  baby: "toddler.png",
  walker: "walker.png",
  group: "group.png",
  confession: "crying.png",
  embarrassing: "balloons.png",
  school: "schoolgroup.png",
  campus: "staffroom.png",
  hobby: "aquascape.png",
  dog: "dog.png",
  mindbridge: "team.png",
  weed: "brain.png",
};

export const links = {
  github: "https://github.com/Elephantbeater69",
  mindbridge: "https://github.com/Elephantbeater69/MindBridge",
};
