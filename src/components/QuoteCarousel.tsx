"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

import { parsePrice } from "@/lib/data/voyage-format";

import type { Journey } from "./JourneyCard";

/** How long each position rests before the strip moves on. */
const INTERVAL_MS = 6500;
/** After a swipe, how long to wait before rotating again. */
const TOUCH_RESUME_MS = 9000;

/**
 * Sailings quoted for other guests, as a slow rotating strip of compact
 * ledger cards. No client is named anywhere: the cards carry the sailing and
 * the fare, nothing about who asked.
 *
 * It is a native scroll-snap strip that this component nudges along, rather
 * than a transform-driven slider. That keeps every card in the HTML (readable
 * without JavaScript and by search engines), gives phones their own swipe
 * for free, and leaves nothing to break if the script never loads.
 *
 * Rotation stops while the pointer is over it, while anything inside has
 * focus, for a while after a swipe, when the tab is hidden, and for good
 * when the visitor presses Pause. With reduced motion turned on it never
 * starts.
 */
export default function QuoteCarousel({ journeys }: { journeys: Journey[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const touchTimer = useRef<number | null>(null);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [canScroll, setCanScroll] = useState(false);

  // Respect the system setting, and keep respecting it if it changes.
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  // The controls only make sense when there is more strip than window.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () =>
      setCanScroll(track.scrollWidth - track.clientWidth > 4);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [journeys.length]);

  const step = useCallback(
    (direction: 1 | -1) => {
      const track = trackRef.current;
      const first = track?.firstElementChild as HTMLElement | null;
      if (!track || !first) return;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const unit = first.offsetWidth + gap;
      const max = track.scrollWidth - track.clientWidth;
      let left = track.scrollLeft + direction * unit;
      // Loop: past the last card returns to the first, and the reverse.
      if (direction === 1 && track.scrollLeft >= max - 4) left = 0;
      if (direction === -1 && track.scrollLeft <= 4) left = max;
      track.scrollTo({ left, behavior: reducedMotion ? "auto" : "smooth" });
    },
    [reducedMotion]
  );

  useEffect(() => {
    if (!playing || held || reducedMotion || !canScroll) return;
    const id = window.setInterval(() => {
      if (!document.hidden) step(1);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [playing, held, reducedMotion, canScroll, step]);

  useEffect(
    () => () => {
      if (touchTimer.current) window.clearTimeout(touchTimer.current);
    },
    []
  );

  const holdForTouch = () => {
    if (touchTimer.current) window.clearTimeout(touchTimer.current);
    setHeld(true);
  };
  const releaseAfterTouch = () => {
    if (touchTimer.current) window.clearTimeout(touchTimer.current);
    touchTimer.current = window.setTimeout(
      () => setHeld(false),
      TOUCH_RESUME_MS
    );
  };

  const controlClass =
    "px-1 py-2 text-[0.65rem] uppercase tracking-[0.2em] text-aegean-ink transition-colors hover:text-deep-harbor";

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Sailings recently quoted for other guests"
      className="mt-8"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocusCapture={() => setHeld(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setHeld(false);
        }
      }}
      onTouchStart={holdForTouch}
      onTouchEnd={releaseAfterTouch}
    >
      <ul
        ref={trackRef}
        className="quiet-scroll flex snap-x snap-mandatory gap-5 overflow-x-auto"
      >
        {journeys.map((journey, i) => (
          <li
            key={journey.id}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${journeys.length}`}
            className="shrink-0 basis-[86%] snap-start sm:basis-[calc((100%-1.25rem)/2)] lg:basis-[calc((100%-2.5rem)/3)]"
          >
            <QuoteSlip journey={journey} />
          </li>
        ))}
      </ul>

      {canScroll && (
        <div className="mt-4 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={() => step(-1)}
            className={controlClass}
          >
            <span aria-hidden="true">&larr;</span> Previous
          </button>
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setPlaying((value) => !value)}
              className={`${controlClass} min-w-[4.5rem] text-deep-harbor underline decoration-compass-gold/70 underline-offset-4`}
            >
              {playing ? "Pause" : "Resume"}
            </button>
          )}
          <button type="button" onClick={() => step(1)} className={controlClass}>
            Next <span aria-hidden="true">&rarr;</span>
          </button>
        </div>
      )}
    </section>
  );
}

/** One quoted sailing, set small: the ledger line rather than the dossier. */
function QuoteSlip({ journey: j }: { journey: Journey }) {
  const theirs = parsePrice(j.theirPrice);
  const yours = parsePrice(j.yourPrice);
  const hasRetail = theirs !== null && yours !== null && theirs > yours;
  const savings = hasRetail ? theirs - yours : null;

  return (
    <article className="h-full border border-salt-air bg-linen p-1">
      <div className="flex h-full flex-col border border-salt-air/60 px-5 py-5">
        <p className="text-[0.6rem] uppercase tracking-[0.2em] text-deep-harbor">
          {j.cruiseLine} <span aria-hidden="true">&middot;</span>{" "}
          <span className="oldstyle-nums">{j.dates}</span>
        </p>
        <h3 className="mt-2 font-serif text-xl leading-snug tracking-tight">
          {j.slug ? (
            <Link
              href={`/journeys/${j.slug}`}
              className="transition-colors hover:text-aegean-ink"
            >
              {j.routeTitle}
            </Link>
          ) : (
            j.routeTitle
          )}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-aegean-ink oldstyle-nums">
          {j.ship}
          {j.nights > 0 && <> &middot; {j.nights} nights</>}
          <br />
          {j.stateroom}
        </p>

        <dl className="mt-4 flex flex-wrap items-end gap-x-6 gap-y-1 border-t border-salt-air pt-3">
          {hasRetail && (
            <div>
              <dt className="text-[0.6rem] uppercase tracking-[0.2em] text-aegean-ink">
                Their price
              </dt>
              <dd className="mt-0.5 text-sm text-aegean-ink oldstyle-nums">
                {j.theirPrice}
              </dd>
            </div>
          )}
          <div>
            <dt className="text-[0.6rem] uppercase tracking-[0.2em] text-aegean-ink">
              Your price
            </dt>
            <dd className="mt-0.5 text-lg font-medium text-deep-harbor oldstyle-nums">
              {j.yourPrice}
            </dd>
          </div>
        </dl>
        <p className="mt-1 text-[0.6rem] uppercase tracking-[0.2em] text-aegean-ink oldstyle-nums">
          Per person
          {savings !== null && (
            <>
              {" "}
              <span aria-hidden="true">&middot;</span> you save $
              {savings.toLocaleString("en-US")}
            </>
          )}
        </p>

        <p className="mt-auto pt-4">
          <a
            href={`/?journey=${j.id}#request-a-quote`}
            className="text-sm text-deep-harbor underline decoration-compass-gold/70 underline-offset-4 transition-colors hover:text-aegean-ink hover:decoration-compass-gold"
          >
            Ask about this sailing &rarr;
          </a>
        </p>
      </div>
    </article>
  );
}
