type SectionHeadingProps = {
  kicker: string;
  title?: string;
  align?: "center" | "left";
  className?: string;
  /**
   * Heading level for this block. Pass "h1" exactly once per page (the page's
   * own title); everything else stays "h2". Visual styling is identical.
   */
  as?: "h1" | "h2";
};

/**
 * Section head: short gold rule, ink small-caps kicker, optional serif title.
 * Gold stays decorative (the rule); text stays ink for contrast.
 *
 * Semantics: when a title is given, the title is the heading and the kicker is
 * a label above it; with no title, the kicker is the heading. (Search engines
 * and screen readers read the heading outline, so the words that name the
 * section — not the small-caps label — should be what's in it.)
 */
export default function SectionHeading({
  kicker,
  title,
  align = "center",
  className = "",
  as: Heading = "h2",
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "text-center" : "text-left"} ${className}`}>
      <div
        aria-hidden="true"
        className={`w-8 border-t border-compass-gold ${centered ? "mx-auto" : ""}`}
      />
      {title ? (
        <>
          <p className="mt-4 text-kicker font-medium uppercase text-deep-harbor">
            {kicker}
          </p>
          <Heading className="mt-3 font-serif text-title tracking-tight">
            {title}
          </Heading>
        </>
      ) : (
        <Heading className="mt-4 text-kicker font-medium uppercase text-deep-harbor">
          {kicker}
        </Heading>
      )}
    </div>
  );
}
