import type { Metadata } from "next";

import JourneyCard from "@/components/JourneyCard";
import SectionHeading from "@/components/SectionHeading";
import TextLink from "@/components/TextLink";
import { getPublicJourneys } from "@/lib/data/public-journeys";
import { jsonLdString } from "@/lib/json-ld";

export const revalidate = 300;

const BASE_URL = "https://www.bonvtravelcompany.com";
const JOURNEYS_DESCRIPTION =
  "A selection of recently quoted sailings, with dates, negotiated fares, and Jordan's honest read on each.";

export const metadata: Metadata = {
  title: "Journeys",
  description: JOURNEYS_DESCRIPTION,
  alternates: { canonical: "/journeys" },
  openGraph: {
    type: "website",
    siteName: "BON V: A Travel Company",
    locale: "en_US",
    title: "Journeys — recently quoted sailings",
    description: JOURNEYS_DESCRIPTION,
    url: "/journeys",
  },
  twitter: {
    card: "summary_large_image",
    title: "Journeys — recently quoted sailings",
    description: JOURNEYS_DESCRIPTION,
  },
};

export default async function JourneysPage() {
  // The same list the home page draws from: curated sailings first, the
  // legacy hand-written journeys behind them.
  const journeys = await getPublicJourneys(50);

  // The index as a CollectionPage listing each journey's own page, plus a
  // breadcrumb trail, so search engines read it as the hub for /journeys/*.
  const listed = journeys.filter((j) => j.slug);
  const journeysJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${BASE_URL}/journeys#page`,
        url: `${BASE_URL}/journeys`,
        name: "Journeys — recently quoted sailings",
        description: JOURNEYS_DESCRIPTION,
        inLanguage: "en-US",
        isPartOf: { "@id": `${BASE_URL}/#website` },
        publisher: { "@id": `${BASE_URL}/#organization` },
        ...(listed.length > 0 && {
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: listed.length,
            itemListElement: listed.map((j, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `${BASE_URL}/journeys/${j.slug}`,
              name: j.routeTitle,
            })),
          },
        }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Journeys",
            item: `${BASE_URL}/journeys`,
          },
        ],
      },
    ],
  };

  return (
    <section className="px-6 py-14 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(journeysJsonLd) }}
      />
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          kicker="Journeys"
          title="Recently quoted sailings"
          as="h1"
        />
        <p className="mx-auto mt-6 max-w-[52ch] text-center font-serif text-lg leading-relaxed text-aegean-ink">
          A selection from the ledger: dates, negotiated fares, and my honest
          read on each.
        </p>

        {journeys.length > 0 ? (
          <>
            <div className="mt-10 space-y-8">
              {journeys.map((journey) => (
                <JourneyCard
                  key={journey.id}
                  journey={journey}
                  headingLevel="h2"
                />
              ))}
            </div>
            <p className="mt-6 text-center text-xs leading-relaxed text-aegean-ink">
              Pricing and availability are subject to change.
            </p>
          </>
        ) : (
          <div className="mx-auto mt-10 max-w-[44rem] border border-salt-air bg-linen p-1 text-center">
            <div className="border border-salt-air/60 px-6 py-10">
              <p className="font-serif text-xl leading-relaxed">
                A fresh set of quotes is being prepared.
              </p>
              <p className="mx-auto mt-3 max-w-[44ch] font-serif text-base leading-relaxed text-aegean-ink">
                Write to me in the meantime and I&rsquo;ll send you the
                sailings currently worth your attention.
              </p>
              {/* Straight to the form — /quote is only a redirect to this. */}
              <TextLink
                href="/#request-a-quote"
                className="mt-5 inline-block text-sm"
              >
                Request a quote &rarr;
              </TextLink>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
