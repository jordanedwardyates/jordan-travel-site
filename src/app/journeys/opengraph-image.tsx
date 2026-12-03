import { ogCard } from "@/lib/og-card";

export const alt =
  "Journeys — every sailing currently quoted, from BON V: A Travel Company.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    kicker: "Journeys",
    title: "Every sailing currently quoted",
    detail: "Dates, negotiated fares, and an honest read on each",
  });
}
