import { ogCard } from "@/lib/og-card";

export const alt = "The Logbook — field notes from Jordan Yates.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    kicker: "The Logbook",
    title: "Field notes from the water",
    detail: "Essays and guides on where to sail and when",
  });
}
