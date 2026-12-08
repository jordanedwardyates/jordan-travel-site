import type { Journey } from "@/components/JourneyCard";
import { getFeaturedJourneys } from "@/lib/data/curation";
import { getPublishedJourneys } from "@/lib/journeys";

/**
 * Every sailing the public site may show, in display order: the curated
 * sailings (approved and featured from /internal/quotes) lead, and the legacy
 * hand-written journeys fill in behind them. One list for the home page and
 * /journeys, so the two can never disagree about what is on offer.
 *
 * Both reads go through the anon client and fail soft to [], so RLS is still
 * the gate and a database hiccup shows fewer cards rather than an error.
 */
export async function getPublicJourneys(limit = 24): Promise<Journey[]> {
  const [featured, legacy] = await Promise.all([
    getFeaturedJourneys(limit),
    getPublishedJourneys(limit),
  ]);
  const seen = new Set(featured.map((j) => j.id));
  return [...featured, ...legacy.filter((j) => !seen.has(j.id))].slice(
    0,
    limit
  );
}
