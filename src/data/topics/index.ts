// German vocabulary topic pages (/german-vocabulary/).
// Word data comes from website-growth/topic-page-generator.py; regenerate the
// JSON files there, then copy them here (without the "fa" fields).

export interface TopicWord {
  id: number;
  word: string;
  article: "der" | "die" | "das";
  gender: "m" | "f" | "ne" | "pl";
  level: string;
  rank: number;
  en: string;
}

export interface Topic {
  slug: string;
  en: string;
  de: string;
  intro: string;
  count: number;
  words: TopicWord[];
}

// Hub order.
export const TOPIC_ORDER = [
  "supermarket",
  "gym",
  "doctor",
  "pharmacy",
  "apartment",
  "kitchen",
  "restaurant",
  "work",
  "authorities",
  "bank",
  "train-travel",
  "clothes",
  "school-kita",
  "body-health",
  "weather",
  "family",
  "car-driving",
  "post-office",
  "hotel",
] as const;

// Topics that are live. Batch 2 goes live by adding its slugs here.
export const PUBLISHED_TOPICS: string[] = [
  "supermarket",
  "doctor",
  "apartment",
  "work",
  "authorities",
  "gym",
];

// A short, practical tip for learners living in Germany, shown under the intro.
export const TOPIC_TIPS: Record<string, string> = {
  supermarket:
    "Single-use bottles and cans carry a Pfand (deposit) of 25 cents, which you get back at the machine in the shop. Bags cost extra at the checkout, so bring your own. Some smaller shops and bakeries still prefer cash, so keep some Bargeld with you.",
  doctor:
    "Book a Termin (appointment) by phone or online, for example on Doctolib. Bring your Versichertenkarte (health insurance card) to every visit. If you are too sick to work, ask for a Krankschreibung (sick note) for your employer.",
  apartment:
    "Kaltmiete is the rent without heating and other costs; Warmmiete includes the Nebenkosten. The Kaution (deposit) can be up to three months' Kaltmiete. After you move in, register your address (Anmeldung) at the Bürgeramt within 14 days.",
  work:
    "Most new jobs start with a Probezeit (probation period), when either side can end the contract at short notice. Your Lohnabrechnung (payslip) shows your gross pay, taxes and social insurance. If you are sick, tell your employer on the first day (Krankmeldung).",
  authorities:
    "Appointments at the Bürgeramt or Ausländerbehörde can be weeks away, so book your Termin early. Bring the original documents and copies of them. Letters from the authorities often set a Frist (deadline), so read them right away.",
  gym:
    "Gym contracts often run for 12 to 24 months. Before you sign, check the Kündigungsfrist (notice period) and whether the contract renews automatically.",
};

const files = import.meta.glob<Topic>("./*.json", { eager: true, import: "default" });

export const allTopics: Topic[] = TOPIC_ORDER.map((slug) => {
  const topic = files[`./${slug}.json`];
  if (!topic) throw new Error(`Missing topic data: ${slug}.json`);
  return topic;
});

export const publishedTopics: Topic[] = allTopics.filter((t) =>
  PUBLISHED_TOPICS.includes(t.slug),
);
