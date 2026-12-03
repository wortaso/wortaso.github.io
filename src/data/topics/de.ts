// German versions of the topic pages (/de/wortschatz/<slug>/).
// The word lists are the same as on /german-vocabulary/; only the page text is German.
// A German page is built only when its topic is in PUBLISHED_TOPICS (see index.ts).

export interface TopicDe {
  slug: string; // URL slug under /de/wortschatz/
  thema: string; // used as "Wortschatz <thema>" in title and H1
  short: string; // short name for the hub card
  intro: string; // "… Nomen für <intro>"
  tip: string;
}

export const TOPICS_DE: Record<string, TopicDe> = {
  supermarket: {
    slug: "einkaufen",
    thema: "Einkaufen im Supermarkt",
    short: "Einkaufen im Supermarkt",
    intro: "den Einkauf im Supermarkt: Lebensmittel, Verpackungen, die Kasse und das Bezahlen",
    tip: "Auf Einwegflaschen und Dosen zahlst du 25 Cent Pfand, das du am Automaten im Laden zurückbekommst. Tüten kosten an der Kasse extra, also bring am besten deine eigene mit. Manche kleine Läden und Bäckereien nehmen lieber Bargeld.",
  },
  gym: {
    slug: "fitnessstudio",
    thema: "im Fitnessstudio",
    short: "Fitnessstudio",
    intro: "das Training im Fitnessstudio: Geräte, Übungen, den Körper und deinen Vertrag",
    tip: "Verträge im Fitnessstudio laufen oft 12 bis 24 Monate. Prüfe vor der Unterschrift die Kündigungsfrist und ob sich der Vertrag automatisch verlängert.",
  },
  doctor: {
    slug: "beim-arzt",
    thema: "beim Arzt",
    short: "Beim Arzt",
    intro: "den Arztbesuch: einen Termin vereinbaren, Beschwerden beschreiben und den Arzt verstehen",
    tip: "Einen Termin bekommst du telefonisch oder online, zum Beispiel über Doctolib. Bring zu jedem Besuch deine Versichertenkarte mit. Wenn du zu krank zum Arbeiten bist, bitte um eine Krankschreibung für deinen Arbeitgeber.",
  },
  pharmacy: {
    slug: "apotheke",
    thema: "in der Apotheke",
    short: "Apotheke",
    intro: "den Einkauf in der Apotheke: Medikamente kaufen und sich beraten lassen",
    tip: "Die meisten Medikamente, auch viele Schmerzmittel, gibt es nur in der Apotheke, nicht im Supermarkt. Für verschreibungspflichtige Medikamente brauchst du ein Rezept und zahlst meist eine kleine Zuzahlung. Nachts und sonntags hat eine Notdienst-Apotheke geöffnet; welche, steht an jeder Apothekentür.",
  },
  apartment: {
    slug: "wohnung",
    thema: "Wohnung und Miete",
    short: "Wohnung und Miete",
    intro: "die Wohnungssuche: den Mietvertrag, Zimmer und Möbel",
    tip: "Die Kaltmiete ist die Miete ohne Heizung und andere Kosten; die Warmmiete enthält die Nebenkosten. Die Kaution darf bis zu drei Kaltmieten betragen. Nach dem Einzug musst du dich innerhalb von 14 Tagen beim Bürgeramt anmelden.",
  },
  kitchen: {
    slug: "kueche",
    thema: "Küche",
    short: "Küche",
    intro: "das Kochen zu Hause: Küchengeräte, Geschirr und Zutaten",
    tip: "Deutsche Rezepte rechnen in Gramm und Millilitern, und der Backofen hat Einstellungen wie Ober-/Unterhitze und Umluft. Viele Mietwohnungen haben keine Küche, also prüfe, ob eine Einbauküche dabei ist.",
  },
  restaurant: {
    slug: "restaurant",
    thema: "im Restaurant",
    short: "Restaurant",
    intro: "den Restaurantbesuch: Essen und Getränke bestellen, die Rechnung zahlen und Trinkgeld geben",
    tip: "Bezahlt wird meist am Tisch: Bitte um die Rechnung und sag, ob ihr zusammen oder getrennt zahlt. Üblich sind etwa 5 bis 10 Prozent Trinkgeld; nenn dem Kellner einfach den Betrag, den du zahlen möchtest. Leitungswasser ist nicht überall kostenlos, frag einfach danach.",
  },
  work: {
    slug: "arbeit",
    thema: "Arbeit und Beruf",
    short: "Arbeit und Beruf",
    intro: "die Arbeit: deinen Job, Kollegen, das Büro, das Gehalt und die Bewerbung",
    tip: "Die meisten neuen Jobs beginnen mit einer Probezeit, in der beide Seiten kurzfristig kündigen können. Deine Lohnabrechnung zeigt Bruttolohn, Steuern und Sozialversicherung. Wenn du krank bist, sag deinem Arbeitgeber am ersten Tag Bescheid (Krankmeldung).",
  },
  authorities: {
    slug: "behoerden",
    thema: "Behörden und Ämter",
    short: "Behörden und Ämter",
    intro: "Behördengänge: Bürgeramt, Ausländerbehörde, Jobcenter, Formulare und Dokumente",
    tip: "Termine beim Bürgeramt oder bei der Ausländerbehörde sind oft erst in einigen Wochen frei, also buch deinen Termin früh. Bring die Originale und Kopien deiner Dokumente mit. Briefe vom Amt setzen oft eine Frist, also lies sie sofort.",
  },
  bank: {
    slug: "bank",
    thema: "Bank und Geld",
    short: "Bank und Geld",
    intro: "die Bank: ein Konto eröffnen, Überweisungen, Karten und alltägliche Wörter rund ums Geld",
    tip: "Für ein Girokonto brauchst du meist deinen Pass und deine Meldebescheinigung (Anmeldung). Überweisungen innerhalb Europas laufen über die IBAN. Karten werden fast überall akzeptiert, aber manche Orte nehmen lieber Bargeld, also frag vorher.",
  },
  "train-travel": {
    slug: "bahn-reisen",
    thema: "Bahn und Reisen",
    short: "Bahn und Reisen",
    intro: "Bahnfahrten und Reisen: Tickets, Gleise, Verspätungen, den Nahverkehr und Ausflüge",
    tip: "Tickets der Deutschen Bahn kaufst du in der App DB Navigator oder am Automaten. Das Deutschlandticket gilt im Nah- und Regionalverkehr, in Bussen und Straßenbahnen in ganz Deutschland, aber nicht im ICE oder IC. Bei großer Verspätung bekommst du einen Teil des Fahrpreises zurück (Fahrgastrechte).",
  },
  clothes: {
    slug: "kleidung",
    thema: "Kleidung",
    short: "Kleidung",
    intro: "den Kleiderkauf: Kleidungsstücke, Größen, das Anprobieren und das Umtauschen",
    tip: "Kleidung und Schuhe haben EU-Größen wie 38 oder 40. Im Laden ist Umtausch eine Kulanz des Geschäfts, also heb den Kassenbon auf und frag nach den Regeln. Online-Bestellungen kannst du meist innerhalb von 14 Tagen zurückschicken (Widerrufsrecht).",
  },
  "school-kita": {
    slug: "schule-kita",
    thema: "Schule und Kita",
    short: "Schule und Kita",
    intro: "Gespräche mit Lehrern und anderen Eltern über die Schule oder Kita deines Kindes",
    tip: "In Deutschland gilt ab etwa 6 Jahren die Schulpflicht. Ab dem ersten Geburtstag hat jedes Kind einen Rechtsanspruch auf einen Kitaplatz, aber in vielen Städten sind Plätze knapp, also melde dein Kind früh an. Beim Elternabend informieren die Lehrer und Eltern können Fragen stellen.",
  },
  "body-health": {
    slug: "koerper",
    thema: "Körper und Körperteile",
    short: "Körperteile",
    intro: "die Körperteile, die du beim Arzt und im Alltag brauchst",
    tip: "Um zu sagen, dass etwas wehtut, hängst du -schmerzen an den Körperteil: Kopfschmerzen, Bauchschmerzen, Rückenschmerzen. Im Notfall wählst du die 112.",
  },
  weather: {
    slug: "wetter",
    thema: "Wetter",
    short: "Wetter",
    intro: "Gespräche über das Wetter, die Jahreszeiten und die Temperatur",
    tip: "In Deutschland misst man die Temperatur in Grad Celsius. Achte im Winter auf Warnungen vor Glatteis und im Sommer auf Unwetterwarnungen. Das Wetter ist ein sicheres Thema für Smalltalk mit Nachbarn und Kollegen.",
  },
  family: {
    slug: "familie",
    thema: "Familie",
    short: "Familie",
    intro: "Familienmitglieder, Beziehungen und wichtige Ereignisse im Leben",
    tip: "In der Familie und unter Freunden sagt man du, zu Fremden Sie. Geburten und Hochzeiten werden beim Standesamt eingetragen.",
  },
  "car-driving": {
    slug: "auto-verkehr",
    thema: "Auto und Verkehr",
    short: "Auto und Verkehr",
    intro: "das Autofahren in Deutschland: das Auto, die Straße, den Verkehr und die Fahrprüfung",
    tip: "Ein Führerschein aus einem Land außerhalb der EU gilt nach dem Umzug noch sechs Monate in Deutschland; danach brauchst du einen deutschen, und ob du eine Prüfung machen musst, hängt vom Ausstellungsland ab. Bei Schnee und Glätte sind Winterreifen Pflicht, und in jedem Auto müssen Warndreieck, Verbandkasten und Warnweste sein.",
  },
  "post-office": {
    slug: "post",
    thema: "Post und Pakete",
    short: "Post und Pakete",
    intro: "die Post: Briefe und Pakete verschicken und abholen",
    tip: "Wenn du ein Paket verpasst, bekommst du eine Benachrichtigungskarte, auf der steht, wo du es abholen kannst, oft an einer Packstation oder in einem Laden in der Nähe. Nimm zum Abholen deinen Ausweis mit. Briefmarken kannst du auch online oder in der App Post & DHL kaufen.",
  },
  hotel: {
    slug: "hotel",
    thema: "im Hotel",
    short: "Hotel",
    intro: "den Hotelaufenthalt: ein Zimmer buchen, einchecken und an der Rezeption um Hilfe bitten",
    tip: "Der Check-in ist meist am Nachmittag, der Check-out vor Mittag. Viele Städte erheben pro Nacht eine kleine City- oder Kurtaxe, und das Frühstück ist nicht immer inklusive, also prüfe deine Buchung.",
  },
};

export const deTopicHref = (enSlug: string) => `/de/wortschatz/${TOPICS_DE[enSlug].slug}/`;
