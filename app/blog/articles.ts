export const blogName = "MedMoods Insights";
export const blogDescription =
  "Practical guides for tracking, reflecting on, and talking about your medication experiences.";

export type Article = {
  slug: string;
  image?: string;
  imageAlt?: string;
  publishedAt?: string;
  updatedAt?: string;
  title: string;
  description: string;
  category: string;
  sections: { heading: string; paragraphs: string[] }[];
  source: { label: string; href: string };
};

export const articles: Article[] = [
  {
    slug: "how-to-track-medication-side-effects",
    title: "How to Track Medication Side Effects",
    description: "A simple way to record what you notice, when it happens, and how it affects your day.",
    category: "Side effects",
    sections: [
      {
        heading: "Start with what you noticed",
        paragraphs: [
          "Use your own words. A note like ‘felt too tired to finish my afternoon errands’ gives you more to work with later than a note that only says ‘tired.’ Record when you first noticed it and how long it lasted. If you aren’t sure of the timing, write ‘around lunchtime’ or leave it blank.",
          "Keep the name and strength from the medication label with the entry. If you remember when you took it, record that time separately from when you noticed the change. Even a short entry can help you reconstruct the day later.",
        ],
      },
      {
        heading: "Keep the notes easy to compare",
        paragraphs: [
          "Use the same few fields each time: date, what you noticed, how long it lasted, and what it interrupted. If the same thing happens again, add a new entry with the new date. You can also record a day when you felt better or when the symptom did not recur.",
          "Changes can overlap. If something else changed that day, like your sleep schedule or another medication, record it separately. A timeline gives your clinician context for interpreting what happened.",
        ],
      },
      {
        heading: "Turn your notes into one clear question",
        paragraphs: [
          "Before contacting your clinician or pharmacist, find the first entry and one recent example. Try: ‘I first noticed this on Tuesday. It’s happened on three afternoons since then and made it hard to finish work. What would you like me to keep track of?’",
        ],
      },
    ],
    source: { label: "MedlinePlus · Taking multiple medicines safely", href: "https://medlineplus.gov/ency/patientinstructions/000883.htm" },
  },
  {
    slug: "how-to-start-a-medication-journal",
    title: "How to Start a Medication Journal: A Complete Guide",
    description: "Set up a journal you can keep up with, even on days when you only have a minute.",
    category: "Medication tracking",
    sections: [
      {
        heading: "Make one list you can find again",
        paragraphs: [
          "Start with the medications and supplements you currently use. Copy each name and strength from the label, and write down the schedule you were given. Include over-the-counter products and supplements so the list reflects what you actually use.",
          "A notebook, a notes app, or a medication tracker can all work. Choose a place you can reach easily and feel comfortable keeping personal information.",
        ],
      },
      {
        heading: "Use the same entry format each time",
        paragraphs: [
          "Start each entry with the date. Add a line about what you noticed and, if useful, one detail about when it happened. For example: ‘Thursday, 2 p.m. Felt more alert during my afternoon meeting. Slept seven hours last night.’",
          "Leave room for positive changes and days that felt ordinary. If you miss a day, pick up with the next dated entry. A few observations you’ve written down accurately are enough to bring to a conversation.",
        ],
      },
      {
        heading: "Keep a short list of questions",
        paragraphs: [
          "When a note raises a question, put it in a separate list. Before a visit, pick the two or three things you most want to discuss and bring the dated entries that help explain them. Keep a place to record what your clinician asks you to follow up on.",
        ],
      },
    ],
    source: { label: "National Institute on Aging · What to tell your doctor", href: "https://www.nia.nih.gov/health/what-do-i-need-tell-doctor" },
  },
  {
    slug: "prepare-for-a-medication-review-appointment",
    title: "How to Prepare for a Medication Review Appointment",
    description: "Organize your medication list, recent observations, and questions before your visit.",
    category: "Doctor visits",
    sections: [
      {
        heading: "Bring an up-to-date medication list",
        paragraphs: [
          "Make a list of your current prescription medicines, over-the-counter medicines, vitamins, and supplements. Include the name and strength, and note how often you actually take each one. If you’re unsure of the label details, bring the container or a readable photo to the appointment.",
          "Write down recent changes and approximate dates in a separate section so they’re easy to spot. If different clinicians prescribe your medicines, note who prescribed what when you know.",
        ],
      },
      {
        heading: "Choose two or three things to discuss first",
        paragraphs: [
          "Look back through your notes for changes that matter to you. Bring a specific example of what improved or what became harder, and add the approximate date you first noticed it. Put your most important question at the top of your list.",
          "You might ask: ‘What should I keep track of before we talk again?’ or ‘Who should I contact if I have a question after this visit?’ Write the questions in your own words so they’re easy to ask.",
        ],
      },
      {
        heading: "Save the follow-up details in one place",
        paragraphs: [
          "Before you leave, check that you understand what your clinician wants you to do next, when to follow up, and whom to contact with questions. Record those details somewhere you can find again, alongside the date of the visit.",
        ],
      },
    ],
    source: { label: "National Institute on Aging · How to prepare for a doctor’s appointment", href: "https://www.nia.nih.gov/health/medical-care-and-appointments/how-prepare-doctors-appointment" },
  },
];

