import { ogCard } from "@/lib/og-card";

export const alt =
  "Journeys — recently quoted sailings, from BON V: A Travel Company.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    kicker: "Journeys",
    title: "Recently quoted sailings",
    detail: "Dates, negotiated fares, and an honest read on each",
  });
}
