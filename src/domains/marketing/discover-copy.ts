export const ABOUT_BODY = {
  h1: "Bustan helps children leave the screen for a real activity",
  published: "2026-08-19",
  lead: "Bustan is a local-first garden for Muslim families. A child sees a short illustrated practice, then does the same idea with real objects at home. The garden grows from completed missions. There are no ads, streaks, or public child profiles.",
  who: "It is for parents of children about ages 3–8 who want a calmer alternative to another cartoon. It does not replace school, a mosque class, or family teaching.",
  privacy:
    "A parent space lives on this device. Progress is stored in the browser, not on a Bustan server. Child Mode is not meant to be indexed or shared as a public profile.",
  islam:
    "Some activities include a short, reviewed Islamic note and, when present, a cited translation. Bustan does not generate rulings with AI. Draft religious wording follows the in-app review workflow. If a line is still draft, it is not shown as approved scripture.",
  safety:
    "Every activity carries safety level, supervision, and material warnings. An adult still judges the room, the tools, and the child’s energy.",
  correction:
    "If a safety note or a cited line is wrong, correct it in the product and treat the public page as a parent summary, not a fatwa or a medical guide.",
};

export const GUIDE_BODIES: Record<
  string,
  { h1: string; published: string; sections: { h2: string; p: string }[] }
> = {
  "screen-free-muslim-kids": {
    h1: "Screen-free activities for Muslim kids",
    published: "2026-08-19",
    sections: [
      {
        h2: "What “screen-free” means here",
        p: "Bustan uses a few minutes of pictures so a young child knows the next verb: tap soil, find the biggest, hold a plank. The product is not a video library. The aim is that the child stands up and does the thing.",
      },
      {
        h2: "Start with one swap",
        p: "Pick one cartoon block. Offer one mission instead. Grow a Bean, Cloud Watch, or Prepare the Table are enough for a first week. Do not stack five new habits on the same afternoon.",
      },
      {
        h2: "Indoor and outdoor",
        p: "Indoor missions use a cup, cardboard, or the dinner table. Outdoor ones ask for a safe patch of sky or a short walk. If the weather is harsh, choose the indoor list. The point is real materials, not a perfect nature trip.",
      },
      {
        h2: "What not to do",
        p: "Do not hide the phone and hope boredom becomes virtue. Sit nearby for the first try. Keep safety notes. If the child is tired, stop. A short finished mission is better than a long fight.",
      },
    ],
  },
  "islamic-character-for-kids": {
    h1: "Islamic character as something a child can do",
    published: "2026-08-19",
    sections: [
      {
        h2: "Acts before slogans",
        p: "Kindness Jar and Prepare the Table treat character as a visible act: a note in a jar, a spoon on a placemat. Bustan does not award points for akhlaq. The family names the act in ordinary words.",
      },
      {
        h2: "Sources stay modest",
        p: "When an activity shows a Qur’an line, it is cited and marked approved in the catalog. This site does not invent extra verses or hadith for SEO. It does not answer fiqh questions.",
      },
      {
        h2: "Sabr and gratitude without a lecture",
        p: "Waiting for a bean to sprout is a concrete picture of patience. Saying thank you after a meal is gratitude with a plate in hand. Use those moments. Skip a long speech if the child is done.",
      },
    ],
  },
  "replacing-cartoons-with-real-play": {
    h1: "Replace one cartoon with one real play",
    published: "2026-08-19",
    sections: [
      {
        h2: "The swap is small on purpose",
        p: "Parents often look for a whole new lifestyle. Bustan only asks for one exchange: the time of one episode becomes the time of one mission, including the minutes away from the device.",
      },
      {
        h2: "Three swaps that work",
        p: "Grow a Bean if you want a living thing to check tomorrow. Cloud Watch if you can sit outside safely. Prepare the Table if dinner is already happening. Each one is a real Bustan activity, not a generic listicle filler.",
      },
      {
        h2: "When the child asks for “just one more”",
        p: "The away screen is the product’s honest moment: go do it. If you need the phone later, that is a parent choice. Do not open another video “as a reward” for finishing if you can help it.",
      },
    ],
  },
};

export const RAMADAN_BODY = {
  h1: "Ramadan with children, without more screen",
  published: "2026-08-19",
  lead: "Ramadan already changes the house. Bustan does not add a second entertainment feed. It offers short missions a family can finish between meals, rest, and prayer times you already keep.",
  notFiqh:
    "This is not a guide to fasting ages, prayer, or medical advice. Ask people you trust for those questions.",
  evenings:
    "A useful evening is one kind act, one helping job, or five minutes of sky. Then the device stays down.",
};

export const RAMADAN_ACTIVITIES_BODY = {
  h1: "Ramadan family missions you can actually do",
  published: "2026-08-19",
  lead: "These are existing Bustan activities, not a new seasonal mini-game. Use them when they fit the energy in the room.",
};

export const CATEGORY_BODY: Record<string, { h1: string; lead: string; advice: string }> =
  {
    think: {
      h1: "Thinking activities",
      lead: "Comparing size, matching, and noticing shadows are thinking skills a child can take to the kitchen and the garden.",
      advice: "Ask “which is bigger?” once, then wait. Do not turn it into a quiz show.",
    },
    build: {
      h1: "Building activities",
      lead: "Cardboard bridges and simple tests let a child see cause and effect without a kit of branded parts.",
      advice: "Let the first try fail. Ask what they would change before you rebuild it.",
    },
    grow: {
      h1: "Growing and nature",
      lead: "A bean in a cup or a look at real clouds is enough nature for a weekday. You do not need a nature reserve.",
      advice:
        "Put the cup where the child can see it. Outdoor time needs a safe sitting place.",
    },
    create: {
      h1: "Making and drawing",
      lead: "A thankful drawing or a tiny book is a making time with an end. It is not an infinite craft feed.",
      advice: "Stop when the page is full. Display one thing on the fridge, not twenty.",
    },
    move: {
      h1: "Movement at home",
      lead: "Jump, crawl, and walk a short path. Pictures show the order; the floor is the mission.",
      advice: "Clear glass and sharp corners. One path is enough. No furniture jumping.",
    },
    character: {
      h1: "Character and helping",
      lead: "Kindness and table help are family work. Bustan only offers a short rehearsal and a reminder to do the real act.",
      advice:
        "Name the act. Skip scores. Keep Islamic notes as they appear in the reviewed activity, not as extra sermons.",
    },
  };

export const AGE_BODY = {
  "age-3-5": {
    h1: "Activities for ages 3–5",
    lead: "Little explorers need large pictures, one verb, and an adult who can reach the cup or the lamp. Sessions stay short.",
    advice: "If they wander, finish the current step and stop. Tomorrow is another try.",
  },
  "age-6-8": {
    h1: "Activities for ages 6–8",
    lead: "Growing explorers can measure, tape a thicker fold, or help set the table with less hovering, still with safety rules.",
    advice:
      "Offer the next harder material only after a success. Keep the screen chapter short.",
  },
};

export const CATALOG_BODY = {
  h1: "Real-world activities for children",
  lead: "These public pages explain a handful of Bustan missions in full: who they are for, what you need, and how to stay safe. They are parent reading, not Child Mode.",
};

export const RELATED_LABELS = {
  moreNature: "More nature and growing activities",
  moreScreenFree: "Screen-free activities for Muslim kids",
  moreLittle: "Activities for ages 3–5",
  moreGrowing: "Activities for ages 6–8",
  tryInBustan: "Try this in Bustan",
  startFamily: "Start your family on this device",
};