const fdaList = { label: "FDA · Create and keep a medication list", href: "https://www.fda.gov/consumers/consumer-updates/create-and-keep-medication-list-your-health" };
const fdaEffects = { label: "FDA · Finding and learning about side effects", href: "https://www.fda.gov/drugs/find-information-about-drug/finding-and-learning-about-side-effects-adverse-reactions" };
const niaVisit = { label: "National Institute on Aging · How to prepare for a doctor’s appointment", href: "https://www.nia.nih.gov/health/medical-care-and-appointments/how-prepare-doctors-appointment" };
const takingMedicines = { label: "MedlinePlus · Taking multiple medicines safely", href: "https://medlineplus.gov/ency/patientinstructions/000883.htm" };

articles.push(
  {
    slug: "what-to-record-when-starting-a-new-medication", title: "What to Record When Starting a New Medication",
    description: "Make a short starting note, then capture changes in a format you can share at a follow-up.", category: "Medication tracking",
    source: fdaEffects,
    sections: [
      { heading: "Make a starting note", paragraphs: ["Record the name and strength from the label, the date you started, and the directions you were given. Write down who you can contact with questions. If you’re unsure about a label or direction, ask your pharmacist or clinician to clarify it.", "Add a sentence about what daily life was like around the time you started. You might note the part of your routine you wanted to discuss at your next visit, such as sleep, appetite, or getting through an afternoon at work."] },
      { heading: "Use an entry you can make in under a minute", paragraphs: ["Start with the date, what you actually noticed, and when it happened. If you remember when you took the medication, record that separately. A fictional example: ‘Wednesday, mid-afternoon. Felt sleepy during a meeting. Took the medication around breakfast.’", "Record positive changes and ordinary days too. If your routine changed, add a separate line with the context. Keep uncertainties in the entry so your record reflects what you actually know."] },
      { heading: "Bring one observation and one question", paragraphs: ["Before a follow-up, choose a recent entry and one earlier example. Write one question you can ask out loud, such as ‘What would you like me to keep tracking before we meet again?’"] },
    ],
  },
  {
    slug: "how-to-keep-track-of-multiple-medications", title: "How to Keep Track of Multiple Medications",
    description: "Build a single medication list with a clear place for changes, refills, and questions.", category: "Medication tracking",
    source: fdaList,
    sections: [
      { heading: "Give each medication one row", paragraphs: ["Copy the exact name and strength from each label. For each row, record how often you take it and which clinician prescribed it, if applicable. Include over-the-counter products and supplements. If a label is confusing, put it on your questions list.", "Keep one editable version of the list and date any copy you share. A clear date lets you tell whether a printed copy or an old message reflects the current list."] },
      { heading: "Keep changes and refill details separate", paragraphs: ["Use a second section for changes, including the date and what you were told. If a medication is no longer current, move its row to a past section so you can still find the history when asked.", "Use a small checklist for administrative items such as contacting a pharmacy, picking up a refill, or confirming which prescriber to call. Keep these tasks separate from the dose directions."] },
      { heading: "Review the list before an appointment", paragraphs: ["Compare your list against the containers or pharmacy records you have. Make a short note about anything you can’t reconcile and ask your pharmacist or clinician to review it."] },
    ],
  },
  {
    slug: "how-to-describe-medication-side-effects-to-your-doctor", title: "How to Describe Medication Side Effects to Your Doctor",
    description: "Turn scattered observations into a short, specific explanation for your next conversation.", category: "Side effects",
    source: fdaEffects,
    sections: [
      { heading: "Start with a description someone else can picture", paragraphs: ["Name what happened in everyday language and give one example of what it affected. ‘I had to stop reading after ten minutes’ gives more detail than ‘I felt off.’ Add when you first noticed it and whether it is recurring.", "Have the medication name and strength handy. If you’re unsure whether the medication and the symptom are connected, say so plainly."] },
      { heading: "Organize timing before the call or visit", paragraphs: ["Choose one early example and one recent example. For each, write down when it happened, how long it lasted, and which details you’re unsure about. If other changes happened around the same time, make a separate note.", "A fictional opener: ‘I first noticed this on Tuesday, and it happened again Thursday. Both times I needed to step away from work for about twenty minutes. Can we talk through what you’d like me to record?’"] },
      { heading: "Write down the next point of contact", paragraphs: ["Before ending the conversation, ask whom to call if the issue recurs and when they would like to hear from you. Add those instructions to your notes."] },
    ],
  },
  {
    slug: "how-to-track-your-mood-while-taking-medication", title: "How to Track Your Mood While Taking Medication",
    description: "Build a simple check-in around how you felt and what was happening that day.", category: "Mood tracking",
    source: { label: "National Institute of Mental Health · Mental health medications", href: "https://www.nimh.nih.gov/health/topics/mental-health-medications" },
    sections: [
      { heading: "Pick a repeatable check-in", paragraphs: ["Choose a moment you already tend to pause, such as after dinner. Record the date and choose a word or rating that feels right to you. Pair it with a short note only when there’s something worth remembering.", "Use the same scale if you want to look back across several days. For example, choose one word on a five-point scale and include a sentence about how it showed up in your day."] },
      { heading: "Leave space for context", paragraphs: ["Note major changes in your routine on a separate line. That might include a travel day, a busy schedule, poor sleep, or a medication change already discussed with your clinician.", "If you miss a check-in, leave a gap. When you review the journal, look for observations you can point to by date and avoid filling in how you think you might have felt."] },
      { heading: "Choose what to bring to a conversation", paragraphs: ["Pick two examples that capture what you want to discuss. You can show your clinician the dates, the notes, and what else was happening around the same time."] },
    ],
  },
  {
    slug: "medication-tracking-apps-features-that-matter", title: "Medication Tracking Apps: Features That Matter",
    description: "A practical checklist for choosing a tool that fits your routine and privacy preferences.", category: "Medication tracking",
    source: fdaList,
    sections: [
      { heading: "Start with the job you need the app to do", paragraphs: ["Name the one task you want to make easier, such as keeping your list current or finding your notes before an appointment. Try that task on the device you actually use. Pay attention to how easy it is to correct an entry and find it again.", "If reminders matter, check which reminder types are available on your device and whether they’re included with your plan. If sharing matters, try finding the export or sharing controls before you add personal information."] },
      { heading: "Check what a useful record contains", paragraphs: ["Look for room to record the medication name, strength, directions, and dates. Think about whether supplements and over-the-counter products fit the same workflow. A date on an export helps you know when the list was current.", "If an app offers label scanning, check that you can review and correct the result before it’s saved. Try the steps with fictional data first so you understand the workflow."] },
      { heading: "Read the privacy and account controls", paragraphs: ["Look for plain explanations of who can see entries, what happens when you share, and how to remove access or request deletion. Compare the free features and the terms shown at checkout before subscribing."] },
    ],
  },
  {
    slug: "how-to-create-a-personal-medication-timeline", title: "How to Create a Personal Medication Timeline",
    description: "Give medication changes and personal observations a clear order without relying on memory.", category: "Medication tracking",
    source: takingMedicines,
    sections: [
      { heading: "Separate events from observations", paragraphs: ["In one dated entry, write what changed, such as a medication start or a change confirmed with a clinician. In a separate entry, write what you noticed. Using separate notes makes it easier to explain which detail happened when.", "If you only remember the month, use the month. Add an exact day later if you can confirm it from a record."] },
      { heading: "Keep the timeline readable", paragraphs: ["Use short headings, such as ‘Started,’ ‘Changed,’ or ‘Noticed.’ Add the source of a change when it helps, such as a pharmacy label or visit note. Put long reflections in the journal and link them by date.", "Review one month at a time. Pick the few entries that explain why you started keeping track, what you’re seeing now, and what you want to ask next."] },
      { heading: "Turn the timeline into a visit summary", paragraphs: ["Write a one-sentence summary and bring the dated entries behind it. Keep your current medication list separate so it can be read quickly during the appointment."] },
    ],
  },
  {
    slug: "how-to-share-medication-experiences-anonymously", title: "How to Share Medication Experiences Anonymously",
    description: "Share what helped you describe an experience while keeping identifying details private.", category: "Community",
    source: { label: "MedMoods · Community Guidelines", href: "/community-guidelines" },
    sections: [
      { heading: "Decide what you want to share", paragraphs: ["Start with one observation you are comfortable discussing publicly. Use first-person language and say what happened in your situation. If the post includes a question, make it clear you’re inviting people to share their experiences.", "Keep detailed health history or information intended for a clinician in your private record. It can help to draft the post separately and read it once before publishing."] },
      { heading: "Check for details that could identify someone", paragraphs: ["Look for names, email addresses, clinic names, exact addresses, and work or school details. Check the background of any image before sharing it. A label or appointment slip can contain identifying details even when your name is absent from the post itself.", "On MedMoods, Community posts do not display the account holder’s name or email. The details you choose to type still appear in the post, so review them as part of publishing."] },
      { heading: "Keep replies focused on experience", paragraphs: ["Describe what you observed and ask open-ended questions. If someone offers treatment instructions, seek guidance from a licensed healthcare professional about your own care."] },
    ],
  },
);

