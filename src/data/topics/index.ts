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
  pharmacy:
    "Most medicine in Germany, including many painkillers, is sold only in an Apotheke, not in supermarkets. For prescription medicine you need a Rezept from your doctor and usually pay a small Zuzahlung (co-payment). At night and on Sundays a Notdienst pharmacy is open; the nearest one is posted on every pharmacy door.",
  kitchen:
    "German recipes use grams and milliliters, and ovens use degrees Celsius with settings like Ober-/Unterhitze (top and bottom heat) and Umluft (fan). Many rented flats come without a kitchen, so check whether the Einbauküche (fitted kitchen) is included.",
  restaurant:
    "You usually pay at the table: ask for die Rechnung and say whether you pay zusammen (together) or getrennt (separately). A tip of about 5 to 10 percent is common; tell the waiter the total you want to pay. Tap water is not always served for free, so ask for Leitungswasser if you want it.",
  bank:
    "To open a Girokonto (current account) you usually need your passport and your Anmeldung. Transfers within Europe use your IBAN. Cards are widely accepted, but some places still prefer cash, so ask before you order.",
  "train-travel":
    "Buy Deutsche Bahn tickets in the DB Navigator app or at the machine. The Deutschlandticket covers local and regional trains, buses and trams across Germany for a monthly price, but not ICE or IC trains. If your train is very late, you can claim part of the fare back (Fahrgastrechte).",
  clothes:
    "Clothes and shoes use EU sizes, such as 38 or 40. In a shop, exchanging or returning an item is the shop's goodwill, so keep the Kassenbon (receipt) and ask about their rules. Online orders can usually be returned within 14 days (Widerrufsrecht).",
  "school-kita":
    "School is compulsory in Germany from about age 6 (Schulpflicht). From age 1, every child has a legal right to a Kita place, but places are scarce in many cities, so register early. At the Elternabend (parents' evening), teachers share news and parents can ask questions.",
  "body-health":
    "To say something hurts, add -schmerzen to the body part: Kopfschmerzen (headache), Bauchschmerzen (stomach ache), Rückenschmerzen (back pain). In an emergency, call 112.",
  weather:
    "Germany uses degrees Celsius. In winter, watch for warnings about Glatteis (black ice); in summer, about Unwetter (severe storms). The weather is a safe topic for small talk with neighbors and colleagues.",
  family:
    "Germans use du with family and friends and Sie with people they don't know well. Births and marriages are registered at the Standesamt (registry office).",
  "car-driving":
    "A driving license from outside the EU is valid in Germany for six months after you move here; after that you need a German one, and whether you must take a test depends on the issuing country. Winter tires are required in snow and ice, and every car must carry a warning triangle, a first-aid kit and a safety vest.",
  "post-office":
    "If you miss a parcel, you get a Benachrichtigungskarte (notice) that says where to pick it up, often a Packstation or a nearby shop. Bring your ID when you collect it. You can also buy Briefmarken (stamps) online or in the Post & DHL app.",
  hotel:
    "Check-in is usually in the afternoon and check-out before noon. Many cities add a small city or tourist tax per night to the room price, and Frühstück (breakfast) is not always included, so check your booking.",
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
