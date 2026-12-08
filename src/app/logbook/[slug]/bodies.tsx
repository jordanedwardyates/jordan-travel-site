import type { ReactNode } from "react";

import TextLink from "@/components/TextLink";

/* Prose primitives — kept local to the Logbook so the reading column has its
   own measured rhythm without leaking global styles. */

function P({ children }: { children: ReactNode }) {
  return (
    <p className="mt-6 font-serif text-lg leading-[1.75] text-deep-harbor">
      {children}
    </p>
  );
}

function H({ children }: { children: ReactNode }) {
  return (
    <h2 className="mt-12 font-serif text-2xl tracking-tight text-deep-harbor">
      {children}
    </h2>
  );
}

function Lead({ children }: { children: ReactNode }) {
  // First paragraph carries a small-caps opening for a printed feel.
  return (
    <p className="mt-8 font-serif text-xl leading-[1.7] text-deep-harbor first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-6xl first-letter:leading-[0.8] first-letter:text-compass-gold">
      {children}
    </p>
  );
}

/**
 * Article bodies, keyed by slug. Metadata (title, dek, dates) lives in
 * src/lib/logbook.ts; this holds only the prose.
 */
export const LOGBOOK_BODIES: Record<string, ReactNode> = {
  "scenic-or-cultural-two-kinds-of-voyage": (
    <>
      <Lead>
        Two ships can sail for the same number of nights and deliver opposite
        holidays. On one, the best hours are spent at the rail while a glacier
        slides past and nobody speaks. On the other, the ship is simply the most
        comfortable way to wake up beside a different old city each morning. I
        think of the first as a scenic voyage and the second as a cultural one.
        Most itineraries lean one way, most travellers do too, and the trips that
        disappoint are usually the ones where the two leanings did not match.
      </Lead>

      <H>What makes a voyage scenic</H>
      <P>
        On a scenic voyage the destination is the passage itself. Alaska&rsquo;s
        Inside Passage, the Norwegian fjords, Antarctica, Greenland, the Chilean
        fjords, New Zealand&rsquo;s Fiordland: in all of them the days marked
        &ldquo;scenic cruising&rdquo; are not gaps in the schedule. They are the
        schedule. The towns are few and small, the wildlife keeps its own hours,
        and the weather has a vote in what you see.
      </P>

      <H>What makes a voyage cultural</H>
      <P>
        On a cultural voyage the ports are the point. The Mediterranean, the
        Baltic capitals, Japan, the British Isles and very nearly every river in
        Europe belong here. A day is a city, a ruin, a market, a museum and a
        long lunch, and the hours at sea are the punctuation between them. You
        come home knowing more than when you left, and usually a little tired.
      </P>

      <H>How the choice changes the ship</H>
      <P>
        This is the part most people do not expect. The same ship can be right
        for one kind of voyage and wrong for the other. On a scenic itinerary a
        veranda earns its keep, because the scenery arrives at five in the
        morning and does not wait for you to dress. Open deck space and a forward
        observation lounge matter more than a theatre, and a naturalist on board
        matters more than a cruise director.
      </P>
      <P>
        On a cultural itinerary the room matters less and the timetable matters
        more. How many hours the ship stays, how late it sails, and where exactly
        it ties up will shape the week far more than the size of the suite. I
        would sooner put a client in a smaller room on a ship that stays until
        ten at night than in a larger one that sails at five.
      </P>

      <H>How it changes the calendar</H>
      <P>
        Scenic regions keep short seasons, set by light and ice. Alaska runs from
        roughly May to September. Antarctica is a November to March affair. The
        Norwegian fjords are at their gentlest in summer. Cultural regions are
        more forgiving, and often better at the edges: the Mediterranean in late
        spring and early autumn is cooler, quieter and kinder to anyone planning
        to walk.
      </P>

      <H>Most good voyages are a blend</H>
      <P>
        Few itineraries are purely one thing. Norway gives you fjords and Bergen.
        Japan gives you temples and the Seto Inland Sea. A week on the Danube
        gives you Vienna, and also the Wachau Valley sliding past before lunch.
        The useful question is not which category a voyage belongs to. It is
        which way you want the balance to tip, and whether the ship and the dates
        have been chosen to tip it.
      </P>

      <H>The question I ask</H>
      <P>
        When a client is undecided I ask one thing. Picture the best hour of the
        trip: are you on the ship, or off it? If you are on deck with a coffee in
        front of a wall of blue ice, you want a scenic voyage, and I will go
        looking for the itinerary with the most time in narrow water. If you are
        at a table in a square with nowhere to be until evening, you want a
        cultural one, and I will go looking for the ship that stays late.
      </P>

      <P>
        I have written about each in more detail:{" "}
        <TextLink href="/logbook/scenic-voyages-when-the-ship-is-the-best-seat">
          scenic voyages
        </TextLink>{" "}
        and{" "}
        <TextLink href="/logbook/cultural-voyages-when-the-port-is-the-point">
          cultural voyages
        </TextLink>
        . Or simply{" "}
        <TextLink href="/journeys">see what I have quoted lately</TextLink> and
        tell me which hour you pictured.
      </P>
    </>
  ),
  "scenic-voyages-when-the-ship-is-the-best-seat": (
    <>
      <Lead>
        On a scenic voyage the destination does not wait at the end of a gangway.
        It passes the ship, or the ship passes through it, and the best seat is
        often your own veranda at an hour when the lounges are empty. That
        changes what is worth paying for. It also changes how an itinerary should
        be read, because the lines that matter most are usually the quietest ones
        on the page.
      </Lead>

      <H>Read the itinerary for the water, not the towns</H>
      <P>
        Cruise lines print the ports in bold and the scenic cruising in a quiet
        line beneath: Hubbard Glacier, Tracy Arm, the Inside Passage,
        Geirangerfjord, the Chilean fjords. Those lines are the voyage. Two
        Alaska sailings that call at the same three towns can differ entirely in
        which ice they see, and for how long.
      </P>
      <P>
        Glacier Bay is the clearest example. It is a national park, and the Park
        Service admits only a small number of ships each day, so many itineraries
        do not include it at all. Whether yours does is worth knowing before you
        compare a single fare.
      </P>

      <H>Size decides how close you get</H>
      <P>
        A smaller ship can enter narrower arms, turn in tighter water and linger
        where a larger one must keep moving. In Antarctica the principle is
        written down. Under the rules the expedition operators follow, no more
        than a hundred guests may be ashore at one landing site at a time, and
        ships carrying more than five hundred do not land their guests at all. On
        a ship of fewer than two hundred there is little waiting, and most days
        bring two outings. On a ship of four hundred and fifty you take turns,
        and the turns are longer. On a ship of a thousand you look from the rail.
      </P>

      <H>When the veranda is worth it</H>
      <P>
        On a city-heavy itinerary I often tell clients to save the money, because
        they will be ashore all day and asleep by eleven. On a scenic voyage I
        say the opposite. The fjord at five in the morning, seen in a robe with
        the door open, is the memory people bring home, and it is not available
        from an inside room. Which side of the ship matters less than people
        fear. In front of a glacier a good captain turns the ship slowly so that
        both sides have their time, and in a fjord there is a wall on either
        hand.
      </P>

      <H>Light, season and weather</H>
      <P>
        At these latitudes the summer light lasts late into the evening, which
        means the scenery keeps hours a city does not. It is also why the seasons
        are short. And the weather is part of the bargain: fog can close a fjord,
        and ice can turn a ship back from a glacier it was promised. I look for
        itineraries with more than one scenic day, so that a lost morning is a
        disappointment and not the whole trip.
      </P>

      <H>Who it suits</H>
      <P>
        Scenic voyages suit people who are content to watch. They suit
        photographers, readers, and anyone who finds a sea day restful and not
        empty. They are very good for families of several generations, because a
        view can be shared at any walking pace.
      </P>
      <P>
        They suit less well the traveller who wants a new city every morning. The
        towns on these routes are small, some exist largely for the ships, and on
        a busy day several ships arrive at once. If that sounds like you, you may
        be happier on{" "}
        <TextLink href="/logbook/cultural-voyages-when-the-port-is-the-point">
          a cultural voyage
        </TextLink>
        , and it is better to find that out now.
      </P>

      <P>
        If you are weighing Alaska against Norway, or wondering whether the ice
        is worth the journey,{" "}
        <TextLink href="/journeys">see what I have quoted lately</TextLink> and
        tell me what you hope to see from the rail. The{" "}
        <TextLink href="/logbook/scenic-or-cultural-two-kinds-of-voyage">
          short guide to choosing between the two
        </TextLink>{" "}
        is a good place to start.
      </P>
    </>
  ),
  "cultural-voyages-when-the-port-is-the-point": (
    <>
      <Lead>
        On a cultural voyage the ship is how you arrive, not why you came. The
        point is the city, the ruin, the market and the long lunch, and the
        ship&rsquo;s task is to deliver you to them rested and collect you again
        without fuss. Judged that way, the things worth comparing are not the
        ones in the brochure. They are the timetable, the pier, and the number of
        people stepping off beside you.
      </Lead>

      <H>Count the hours, not the ports</H>
      <P>
        Seven ports in seven days sounds generous. But a call from eight until
        five, with a tender ride at each end, can leave five useful hours ashore,
        and a week of those is a week of glimpses. I read arrival and departure
        times before I read anything else. A ship that sails at ten at night lets
        you have dinner in the old town, which around the Mediterranean is when a
        place is most itself. An overnight stay is better still. Fewer ports and
        longer days nearly always make the richer trip.
      </P>

      <H>The port on the page is not always the city</H>
      <P>
        Rome&rsquo;s port is Civitavecchia, an hour or more from the Forum.
        Florence is reached from Livorno, and the drive is longer. The ship that
        promises Paris ties up in Normandy. None of this is a reason to avoid
        those sailings, but it changes what a day can hold, and it is better to
        know before you plan one.
      </P>
      <P>
        Venice is the clearest case. Since 2021 the larger ships no longer sail
        past St. Mark&rsquo;s. They berth on the mainland or in another port
        altogether, and only the smallest vessels still tie up in the city
        itself. River ships have the opposite habit. They usually moor in the
        middle of town, and you walk off the gangway into the old quarter, which
        is one reason a river is the purest form of this kind of travel.
      </P>

      <H>Why a smaller ship helps</H>
      <P>
        Some of the best harbours are simply small. A ship of a few hundred
        guests can berth where a ship of four thousand must anchor off or stay
        away, and it puts a few hundred people into a town and not several
        thousand. That matters more each year. Places such as Dubrovnik and
        Santorini now limit how many cruise visitors may arrive in a day, and the
        quieter ports are quiet partly because the largest ships cannot use them.
      </P>

      <H>A guide in the morning, the afternoon to yourself</H>
      <P>
        A cultural voyage is improved by whoever explains it. A good lecturer on
        board, or a guide who knows why the street bends where it does, turns a
        pleasant walk into something you will remember. But the guided day can be
        overdone. The pattern I suggest most often is one well-chosen tour in the
        morning and the afternoon left empty, because the hour nobody planned is
        frequently the one people talk about afterwards.
      </P>

      <H>When to go</H>
      <P>
        Go at the edges if you can. Late spring and early autumn bring gentler
        heat and lighter crowds to most of the Mediterranean, and the light is
        better for it. I have set out the reasoning for one corner of that sea in{" "}
        <TextLink href="/logbook/when-to-sail-the-greek-islands">
          when to sail the Greek islands
        </TextLink>
        .
      </P>

      <H>Who it suits</H>
      <P>
        Cultural voyages suit the curious: people who read about a place before
        they arrive and are happy to walk. They suit less well anyone who mainly
        wants to rest. Seven early mornings in a row is work, however agreeable,
        and I usually look for an itinerary with a sea day in the middle so the
        week has somewhere to breathe. If the sea day appeals more than the
        ports, you may be{" "}
        <TextLink href="/logbook/scenic-voyages-when-the-ship-is-the-best-seat">
          a scenic traveller
        </TextLink>{" "}
        at heart.
      </P>

      <P>
        Tell me the two or three places you most want to stand in, and I will
        find the ship that gives you the longest day in each.{" "}
        <TextLink href="/journeys">See what I have quoted lately</TextLink>, or
        start with{" "}
        <TextLink href="/logbook/scenic-or-cultural-two-kinds-of-voyage">
          the short guide to choosing between the two
        </TextLink>
        .
      </P>
    </>
  ),
  "river-vs-ocean-how-to-choose": (
    <>
      <Lead>
        The word &ldquo;cruise&rdquo; covers two experiences that have almost
        nothing in common except that both float. A 200-guest ship gliding down
        the Danube and a 3,000-guest ship crossing the Aegean are not the same
        trip at different sizes &mdash; they are different trips entirely, built
        for different travellers with different ideas of a good week. Most people
        who ask me &ldquo;which cruise should I take&rdquo; are really asking a
        question they haven&rsquo;t quite named yet: river, or ocean?
      </Lead>

      <P>
        I don&rsquo;t ask which you&rsquo;d prefer first. I ask what you actually
        want the days to feel like &mdash; because the two formats answer to
        completely different instincts.
      </P>

      <H>What a river cruise actually is</H>
      <P>
        A river ship carries somewhere between a hundred and two hundred guests,
        which means it never stops feeling like a small, well-run hotel rather
        than a resort. There is one dining room, one lounge, a sundeck, and a
        crew who know your name by the second evening. The ship docks in the
        centre of a city or town most mornings &mdash; not a port miles out, the
        actual centre &mdash; and a great deal is simply included: a daily
        excursion with a genuinely expert local guide, often the drinks, often
        the Wi-Fi, often the transfers. You wake up in Vienna, you wake up in
        Budapest, you wake up in a different country by lunch, and someone has
        already planned how you&rsquo;ll see it well.
      </P>
      <P>
        It rewards travellers who want the destination to be the whole point
        &mdash; who would rather spend an afternoon in a Danube village than at a
        pool, and who find a smaller, quieter ship a comfort rather than a
        limitation. There is no rock wall, no water slide, no midnight buffet.
        That absence is the feature, not the gap.
      </P>

      <H>What an ocean cruise actually is</H>
      <P>
        An ocean ship is built to be the destination as much as the itinerary.
        Multiple restaurants, a real spa, entertainment built for an evening
        rather than an hour, and days at sea that are meant to be enjoyed rather
        than endured. The ports are further apart and the days ashore are
        optional in a way a river sailing&rsquo;s aren&rsquo;t &mdash; you can
        stay aboard, and the ship keeps working. On the luxury lines especially,
        the ship itself &mdash; the food, the service, the quiet &mdash; is
        often the better half of the memory, with the ports as a very good
        supporting cast.
      </P>
      <P>
        It rewards travellers who want range within a single week &mdash; a
        different mood each night, company for the ones travelling with them who
        may want a very different day than they do, and a ship worth simply being
        on. A quiet couple, a big family, a milestone celebration &mdash; ocean
        ships flex to fit more kinds of traveller within one sailing than a
        river ship can.
      </P>

      <H>The honest tell</H>
      <P>
        If you find yourself picturing mornings in small towns, one table for
        dinner, and a itinerary someone has thought through for you &mdash;
        that&rsquo;s a river cruise, whether or not you&rsquo;ve used the word
        yet. If you&rsquo;re picturing a ship you don&rsquo;t want to leave, a
        week with real range in it, and ports as the bonus rather than the
        assignment &mdash; that&rsquo;s ocean. Neither is the more sophisticated
        choice. They are simply different answers to &ldquo;what makes a week
        away feel worth it,&rdquo; and the right one depends entirely on you.
      </P>

      <P>
        Tell me what the week is for &mdash; the destination, or the ship
        &mdash; and I&rsquo;ll point you at the format, then the line, then the
        actual sailing.{" "}
        <TextLink href="/journeys">See what I have quoted in both</TextLink>{" "}
        right now.
      </P>
    </>
  ),
  "what-negotiated-fare-really-means": (
    <>
      <Lead>
        I use the phrase often enough that I owe it a real explanation:
        &ldquo;negotiated fare.&rdquo; It sounds like something that happens in a
        back room, and in a sense it does &mdash; but the mechanics are simple,
        legitimate, and worth understanding, because knowing how it works is
        exactly why it costs you nothing to ask for it.
      </Lead>

      <H>The published fare is a starting point, not the price</H>
      <P>
        Every sailing has a public price &mdash; the number on the cruise
        line&rsquo;s own website. What that number doesn&rsquo;t show is the
        layer underneath it: block space that advisors hold at a negotiated
        rate, amenity points earned on volume that convert into onboard credit
        or perks, and promotions the line releases to trade partners before
        they&rsquo;re ever made public. A &ldquo;negotiated fare&rdquo; is simply
        what you get when someone applies that layer to your booking instead of
        letting you pay the number at the top of the page.
      </P>

      <H>Where the room to negotiate comes from</H>
      <P>
        Cruise lines want their ships full, and they would rather fill a cabin
        at a slightly better rate through a trusted advisor than let it sail
        empty. So they set aside inventory &mdash; group space &mdash; and price
        it to move through the trade. The advisor&rsquo;s job is knowing which
        block exists, which rep to call, and when a line is hungry enough for
        bookings that the amenity points on offer are worth more than usual.
        None of that is visible from the consumer-facing site. It only exists on
        the other side of a phone call.
      </P>
      <P>
        This is also why the fare on the exact same cabin can differ from one
        advisor to another. It isn&rsquo;t a trick &mdash; it reflects which
        group space an advisor has access to, how much volume they do with a
        given line, and how current their relationship with that line&rsquo;s
        sales desk actually is.
      </P>

      <H>What it turns into for you</H>
      <P>
        In practice, a negotiated fare rarely shows up as a lower sticker price
        &mdash; the lines are protective of the number they publish everywhere.
        It shows up instead as onboard credit, prepaid gratuities, a beverage or
        Wi-Fi package, or a cabin upgrade at no extra cost. Same fare on paper,
        materially more in your pocket by the time you board. And because the
        cruise line pays the advisor&rsquo;s commission rather than you, none of
        this costs you anything to receive.
      </P>

      <P>
        So the question worth asking &mdash; on every cabin, every sailing, before
        every deposit &mdash; isn&rsquo;t whether a negotiated fare exists. It&rsquo;s
        who is currently holding the best one.{" "}
        <TextLink href="/journeys">Send me the sailing you&rsquo;re considering</TextLink>{" "}
        and I&rsquo;ll tell you.
      </P>
    </>
  ),
  "never-pay-retail": (
    <>
      <Lead>
        Never pay retail. It&rsquo;s the shortest way I know to say what I do for
        people, and I mean it as more than a slogan. A cruise fare is not a fixed
        price stamped on a shelf. It only looks that way from the outside &mdash;
        and the traveller who assumes the number on the website is <em>the</em>{" "}
        number is almost always the one who pays the most.
      </Lead>

      <P>
        Here is the part that surprises people first: booking through me does not
        cost you a penny more than booking direct. The cruise lines hold their
        published fares steady across every channel &mdash; their own site, their
        call centre, my desk. When you book with an advisor, the line pays the
        commission, not you. So the honest question is never &ldquo;what will an
        advisor add to the price?&rdquo; It&rsquo;s &ldquo;why would I book the
        same cabin, at the same price, and walk away with less?&rdquo;
      </P>

      <H>Where the real money lives</H>
      <P>
        The published fare is the ceiling, not the deal. Underneath it sits a
        whole layer most travellers never see: negotiated group space an advisor
        holds at better rates, amenity credits that turn into onboard spending
        money, prepaid gratuities, beverage or Wi-Fi packages, a better cabin in a
        better position for the same fare. None of that appears on the booking
        page, because the booking page is built to sell you the cabin, not to hand
        you the extras. That is my job, and I do it in the background on every
        booking &mdash; not as a favour, but as the baseline.
      </P>
      <P>
        There is also timing. When a line quietly drops a price or opens a
        promotion, they tell their trusted advisors first, before it&rsquo;s ever
        announced to the public. I watch your fare between the day you book and
        the day you pay in full, and if it moves in your favour, I move with it.
        Most people never think to look. Looking is half of what I&rsquo;m for.
      </P>

      <H>What &ldquo;never pay retail&rdquo; actually buys you</H>
      <P>
        It is not about squeezing a line for the cheapest possible number. The
        cheapest cabin on the wrong ship is no bargain. It&rsquo;s about making
        sure that whatever you sail, you sail it having captured every advantage
        that was quietly available &mdash; the credit, the upgrade, the perk, the
        better week, the fare drop &mdash; instead of leaving all of it on the
        table because no one told you it was there.
      </P>

      <P>
        So before you put your card down on a cruise-line website, let me look at
        it first. Same ship, same cabin, same price &mdash; and, nearly always,
        more in your pocket by the time you sail.{" "}
        <TextLink href="/journeys">Send me what you&rsquo;re considering</TextLink>{" "}
        and I&rsquo;ll show you the difference.
      </P>
    </>
  ),
  "one-line-or-the-right-line": (
    <>
      <Lead>
        Most people come to me having already decided on a brand. They&rsquo;ve
        seen one line&rsquo;s advertising, a friend sailed it once, and now
        they&rsquo;re shopping a single company as if it were the only ship on the
        water. That&rsquo;s the most expensive way to buy a cruise &mdash; not in
        dollars, but in what you end up with.
      </Lead>

      <P>
        I don&rsquo;t work for a cruise line. I work for you. That distinction is
        the whole point of an advisor, and it&rsquo;s why the first thing I do is
        widen the frame. If you&rsquo;re looking at one four-star luxury line,
        you should be weighing it honestly against its peers at the same level
        &mdash; Silversea against Seabourn, say &mdash; because they are genuinely
        comparable ships, and in any given season one of them is simply sailing
        better than the other.
      </P>

      <H>The part you can&rsquo;t get from a website</H>
      <P>
        A booking page can tell you a deck plan and a price. It can&rsquo;t tell
        you what I hear every week. I know which ship is impressing people right
        now and which one has quietly slipped. I&rsquo;ll hear that a particular
        vessel on a particular routing is nursing a plumbing issue, or that the
        service has fallen off since a crew change &mdash; and I&rsquo;ll say so
        before you book, not after you&rsquo;re aboard. That&rsquo;s the difference
        between shopping a brand and being advised: the advice is current, it&rsquo;s
        specific, and it&rsquo;s honest even when it costs me the easy sale.
      </P>
      <P>
        More often than you&rsquo;d think, that conversation ends with a switch.
        You came in set on one ship; I move you to a comparable one at the same
        tier that&rsquo;s having a better year &mdash; and I&rsquo;ve usually got a
        deal worked out with that line&rsquo;s rep that makes the better ship the
        better price, too. Same standard, happier sailing, and a fare you
        wouldn&rsquo;t have found on your own.
      </P>

      <H>Where the unsold cabins really go</H>
      <P>
        Here&rsquo;s something the lines don&rsquo;t advertise. Did you ever wonder
        where the cabins that go unbooked as a sailing fills in end up? They
        don&rsquo;t get posted on a billboard. When a line has space to move, they
        pick up the phone and call the advisors they trust to fill it well &mdash;
        and I&rsquo;m on that call. Those cabins come to me, and I place them with
        the clients they actually suit. You can&rsquo;t search your way to that
        inventory. You have to know the person holding it.
      </P>

      <P>
        So don&rsquo;t start by picking a line. Start by telling me what you want
        the voyage to feel like, and let me tell you &mdash; without a brand in the
        fight &mdash; which ship is worth your money this season.{" "}
        <TextLink href="/journeys">Tell me what you&rsquo;re weighing</TextLink> and
        I&rsquo;ll give you the unvarnished read.
      </P>
    </>
  ),
  "when-a-big-ship-is-the-right-call": (
    <>
      <Lead>
        People are sometimes surprised to hear a boutique advisor recommend a
        Royal Caribbean sailing. They shouldn&rsquo;t be. My work is not to sell
        the most expensive cabin on the smallest ship &mdash; it is to match a
        particular group of people to the voyage that will actually make them
        happy. And when that group spans three generations, the big ships very
        often win.
      </Lead>

      <P>
        The large mainstream lines &mdash; Royal Caribbean, Norwegian, MSC,
        Disney &mdash; are engineered to solve one specific and genuinely hard
        problem: keeping a six-year-old, a sixteen-year-old, their parents, and
        their grandparents all content on the same afternoon. That is not the
        problem a quiet luxury ship is built for, and pretending otherwise does a
        family no favours.
      </P>

      <H>What the megaships do brilliantly</H>
      <P>
        The defining feature of a large ship is that everyone can pursue a
        different day and still meet for dinner. The teenagers disappear to the
        surf simulator and the arcade; the youngest are in a supervised kids&rsquo;
        club the grandparents trust; the adults find a quiet deck, a spa, or a
        cooking class. No one is negotiating a single itinerary that pleases
        no one fully. On a small ship, that same range of ages is often stuck
        with each other &mdash; charming for a weekend, wearing for a week.
      </P>
      <P>
        There is also the matter of arithmetic. A multigenerational trip usually
        means three, four, or five staterooms. The large lines offer connecting
        cabins, family suites, and a fare structure that keeps the total within
        reach &mdash; which frequently decides whether the whole family can come
        at all. Flexible dining removes the nightly ordeal of getting nine people
        to a table at the same hour. These are unglamorous virtues, and they are
        exactly the ones that make or break a family sailing.
      </P>

      <H>When Royal Caribbean and its peers are the right call</H>
      <P>
        I point families toward a big ship when the group is genuinely wide in age
        &mdash; grandparents and grandchildren both aboard; when it is someone&rsquo;s
        first cruise and the sheer abundance of things to do lowers the stakes;
        when the budget has to stretch across many cabins; and when the point of
        the trip is the time together rather than any single port. For a reunion,
        a milestone birthday, or a first family voyage, the ship <em>is</em> the
        destination &mdash; and the big lines build the best version of that ship.
      </P>

      <H>When they are not</H>
      <P>
        The honest other half: a large ship is the wrong instrument for a couple
        seeking quiet, for travellers who care most about the food and wine, and
        for anyone whose reason to sail is the destination itself &mdash; the
        small harbours a megaship physically cannot enter. If the Aegean&rsquo;s
        quieter islands or a table worth crossing an ocean for is what you&rsquo;re
        after, we should be talking about very different ships. Knowing which
        conversation you&rsquo;re in is most of the job.
      </P>

      <H>Where an advisor still earns their place</H>
      <P>
        &ldquo;Book a big ship&rdquo; is not the end of the advice; it is the
        beginning. Which ship in the fleet &mdash; the newest and busiest, or a
        slightly older hull with more room to breathe? Which week, which cabins
        adjacent to one another, which dining plan for a group this size? And the
        fares on the large lines move constantly, which means the same sailing can
        be negotiated well or booked at retail. That is the part I do quietly in
        the background, whichever ship turns out to be right for you.
      </P>

      <P>
        If you&rsquo;re planning a trip with the whole family &mdash; the full span
        of ages, more cabins than you can count on one hand &mdash;{" "}
        <TextLink href="/journeys">tell me who&rsquo;s coming</TextLink> and I&rsquo;ll
        tell you honestly whether the answer is a grand ship or a small one.
      </P>
    </>
  ),
  "when-to-sail-the-greek-islands": (
    <>
      <Lead>
        There is a version of the Aegean that appears on postcards, and there is
        the Aegean as it actually behaves through the year &mdash; and the gap
        between the two is where a good voyage is won or lost. The islands do not
        have a single &ldquo;best&rdquo; season so much as a set of distinct ones,
        each with its own light, its own temperament, and its own crowd. Knowing
        which you are sailing into matters more than the ship you sail on.
      </Lead>

      <P>
        What follows is how I think about the calendar when a client asks the
        deceptively simple question: <em>when should we go?</em>
      </P>

      <H>Late spring: May into mid-June</H>
      <P>
        This is, for most travellers, the quietly correct answer. The hillsides
        are still green from the winter rains, the wildflowers have not yet
        surrendered to the sun, and the sea has warmed enough to swim without
        bravado. Days settle in the low twenties Celsius &mdash; warm in the sun,
        cool in the shade of a taverna &mdash; and the towns have shaken off
        winter without yet filling to the brim.
      </P>
      <P>
        The light in late spring is the thing people remember. It is clear and
        long and forgiving, the kind that makes whitewashed Cycladic villages look
        the way they do in your imagination. If your priority is walking the old
        towns in comfort and having a table to yourself at dinner, this is the
        window I steer toward first.
      </P>

      <H>High summer: July and August</H>
      <P>
        The peak season is peak for a reason, and I will never talk a family with
        school-age children out of the only weeks they can travel. But it is worth
        knowing what you are choosing. Midday heat becomes something to plan
        around rather than ignore; the marquee ports &mdash; Santorini above all
        &mdash; take on cruise crowds that can turn a caldera sunset into a queue.
      </P>
      <P>
        There is also the <em>meltemi</em>: a dry northerly wind that funnels down
        the Aegean through July and August, strongest in the afternoons. It is the
        reason a morning of glassy calm can become a lively afternoon at anchor,
        and occasionally the reason a tender port is swapped at short notice. A
        good itinerary in high summer is built with the meltemi in mind &mdash;
        smaller, more sheltered islands, mornings ashore, and a captain who plans
        for the wind rather than against it.
      </P>

      <H>Early autumn: September into October</H>
      <P>
        If pressed for my own favourite, I would name September. The sea is at its
        warmest, having banked heat all summer; the meltemi eases; and the August
        crowds thin noticeably once the European holidays end. The days are still
        generous, the evenings begin to soften, and the whole region seems to
        exhale. It is the connoisseur&rsquo;s month &mdash; all the warmth of
        summer, little of its congestion.
      </P>
      <P>
        By mid-October the season is turning. The light grows lower and more
        golden, some island tavernas begin to close for the winter, and the first
        weather systems arrive. For a traveller who prefers atmosphere to swimming,
        it can be lovely &mdash; but it asks for a little more flexibility.
      </P>

      <H>The quiet weeks worth asking about</H>
      <P>
        The most rewarding sailings are often the ones on the shoulders of the
        season &mdash; the last week of May, the first two of October &mdash; when
        prices soften, the marquee ports breathe, and the islands feel, briefly,
        like they belong to the people who live there. These are the weeks I watch
        for on behalf of clients who can travel outside the school calendar.
      </P>

      <P>
        None of this is meant to be prescriptive. The right week depends on what
        you want from the voyage &mdash; swimming or walking, quiet or colour,
        marquee islands or the ones no one has told you about yet. That is the
        conversation I would rather have than sell you a date. If the Aegean is on
        your mind, {" "}
        <TextLink href="/journeys">see what I have quoted this season</TextLink>{" "}
        &mdash; and tell me what you are hoping for.
      </P>
    </>
  ),
  "scenic-river-cruises-what-the-fare-covers": (
    <>
      <Lead>
        Scenic is a river line that decided early that a fare should mean
        something close to the whole trip. Where most lines print a base price
        and then a long menu of additions, Scenic folds the additions in: the
        drinks, the gratuities, the excursions, the butler. Whether that is worth
        having depends entirely on how you like to travel, which is why I would
        rather explain how the fare is built than simply recommend the name.
      </Lead>

      <H>The ship</H>
      <P>
        Scenic&rsquo;s European river ships, which the line calls Space-Ships,
        carry up to 163 guests. That is small enough that the crew knows your name
        and your coffee by the second morning, and large enough to have a proper
        spa, a fitness room, and several places to dine rather than one room at
        one hour. The suites are the standard here rather than an upgrade, and
        every one of them comes with a butler. In the balcony suites and above,
        what Scenic calls the Sun Lounge is a window wall that lowers, so the
        terrace becomes a sheltered extension of the room and the river stays in
        view on a grey morning.
      </P>

      <H>What the fare folds in</H>
      <P>
        All meals aboard, with a choice of venues. Premium drinks through the day,
        not only at the table. A minibar restocked daily. Wi-Fi. Gratuities. And
        Scenic Freechoice, the line&rsquo;s name for a menu of included excursions
        along the route, so two people on the same ship are not obliged to spend
        the same morning in the same way.
      </P>
      <P>
        None of this is exotic on its own. The sum of it is the point. There is
        no tipping envelope on the last night and no running tally of the drinks,
        and a week with that friction removed feels like a different kind of
        holiday from one where every small decision has a price attached.
      </P>

      <H>Who it suits</H>
      <P>
        Scenic suits the traveller who would like to stop doing arithmetic. If you
        would order wine with dinner, take most of the excursions, and dislike
        paying for things one at a time, the inclusive fare tends to be the better
        value and almost always the calmer week. It also suits couples and small
        groups who want room to breathe: for a river ship the suites are
        generous, and there is real space to be alone.
      </P>

      <H>Who it does not</H>
      <P>
        If you rarely drink, prefer to explore alone, and would skip half the
        excursions, you are paying for inclusions you will not use, and a leaner
        river line may serve you better. If you want evenings of big-ship
        entertainment, a river ship of 163 guests is quiet by design. And rivers
        have moods of their own. In late summer a low Danube can reshape part of
        a route, with a coach joining the plan for a stretch, which is one reason
        I am careful about which week I recommend.
      </P>

      <H>How I weigh it against the other river lines</H>
      <P>
        Among the good river lines, the difference is rarely the river or the
        route. It is what is bundled, how much space you have, and what the
        total looks like once everything is added back. I compare the all-in
        number, not the headline fare, and I tell you plainly when a line with
        fewer inclusions comes out ahead for the way you travel.
      </P>

      <H>The ocean sibling</H>
      <P>
        The same thinking runs through Scenic Eclipse and Eclipse II, the
        line&rsquo;s two Discovery Yachts: 228 guests, 114 suites, butler service
        throughout, built to bring that level of comfort to the Arctic and
        Antarctica among other places. The principle holds there too, with one
        honest footnote. A few of the headline experiences, the helicopters and
        the submersible among them, sit outside the fare, and where they operate
        at all depends on the region and the conditions. It is worth knowing
        before you fall in love with a photograph.
      </P>

      <P>
        Scenic&rsquo;s fares move, and so do the promotions around them, which is
        the part I handle quietly. If a river or a Discovery voyage is on your
        mind,{" "}
        <TextLink href="/journeys">see what I have quoted this season</TextLink>{" "}
        and tell me how you like to spend a morning.
      </P>
    </>
  ),
  "celebrity-cruises-the-honest-middle": (
    <>
      <Lead>
        People ask me about Celebrity more than almost any other line, and usually
        with the same hesitation. They want something better than a mainstream
        cruise and are not sure they need to pay for ultra-luxury. Celebrity is
        the line built for that hesitation. It is a large-ship line that behaves,
        at its best, like a considered hotel, and it is worth understanding
        exactly what that means before you compare it with anything else.
      </Lead>

      <H>What Celebrity actually is</H>
      <P>
        The five ships of the Edge Series, Edge, Apex, Beyond, Ascent and Xcel,
        carry between roughly 2,900 and 3,300 guests each. That is not small, and
        I will not dress it up as small. What changes is the design. These ships
        were drawn outward-facing, opening to the water instead of turning inward
        around an atrium. Staterooms with what the line calls Infinite Verandas
        bring the balcony into the room itself. There is a Rooftop Garden, and
        the Magic Carpet, a cantilevered platform that rises up the side of the
        ship and hangs out over the water. You feel the sea more than you expect
        to on a ship this size, which is the hardest thing for a large ship to
        achieve.
      </P>

      <H>The Retreat is the real argument</H>
      <P>
        When I recommend Celebrity to someone who wants a luxury-adjacent week, I
        am almost always recommending a suite in The Retreat. It is a
        ship-within-a-ship: a butler, a suites-only restaurant called Luminae, a
        private lounge, a private sundeck, and premium drinks and Wi-Fi for
        everyone in the suite. You sail on a large ship with a small ship&rsquo;s
        worth of it set aside for you, quieter, better served, and with a more
        careful table.
      </P>
      <P>
        The price is a real step up from a standard stateroom, and whether that
        step is worth taking, set beside a line like Regent or Scenic, is the
        comparison I run for you rather than assume.
      </P>

      <H>Where the standard stateroom lands</H>
      <P>
        In a standard stateroom, Celebrity is a very good premium cruise, not a
        luxury one, and I would say so to anyone thinking of paying luxury money
        for it. What is bundled into the fare, whether drinks, Wi-Fi or
        gratuities, tends to change from season to season on the large lines, and
        that is exactly where two quotes that look alike stop being alike. I
        compare the all-in number and never the headline.
      </P>

      <H>Where it is the right call</H>
      <P>
        Celebrity earns its place in a few situations. A mixed group, where one
        couple wants quiet and another wants a show. A first step into this level
        of cruising, where the stakes are lower and the surprises are pleasant.
        And itineraries where the ship is a good base rather than the whole
        point, such as Alaska, the Mediterranean or the Caribbean. If the group
        is wide in age as well, my note on{" "}
        <TextLink href="/logbook/when-a-big-ship-is-the-right-call">
          when a big ship is the right call
        </TextLink>{" "}
        applies here too.
      </P>

      <H>Where it is not</H>
      <P>
        If the size of the ship is the very thing you hope to leave behind,
        Celebrity is not the answer, however handsome the design. If you want
        every excursion included and a hull small enough for the quieter
        harbours, I would point you to a smaller line. There is one exception
        inside the fleet: Celebrity Flora, an all-suite ship of about a hundred
        guests built for the Galapagos. It is a different proposition from the
        Edge Series entirely, and a lovely one for that one place.
      </P>

      <P>
        Choosing between lines is most of the work, and it is the part I enjoy.
        If you are weighing Celebrity against something smaller,{" "}
        <TextLink href="/logbook/one-line-or-the-right-line">
          here is how I think about one line versus the right line
        </TextLink>
        , or <TextLink href="/journeys">see what I have quoted this season</TextLink>.
      </P>
    </>
  ),
  "regent-seven-seas-what-all-inclusive-covers": (
    <>
      <Lead>
        Regent Seven Seas calls its fare the most inclusive in luxury cruising,
        and for once the superlative survives a close reading. The more useful
        question is not whether the claim is true but what it is worth to you,
        because an inclusion only saves money if you would otherwise have bought
        it.
      </Lead>

      <H>What the fare covers</H>
      <P>
        Unlimited shore excursions come first, and they are the headline: the
        line&rsquo;s programme runs to thousands of tours, and on many
        itineraries you can take one in every port without a charge. All dining
        is included, specialty restaurants among them, with no cover charges.
        Beverages are unlimited, wines, champagne and spirits included, and the
        in-suite minibar is restocked daily to your preferences.
      </P>
      <P>
        Wi-Fi is unlimited and gratuities are pre-paid. Valet laundry is covered,
        which sounds minor until the fourth day of a trip you packed light for.
        There is 24-hour in-suite dining, unlimited access to the spa facilities,
        and a one-night hotel stay before the cruise for guests in Concierge
        suites and above.
      </P>

      <H>What it does not cover</H>
      <P>
        Airfare. Regent publishes some fares that bundle flights, but the fares I
        arrange are cruise-only, so flights are a separate line, and I would
        rather you hear that from me now than discover it at checkout. Spa
        treatments and shopping are your own, as they are anywhere.
      </P>

      <H>The ships</H>
      <P>
        Regent&rsquo;s ships are small by modern standards. The newest, Seven
        Seas Prestige, carries 822 guests, and the rest of the fleet carries
        fewer. Nearly every suite has a private balcony. That scale lets the
        ships into harbours the megaships cannot enter, and it shows at dinner,
        where a table is never a negotiation. The trade is the one you would
        expect: fewer venues than a big ship, a quieter evening, and no pretence
        of a theme park. For the traveller I have in mind, that is not a
        trade at all.
      </P>

      <H>The arithmetic I run</H>
      <P>
        Before anyone books, I price the same week the way you would actually
        live it on a line that charges for things separately. How many ports
        would you want a guided tour in, and what does a good tour cost there?
        How many evenings with wine, and how many dinners in a specialty room?
        What would gratuities and Wi-Fi come to over the whole voyage? Add it up
        honestly, not hopefully, and set it beside the Regent fare. Sometimes
        the gap closes entirely. Sometimes it does not, and then I will tell
        you that too.
      </P>
      <P>
        The itineraries where the fare earns its keep are the port-heavy ones,
        a fortnight in the Mediterranean or a long run up the coast of Northern
        Europe, where tours are a daily line item elsewhere and the ship is
        a base more than a destination.
      </P>

      <H>Who gets the most from it</H>
      <P>
        The fare rewards people who use it. Someone who takes the tours, pours
        wine with dinner, eats in the specialty restaurants without checking the
        menu for a surcharge, and prefers one number at the start to a running
        total at the end. For that traveller Regent often comes out ahead of
        lines with a lower headline fare, once everything is added back.
      </P>
      <P>
        If you rarely drink, skip most tours, and would be happiest finding your
        own way through every port, the inclusions are paid for and unused, and a
        different line will serve you better. That honesty is the whole reason to
        ask an advisor rather than read a brochure.
      </P>

      <H>What I do with it</H>
      <P>
        Regent&rsquo;s fares move with promotions I watch closely, and the
        sensible comparison is always the all-in figure set beside the
        alternatives. I explain how that works in my note on{" "}
        <TextLink href="/logbook/what-negotiated-fare-really-means">
          what &ldquo;negotiated fare&rdquo; really means
        </TextLink>
        . If Regent is on your list,{" "}
        <TextLink href="/journeys">tell me where you want to go</TextLink> and
        I&rsquo;ll put the real number beside the others.
      </P>
    </>
  ),
};