const launchExercises = [
  [
    "Try a two-line observation log",
    [
      "Use one line for the medication and a second line for the observation. For example: ‘Medication A, usual morning amount, taken around 8. At 10:30, nausea made me leave my desk for fifteen minutes.’ An entry can say ‘time unknown’ or ‘duration uncertain.’ That makes clear which details come from memory and which you recorded at the time.",
      "If you’re describing several different symptoms, start a separate entry for each one. Then you can answer questions such as whether something happened more than once, or whether it happened at different times on different days. Bring the original notes if a brief summary would leave out something important."
    ]
  ],
  [
    "Copy this journal prompt",
    [
      "Write four short lines: ‘Date and time,’ ‘What I took or what changed,’ ‘What I noticed in my day,’ and ‘Question for my next visit.’ If you have an ordinary day, write ‘no new observation’ when that reflects your experience. Leave the entry blank for a day you didn’t check in.",
      "At the end of a week, read the entries once and mark one change you can describe clearly. Keep the journal private by default and make a shorter copy if you want to share it. The copy might contain two dates, one observation, and one question. The original can hold any details you want to keep to yourself."
    ]
  ],
  [
    "Prepare a one-page visit note",
    [
      "Divide the page into three parts: the current list, the changes you want to discuss, and your questions. Use the top of the page for the item you most want time to discuss. If you take any medicine only occasionally, note when you last used it if you can remember.",
      "If you tend to forget instructions after a visit, leave space for the plan in your own words. Check with the clinician that you understood it correctly. For a video or phone visit, place your list and the names of your pharmacy and usual prescribers within reach before joining. Ask how to share anything the clinic wants to review."
    ]
  ],
  [
    "Use the first week to establish a record",
    [
      "On the first day, keep the entry focused on information you can verify from your label or visit notes. On later days, add observations under those original details. If you discover that your first entry was incomplete, update the record with what you confirm and preserve anything that still needs an answer.",
      "When you review the week, use three questions: What did I notice for the first time? What happened again? Which observation most affected my routine? Write the answers in your own words. A dated summary makes it easier to describe your experience even if several weeks pass before the follow-up."
    ]
  ],
  [
    "Make a version you can share",
    [
      "Try these column names: medication or supplement, strength, current directions, usual time, and notes or questions. Put the date at the top. Keep appointment questions out of the directions column so the list stays easy to scan.",
      "If you keep a list on your phone and also carry a paper copy, choose one version as the one you update first. After a change, make a fresh copy or cross out the old date to avoid handing someone the wrong version. If a brand is unfamiliar, keep the label photo with your private notes and let your clinician or pharmacist confirm it."
    ]
  ],
  [
    "Use a short opening sentence",
    [
      "Try this pattern: ‘I noticed [what happened] on [date or approximate time]. It changed [part of my day]. I took [medication] around [time, if known]. What information would help you review this?’ You can use the sentence as the opening of a conversation, then offer your notes.",
      "If a question comes up between visits, have your medication list and contact information handy when you call. Ask which details matter for the next check-in and where your notes should go. A short record of the conversation, with the date and the person you spoke with, can help you follow the plan you were given."
    ]
  ],
  [
    "Review one week without filling in gaps",
    [
      "Look back at the words or ratings you picked and jot down one date you’d like to remember. For example: ‘Thursday felt harder than most days this week. I had slept poorly and was facing a deadline.’ Keep the rating, the context, and your best memory of the medication timing as separate details.",
      "Bring the record to a visit if it helps you explain a change. You can start with the impact you noticed, such as a change in concentration or sleep, and then walk through the dates you saved. If you have concerns about how a medication is affecting your mood, discuss them with a healthcare professional."
    ]
  ],
  [
    "Try a five-minute comparison",
    [
      "Enter a fictional medication and check whether you can find it again from the home screen, correct the strength, and see when it was last updated. Try adding a short note and finding it from the history. If you use more than one device, check that the features you picked are available on each.",
      "Decide what would make you stop using the app: too much typing, reminders that are hard to adjust, or unclear sharing permissions. Test that part early. If you need information for a visit, check whether a printed or shared copy includes dates and enough context for someone else to read."
    ]
  ],
  [
    "Make a three-entry example",
    [
      "Imagine three entries: ‘May 5, started Medication A,’ ‘May 8, noticed a change during my morning routine,’ and ‘May 12, discussed the change at a follow-up.’ Each entry tells you what kind of event it is and when it happened. The example leaves room to add an exact time later if that detail matters.",
      "When you prepare a summary, preserve the distinction between records and observations. A medication event might come from a prescription label or clinician’s instructions. A note about how you felt comes from your experience. When you describe a pattern, refer to the actual dated observations you have."
    ]
  ],
  [
    "Do a final privacy pass",
    [
      "Read the draft from the perspective of someone who knows you. Could they identify you from a unique combination of details such as a workplace, exact date, location, or unusual life event? You can make the timing approximate, describe the experience more generally, or keep that detail in a private note.",
      "If you’re sharing about someone else, leave out their health details unless you have permission to share them. Keep the discussion about personal experience and use the platform’s reporting tools if a response exposes information or gives unsafe instructions. Review the community rules before posting screenshots or photos."
    ]
  ]
] satisfies [string, string[]][];

