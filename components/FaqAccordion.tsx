"use client";

import { useState } from "react";

const faqs = [
  {
    question: "What is MedMoods?",
    answer:
      "MedMoods is a medication experience tracking and sharing platform. Record your medications, side effects, and daily mood. Home shows your next scheduled dose when one is set, and Community is where people share their individual experiences.",
  },
  {
    question: "Can I use MedMoods without downloading the app?",
    answer:
      "Yes. Open app.medmoods.com on your iPhone, Android device, tablet, or computer. The Android app is also available on Google Play.",
  },
  {
    question: "Is my data private?",
    answer:
      "Your medication cards are personal. Choose what to post in Community and, with MedMoods+, which cards to share with a Care Partner. Read our Privacy Policy for details about how we handle data.",
  },
  {
    question: "Is MedMoods really anonymous?",
    answer:
      "Community posts do not display your name, email, or account ID. Avoid including identifying details in what you write.",
  },
  {
    question: "Do I need to provide an email to start?",
    answer:
      "Adults 18 and older can start with an anonymous guest account without providing an email. Link an email or sign in to make your account easier to recover and use across devices.",
  },
  {
    question: "What is MedMoods+?",
    answer:
      "MedMoods+ is our premium tier that unlocks deeper personal tracking tools: the full mood and symptom tracker (the one-tap daily mood check-in is free), dose and refill reminders (by email or phone notification), trends that compare before and after a dose change, supplement logging, a private journal, medication change timelines, weekly wellness summaries, visit prep, saved posts, care partner invites, and PDF exports for your doctor.",
  },
  {
    question: "How much does MedMoods+ cost?",
    answer:
      "Daily mood check-ins, medication cards, and Community are free. MedMoods+ offers monthly and yearly plans. Check your price, billing terms, and any trial you qualify for at web checkout or in Google Play before subscribing.",
  },
  {
    question: "How do I report a post?",
    answer:
      "Tap the flag icon on any post to report it for review. Our moderation team reviews all flagged content.",
  },
  {
    question: "How does moderation work?",
    answer:
      "Every post is automatically reviewed by our moderation system before appearing in the community feed. Posts containing harmful content, medical advice, or policy violations are flagged for additional review. Content that may indicate self-harm is handled with care, and we may provide supportive resources.",
  },
  {
    question: "Can I share my medication data with my doctor?",
    answer:
      "Yes — MedMoods+ lets you generate doctor-ready PDF summaries of your medication experience cards. You can share these with your healthcare provider at your next appointment.",
  },
  {
    question: "What is a care partner?",
    answer:
      "A care partner is a trusted person — like a family member, partner, or caregiver — who you invite to view your medication experience cards. You control exactly what they can see, and you can revoke access at any time. Inviting and sharing with a Care Partner requires MedMoods+ for the person sharing.",
  },
  {
    question: "How do I contact support?",
    answer: "Reach us at care@medmoods.com. We'd love to hear from you.",
  },
];

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-primary transition-transform ${open ? "rotate-180" : ""}`}
    >
      <path
        d="M6 9l6 6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function FaqAccordion() {
  const [openStates, setOpenStates] = useState<boolean[]>(() =>
    faqs.map(() => false)
  );

  function toggle(index: number) {
    setOpenStates((prev) =>
      prev.map((value, i) => (i === index ? !value : value))
    );
  }

  return (
    <div className="mt-8 space-y-4">
      {faqs.map((faq, index) => {
        const open = openStates[index];
        return (
          <div
            key={faq.question}
            className="rounded-2xl bg-white border border-primary/10 shadow-sm overflow-hidden"
          >
            <button
              type="button"
              onClick={() => toggle(index)}
              aria-expanded={open}
              className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
            >
              <span className="font-semibold text-ink">{faq.question}</span>
              <ChevronIcon open={open} />
            </button>
            {open && (
              <div className="px-6 pb-5 text-muted leading-relaxed">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
