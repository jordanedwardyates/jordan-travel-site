/**
 * The Logbook — the site's editorial section. Long-form essays and field
 * guides in Jordan's advisor voice, written to earn search traffic on the
 * questions a considered traveller actually asks.
 *
 * Metadata lives here (one source of truth for the index, per-entry
 * <head>, JSON-LD, and the sitemap). The prose bodies live alongside the
 * [slug] route, keyed by the same slug.
 */

export type LogbookEntry = {
  slug: string;
  title: string;
  /** The standfirst / dek shown under the title and used as the meta description. */
  dek: string;
  /** Display date, e.g. "July 2026". */
  date: string;
  /** ISO date for structured data. */
  datePublished: string;
  region: string;
  readingMinutes: number;
  keywords: string[];
};

export const LOGBOOK_ENTRIES: LogbookEntry[] = [
  {
    slug: "scenic-or-cultural-two-kinds-of-voyage",
    title: "Scenic or Cultural: Two Kinds of Voyage",
    dek: "Some voyages are about what you see from the rail. Others are about where you step ashore. Knowing which one you want settles most of the decisions that follow.",
    date: "December 2026",
    datePublished: "2026-12-08",
    region: "How to Choose",
    readingMinutes: 3,
    keywords: [
      "scenic cruise vs cultural cruise",
      "types of cruises explained",
      "which type of cruise is right for me",
      "scenic cruising itineraries",
      "port intensive cruise itineraries",
    ],
  },
  {
    slug: "scenic-voyages-when-the-ship-is-the-best-seat",
    title: "Scenic Voyages: When the Ship Is the Best Seat",
    dek: "Alaska, the fjords, the ice. On a scenic voyage the itinerary is the view, and a few quiet details decide how much of it you actually see.",
    date: "December 2026",
    datePublished: "2026-12-08",
    region: "How to Choose",
    readingMinutes: 3,
    keywords: [
      "what is scenic cruising",
      "best scenic cruises",
      "is a balcony worth it on an Alaska cruise",
      "small ship Alaska cruise",
      "Antarctica cruise ship size and landings",
    ],
  },
  {
    slug: "cultural-voyages-when-the-port-is-the-point",
    title: "Cultural Voyages: When the Port Is the Point",
    dek: "On a cultural voyage the ship is how you arrive, not why you came. What matters is the hours ashore, where the ship ties up, and how many people step off with you.",
    date: "December 2026",
    datePublished: "2026-12-08",
    region: "How to Choose",
    readingMinutes: 3,
    keywords: [
      "port intensive cruise",
      "best cruises for history and culture",
      "cruises with overnight stays in port",
      "how far is Civitavecchia from Rome",
      "small ship Mediterranean cruise",
    ],
  },
  {
    slug: "regent-seven-seas-what-all-inclusive-covers",
    title: "Regent Seven Seas: What “All-Inclusive” Covers",
    dek: "Regent's fare folds in more than almost any line at sea. Here's what is genuinely included, what isn't, and who gets the most out of it.",
    date: "November 2026",
    datePublished: "2026-11-03",
    region: "The Lines",
    readingMinutes: 3,
    keywords: [
      "what does Regent Seven Seas include",
      "Regent Seven Seas all-inclusive review",
      "is Regent Seven Seas worth it",
      "Regent unlimited shore excursions",
      "Regent Seven Seas vs Oceania",
    ],
  },
  {
    slug: "celebrity-cruises-the-honest-middle",
    title: "Celebrity Cruises: The Honest Middle",
    dek: "Not a megaship mill, not ultra-luxury. Celebrity sits between the two and does the job well. Who it suits, and where The Retreat changes the maths.",
    date: "November 2026",
    datePublished: "2026-11-03",
    region: "The Lines",
    readingMinutes: 3,
    keywords: [
      "is Celebrity Cruises luxury",
      "Celebrity Cruises review",
      "Celebrity Retreat suite worth it",
      "Celebrity Edge Series ships",
      "Celebrity vs Regent vs Oceania",
    ],
  },
  {
    slug: "scenic-river-cruises-what-the-fare-covers",
    title: "Scenic River Cruises: What the Fare Covers",
    dek: "Scenic folds the drinks, gratuities, excursions and butler into the fare. Here's how that works, who it suits, and who is better served elsewhere.",
    date: "November 2026",
    datePublished: "2026-11-03",
    region: "The Lines",
    readingMinutes: 3,
    keywords: [
      "Scenic river cruise review",
      "what is included in a Scenic cruise",
      "Scenic Space-Ship river cruise",
      "Scenic Freechoice excursions",
      "Scenic vs Viking vs AmaWaterways",
    ],
  },
  {
    slug: "river-vs-ocean-how-to-choose",
    title: "River vs. Ocean: How to Choose",
    dek: "Two entirely different kinds of trip share the word “cruise.” Here's how to tell which one you actually want — before you book the wrong one.",
    date: "July 2026",
    datePublished: "2026-07-27",
    region: "How to Choose",
    readingMinutes: 6,
    keywords: [
      "river cruise vs ocean cruise",
      "difference between river and ocean cruise",
      "which cruise is right for me",
      "European river cruise or ocean cruise",
      "small ship vs big ship cruise",
    ],
  },
  {
    slug: "what-negotiated-fare-really-means",
    title: "What “Negotiated Fare” Really Means",
    dek: "It's a phrase advisors use often and explain rarely. Here's exactly where the savings come from, and why it costs you nothing to ask.",
    date: "July 2026",
    datePublished: "2026-07-27",
    region: "What I Do",
    readingMinutes: 5,
    keywords: [
      "what is a negotiated cruise fare",
      "how do travel agents negotiate cruise prices",
      "cruise group rate explained",
      "travel agent cruise savings",
      "negotiated fare meaning",
    ],
  },
  {
    slug: "never-pay-retail",
    title: "Never Pay Retail",
    dek: "A cruise fare is not a fixed price on a shelf. Here's why booking direct costs you the same or more — and how the right advisor gets you the better deal at no cost to you.",
    date: "July 2026",
    datePublished: "2026-07-26",
    region: "What I Do",
    readingMinutes: 5,
    keywords: [
      "how to get the best cruise deal",
      "do travel agents cost more to book a cruise",
      "cruise onboard credit travel agent",
      "never pay retail cruise",
      "why book a cruise through a travel agent",
    ],
  },
  {
    slug: "one-line-or-the-right-line",
    title: "One Line, or the Right Line?",
    dek: "Most people shop a single cruise brand. An unbiased advisor compares comparable ships across lines — and knows, this week, which one is actually worth your money.",
    date: "July 2026",
    datePublished: "2026-07-24",
    region: "What I Do",
    readingMinutes: 6,
    keywords: [
      "how to choose a cruise line",
      "unbiased cruise advice",
      "which luxury cruise line is best",
      "is a cruise travel agent worth it",
      "Silversea vs Seabourn",
    ],
  },
  {
    slug: "when-a-big-ship-is-the-right-call",
    title: "When a Big Ship Is the Right Call",
    dek: "A boutique advisor's honest case for Royal Caribbean and the other large lines — and why the megaship is sometimes exactly right for a multigenerational cruise.",
    date: "July 2026",
    datePublished: "2026-07-20",
    region: "Sailing with Family",
    readingMinutes: 6,
    keywords: [
      "best cruise line for multigenerational family",
      "Royal Caribbean multigenerational cruise",
      "big ship family cruise",
      "cruising with grandparents and grandchildren",
      "multigenerational cruise advice",
    ],
  },
  {
    slug: "when-to-sail-the-greek-islands",
    title: "When to Sail the Greek Islands",
    dek: "A season-by-season guide to the Aegean — the light, the crowds, the meltemi, and the quiet weeks most travellers overlook.",
    date: "July 2026",
    datePublished: "2026-07-20",
    region: "The Aegean",
    readingMinutes: 6,
    keywords: [
      "best time to cruise the Greek islands",
      "when to visit the Greek islands",
      "Aegean cruise season",
      "Greek islands shoulder season",
      "meltemi winds",
    ],
  },
];

export function getLogbookEntry(slug: string): LogbookEntry | undefined {
  return LOGBOOK_ENTRIES.find((e) => e.slug === slug);
}