for (const [index, [heading, paragraphs]] of launchExercises.entries()) {
  articles[index].sections.push({ heading, paragraphs });
}

export const draftArticles: Article[] = [
  {
    slug: "why-personal-medication-experiences-matter", title: "Why Personal Medication Experiences Matter", category: "Community",
    description: "Capture the daily details you want to bring into a conversation about your medication.", source: niaVisit,
    sections: [
      { heading: "Notice what matters in your day", paragraphs: ["Write down one change in your routine that is worth mentioning, even if it sounds ordinary. Explain what you were doing when you noticed it and what you were able to do afterward."] },
      { heading: "Take a short summary to your appointment", paragraphs: ["Choose one dated example and one question. Tell your clinician what you noticed and where you’re uncertain. Ask how they would like you to follow up."] },
    ],
  },
  {
    slug: "medication-and-supplement-journal", title: "How to Keep a Medication and Supplement Journal", category: "Medication tracking",
    description: "Record supplements and medications together while keeping the details easy to compare.", source: fdaList,
    sections: [
      { heading: "Copy what’s on the label", paragraphs: ["Write the product name and strength or serving information. Keep a separate note of how you actually use it. If you switch brands or formulations, log the date so the entry remains accurate."] },
      { heading: "Make questions easy to find", paragraphs: ["Keep your questions in a separate column. Take an up-to-date copy of the full list to a visit or pharmacy conversation so you can review everything together."] },
    ],
  },
  {
    slug: "care-partner-medication-organization", title: "How Care Partners Can Help With Medication Organization", category: "Doctor visits",
    description: "Agree on a small, useful task and share only the details the person chooses.", source: niaVisit,
    sections: [
      { heading: "Agree on what help looks like", paragraphs: ["Ask whether a reminder about an appointment, help organizing a list, or taking notes at a visit would be useful. Agree on which details can be shared and when to revisit the arrangement."] },
      { heading: "Make follow-up clear", paragraphs: ["After a visit, compare notes and confirm whom to contact about follow-up questions. Keep changes to the medication list dated and review sharing preferences whenever roles change."] },
    ],
  },
  {
    slug: "how-to-organize-your-medication-history", title: "How to Organize Your Medication History", category: "Medication tracking",
    description: "Separate current medications, past changes, and details you still need to confirm.", source: takingMedicines,
    sections: [
      { heading: "Make current and past sections", paragraphs: ["Keep the current list short and easy to find. Move past entries to a separate section with the dates you know. If you find conflicting details, write a question instead of overwriting one record with a guess."] },
      { heading: "Keep track of where a date came from", paragraphs: ["A pharmacy label, patient portal, or visit note may help confirm a date. Mark estimates clearly and bring unresolved questions to your clinician or pharmacist."] },
    ],
  },
  {
    slug: "medmoods-medication-experience-platform", title: "MedMoods: A Medication Experience Platform for Everyday Life", category: "Community",
    description: "Explore the tools for tracking medication experiences, reflecting on changes, and preparing for visits.", source: { label: "MedMoods · Features", href: "/features" },
    sections: [
      { heading: "Start with a record you can come back to", paragraphs: ["Use a medication card for information you want to find later. Try the daily mood check-in and decide which details you want to keep in your own notes."] },
      { heading: "Choose the next thing you want to explore", paragraphs: ["Browse Community for shared experiences, or watch the walkthrough to see how the tools fit together. The web app and the Android app are available from the MedMoods homepage."] },
    ],
  },
];

