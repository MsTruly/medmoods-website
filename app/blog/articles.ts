export const blogName = "MedMoods Insight";
export const blogDescription =
  "Practical guides for tracking, reflecting on, and talking about your medication experiences.";

type Article = {
  slug: string;
  title: string;
  description: string;
  category: string;
  sections: { heading: string; paragraphs: string[] }[];
  source: { label: string; href: string };
};

export const articles: Article[] = [
  {
    slug: "how-to-track-medication-side-effects",
    title: "How to Track Your Medication Side Effects",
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
    title: "How to Start a Medication Journal",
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