export const featuredSlug = "how-to-start-a-medication-journal";

const launchCovers: Partial<Record<string, { image: string; imageAlt: string }>> = {
  "how-to-start-a-medication-journal": {
    image: "/insight/medication-routine.jpg",
    imageAlt: "Hands organizing medication beside a teal glass of water",
  },
  "how-to-track-medication-side-effects": {
    image: "/insight/side-effects.jpg",
    imageAlt: "A hand writing an observation in a notebook beside a clock",
  },
  "prepare-for-a-medication-review-appointment": {
    image: "/insight/appointment.jpg",
    imageAlt: "A patient showing a written list to a clinician",
  },
  "what-to-record-when-starting-a-new-medication": {
    image: "/insight/starting.jpg",
    imageAlt: "A medication bottle, folded leaflet, and glass of water in morning light",
  },
  "how-to-keep-track-of-multiple-medications": {
    image: "/insight/multiple.jpg",
    imageAlt: "Three closed medication containers arranged beside a checklist",
  },
  "how-to-describe-medication-side-effects-to-your-doctor": {
    image: "/insight/describe.jpg",
    imageAlt: "A person explaining a concern to a pharmacist",
  },
  "how-to-track-your-mood-while-taking-medication": {
    image: "/insight/mood.jpg",
    imageAlt: "A person pausing by a window with a notebook",
  },
  "medication-tracking-apps-features-that-matter": {
    image: "/insight/apps.jpg",
    imageAlt: "A person holding a smartphone at a sunlit desk",
  },
  "how-to-create-a-personal-medication-timeline": {
    image: "/insight/timeline.jpg",
    imageAlt: "Colored tabs marking dates in a paper planner",
  },
  "how-to-share-medication-experiences-anonymously": {
    image: "/insight/community.jpg",
    imageAlt: "Three adults in conversation in a library",
  },
};

export function articleImage(article: Article) {
  return article.image && article.imageAlt
    ? { image: article.image, imageAlt: article.imageAlt }
    : launchCovers[article.slug];
}

export function readingTime(article: Article) {
  const words = article.sections.flatMap(({ heading, paragraphs }) => [heading, ...paragraphs]).join(" ").trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 220));
}
