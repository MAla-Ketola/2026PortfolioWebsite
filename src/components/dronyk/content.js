export const meta = {
  project: "End-to-end responsive website design & Next.js build",
  role: "Sole UX/UI designer & frontend developer",
  industry: "Sports Coaching / Health & Fitness",
  tools: ["Figma", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Sanity"],
};

export const client =
  "Luca Dronyk is a basketball skills coach on the South Coast with 17 years of coaching experience. He grew up in Vancouver, played alongside members of the Vancouver Grizzlies, and is the Head Coach of the Bournemouth University basketball teams — running private sessions, birthday parties, camps and community programmes for all ages and levels.";

export const problems = [
  "No website of his own — word-of-mouth and social interest had nowhere to land beyond a generic Setmore booking link, not a branded professional site",
  "A Setmore page can link to reviews and Instagram, but it can't tell a personal story or build a brand — his credibility signals (17 years coaching, the BU Head Coach role, the Vancouver Grizzlies story) had no single place built around them",
  "Any search visibility he had belonged to Setmore's domain, not his own — a booking link ranking for his name is fragile and can't be built on with dedicated pages for services, camps or locations",
  "No place to surface seasonal programmes (Summer Grind, Girls Academy, DSC Combine) alongside his evergreen 1:1 and group sessions",
];

export const goals = [
  "Own his search presence, not rent it",
  "Embed the booking flow, don't just link to it",
  "Tell Luca's story and bring his credibility home",
];

export const goalsParagraph = [
  "Built in Next.js for server-side rendering, with dedicated pages for services, camps and locations — search visibility now lives on a domain Luca actually owns, not a Setmore link that could never rank for each of those individually.",
  "Setmore's calendar is embedded directly on the site rather than linked out to, alongside the 34 five-star Google reviews and the @dronykskillscoaching Instagram feed — turning a homepage visit into a completed booking without ever leaving the site.",
  "Lead the About page with the Vancouver Grizzlies and Duke University hooks, plus the BU Head Coach credential — giving 17 years of coaching a single home instead of leaving it scattered with no page built around it.",
];

export const keyStats = [
  { value: "17", label: "Years Coaching" },
  { value: "500+", label: "Players Coached" },
  { value: "34", label: "Five-Star Reviews" },
  { value: "5", label: "Pages Designed & Built" },
];

export const interview = [
  "I just need my Setmore calendar linked up, somewhere to list what I offer, and a place for reviews and an Instagram gallery.",
  "I want to see what other coaches are doing for inspiration before we start.",
];

export const discoveryPoints = [
  {
    emoji: "📧",
    title: "Email first, meeting later",
    desc: "Rather than a kick-off call, a structured onboarding email requested logo files, brand colours, the Setmore URL, Instagram handle, Google Business link, a bio, a full services list, and reference sites — giving Luca time to gather assets without the pressure of a live call.",
  },
  {
    emoji: "⚡",
    title: "Why it worked",
    desc: "Gathering raw assets over email is more efficient than a call, and it freed up the follow-up conversation to focus on higher-value decisions like visual direction rather than logistics.",
  },
];

export const competitors = [
  {
    name: "Coach Maitland",
    url: "coachmaitland.com",
    notes: "London-based solo coach at the premium end: NBA offseason training, Nike partnerships, pro endorsements. Strong personal brand, clear pricing, lean navigation — but visually dated, no online booking, and the homepage carousel is a handful of static shots rather than a live, updating gallery.",
    takeaway: "Personal credibility and social proof carry a coaching site — Luca's Vancouver Grizzlies backstory and 17-year track record is his version of this.",
  },
  {
    name: "M14 Hoops SLC South",
    url: "slcsouth.m14hoops.com",
    notes: "Salt Lake City youth academy, 6,000+ players/year. Clear programme structure with Register Now CTAs on the homepage and a warm photo gallery — but the homepage leads with the academy brand, not a person. Founder Matt Miller's story exists, just several clicks deep on an About subpage rather than the first impression.",
    takeaway: "Surfacing current programmes on the homepage with direct CTAs shaped the What's On section — cards linking straight to Setmore, not a separate news page.",
  },
  {
    name: "TGK Athletics",
    url: "tgkathletics.com",
    notes: "Multi-sport youth facility in Maine. Bundle pricing makes value obvious and an FAQ section reduces booking friction — but 50+ menu items make navigation cluttered.",
    takeaway: "Bundle pricing and an FAQ section are low-effort, high-value additions — both made it into the final design.",
  },
];

export const positioning =
  "Luca's site is the only one of the four to combine a strong personal coach story, transparent pricing, native inline booking, a live Instagram gallery, and visible Google reviews — none of the three competitors surface Google reviews at all. Only TGK Athletics offers anything comparable to the shooting machine (their Dr. Dish Shooting service), and even there it's one line item buried among 50+ nav links, not a headline offering the way it is for Luca.";

export const palette = [
  {
    group: "Primary",
    colors: [
      { name: "DSC Gold", hex: "#FFC200", usage: "CTAs, hover states, highlights, stars" },
      { name: "DSC Blue", hex: "#1A72D5", usage: "Labels on light, outline buttons, links" },
      { name: "DSC Blue Deep", hex: "#0F4FA8", usage: "Reviews section background, feature bands" },
    ],
  },
  {
    group: "Dark sections",
    colors: [
      { name: "Dark", hex: "#0C0C0C", usage: "Page background, cards, nav background" },
      { name: "Charcoal", hex: "#181818", usage: "Cards, nav background" },
      { name: "White", hex: "#FFFFFF", usage: "Primary text, headings" },
      { name: "Muted Grey", hex: "#9CA3AF", usage: "Muted text" },
    ],
  },
  {
    group: "Light sections",
    colors: [
      { name: "White", hex: "#FFFFFF", usage: "Backgrounds" },
      { name: "Off-white", hex: "#F3F4F6", usage: "Cards, inputs" },
      { name: "Dark", hex: "#0C0C0C", usage: "Headings, body" },
      { name: "Slate", hex: "#364153", usage: "Muted text" },
    ],
  },
];

export const paletteNote =
  "Gold (#FFC200) fails WCAG AA contrast on white, so blue (#1A72D5, 4.5:1 on white) steps up as the text accent in light sections. Gold is reserved for CTAs, prices and stars — where it works as a background or decorative element rather than body text.";

export const typography = [
  { role: "Display headings", font: "Oswald", weight: "700 Bold", notes: "Uppercase, letter-spacing 0.02em" },
  { role: "Subheadings / labels", font: "Oswald", weight: "400 Regular", notes: "Uppercase, letter-spacing 0.08em" },
  { role: "Prices / stats", font: "Oswald", weight: "700 Bold", notes: "Gold colour, uppercase" },
  { role: "Body copy", font: "Inter", weight: "400 Regular", notes: "Line-height 1.7" },
  { role: "UI labels / buttons", font: "Inter", weight: "500 Medium", notes: "" },
];

export const typographyNote =
  "I chose Oswald over Bebas Neue (all-caps only) because it works in mixed case, letting headings feel warm and personal rather than purely athletic — this matters for a coach whose copy needs to connect with parents booking kids' parties as much as competitive players.";

export const siteStructure = [
  { page: "Homepage", sections: "Hero · Marquee ticker · What I Offer · Shooting Machine · About Teaser · What's On · Testimonials · Bundles · Instagram grid · Final CTA" },
  { page: "About", sections: "Hero · My Story · Stats Strip · Hear from Luca (video) · Coaching Philosophy · Book CTA" },
  { page: "Services", sections: "Hero · Sessions · Bundles · Birthday Parties · Camps · What's On · Pay and Play · Shooting Machine · FAQ · Book CTA" },
  { page: "Booking", sections: "Hero · How It Works · Setmore widget · Contact nudge" },
  { page: "Contact", sections: "Hero · Contact form · Follow the Journey · Where to Find Us · Book CTA" },
];

export const contentStrategy = [
  {
    title: "What's On, not a news page",
    desc: "I considered a dedicated News/Announcements page, then dropped it in favour of a What's On section on the homepage and services page — leaner, and cards link straight to Setmore.",
  },
  {
    title: "Seasonal vs evergreen",
    desc: "1:1, 2:1, 3:1, bundles, birthday parties and the shooting machine are permanent. Summer Grind, Girls Academy and DSC Combine are seasonal, managed in Sanity.",
  },
  {
    title: "Business name for SEO",
    desc: "\"Dronyk Skills Coaching\" was added into the hero subtitle, testimonials subheading and final CTA — the name needs to live in body text, not just the logo, for local search.",
  },
  {
    title: "South Coast positioning",
    desc: "After prototype review, geographic focus expanded from \"Bournemouth\" to \"South Coast\" throughout, reflecting Luca's ambition to grow beyond one city. \"Bournemouth\" stays only for the University name and address.",
  },
];

export const solved = [
  {
    title: "A Personal Story, Not a Booking Widget",
    desc: "The About page leads with Luca's own story — Vancouver, the Grizzlies, his father's Duke University background — instead of a generic booking link with no voice behind it.",
    image: "myStory",
  },
  {
    title: "Credibility Built Into Every Page",
    desc: "A scrolling ticker carries his 17 years coaching, the BU Head Coach role and the shooting machine offering across the site, so credibility signals show up everywhere rather than staying buried on one subpage.",
    image: "aboutHero",
  },
  {
    title: "Seasonal Programmes Given a Home",
    desc: "Summer Grind, Girls Academy and DSC Combine each get their own card with pricing and a direct Book Now link, sitting right alongside the evergreen sessions.",
    image: "whatsOn",
  },
  {
    title: "Transparent Pricing, Every Session",
    desc: "1:1, 2:1 and 3:1 sessions are priced openly on the page, with the shooting machine add-on listed inline rather than something clients have to ask about.",
    image: "sessions",
  },
  {
    title: "Booking Embedded, Not Linked Away",
    desc: "Setmore's calendar is embedded directly on a dedicated Booking page with a clear How It Works walkthrough — the site keeps the visitor instead of handing them off elsewhere.",
    image: "booking",
  },
];

export const keyCopy = [
  { label: "Homepage hero", value: "ELEVATE YOUR GAME", note: "\"GAME\" in gold" },
  { label: "About hero", value: "THE COURT IS WHERE I GREW UP. IT'S WHERE YOU'LL GROW TOO.", note: "\"GROW TOO.\" in gold" },
  { label: "About teaser", value: "17 YEARS ON THE COURT", note: "Label: Dronyk Skills Coaching" },
  { label: "Stats strip", value: "17 YEARS COACHING · 500+ PLAYERS COACHED · ALL AGES", note: "Animated count-up on scroll" },
];

export const philosophyPillars = [
  { emoji: "💪", text: "Confidence First" },
  { emoji: "🧠", text: "Play Smarter, Not Harder" },
  { emoji: "🏀", text: "From Drills to Real Play" },
];

export const animations = [
  "Staggered scroll reveals — every section fades and slides up on entry; service, bundle and review cards stagger in with a 0.1s delay between each.",
  "Hero text entrance — \"Elevate Your Game\" animates in word by word, with \"GAME\" dropping in last with a subtle gold bounce.",
  "Animated stats strip — numbers count up from zero via a Framer Motion counter once the strip scrolls into view.",
  "Cookie consent banner — slides up from the bottom on first visit with a spring animation; preference stored in localStorage.",
];

export const avoided = [
  "Parallax on the hero, for performance",
  "Next.js App Router page transitions — too fiddly for the payoff",
  "Entrance delays longer than 0.3s",
];

export const prototypeFeedback = [
  "Expand the geographic focus from \"Bournemouth\" to \"South Coast\" where appropriate",
  "Explicitly mention the Head Coach role at Bournemouth University in the My Story section",
];

export const techStack = [
  {
    emoji: "⚡",
    title: "Next.js",
    desc: "Chosen over plain React/Vite for SEO — a coaching site lives or dies on local search, and parents searching \"basketball coach South Coast\" need to find it. Server-side rendering and static generation beat a client-rendered SPA here.",
  },
  {
    emoji: "📘",
    title: "TypeScript",
    desc: "A deliberate decision to close a known skill gap. Adding it on top of a familiar React/Next.js base was low-friction to learn on a real project, and it's present in the vast majority of professional frontend job listings.",
  },
  {
    emoji: "🎨",
    title: "Tailwind CSS",
    desc: "Already a comfortable tool — enables fast iteration on layout and spacing without context-switching between files, which matters when I'm both the designer and the developer.",
  },
  {
    emoji: "🎬",
    title: "Framer Motion",
    desc: "Used previously in React; worth revisiting in a Next.js context for the server-vs-client component differences, and coaching sites benefit from smooth scroll animation.",
  },
  {
    emoji: "🗄️",
    title: "Sanity CMS",
    desc: "I added it to the stack after reviewing content structure — Luca's seasonal programmes and event announcements needed to be editable without developer involvement, and chose Sanity because its free plan fitted the client's budget.",
  },
];

export const integrations = [
  { title: "Setmore booking calendar", desc: "The full public booking page is embedded as an iframe — service selection, date/time picker and confirmation, without leaving the site. Chosen because direct Setmore API access wasn't available (Luca signs in via Google OAuth)." },
  { title: "Behold.so", desc: "Pulls the @dronykskillscoaching Instagram feed as a live photo grid, updating automatically when Luca posts." },
  { title: "Elfsight", desc: "Embeds the Google Reviews widget — star rating and excerpts pulled from the Google Business profile (34 reviews, 5.0 stars)." },
  { title: "Google Maps", desc: "Two iframe embeds on the Contact page — Branksome Community Centre and Bournemouth University — each inside a card with venue name, address and a Get Directions link." },
];

export const gdprPoints = [
  "Cookie consent banner built with Framer Motion — slides up on first visit with Accept/Decline, preference stored in localStorage so it only shows once.",
  "Plain-language privacy policy page covering contact form submissions (Netlify Forms), embedded maps (Google), the booking calendar (Setmore), the reviews widget (Elfsight) and the Instagram feed (Behold.so).",
];

export const technicalChallenges = [
  {
    title: "Solved: Netlify Forms + Next.js App Router",
    problem: "Netlify Forms needs a static HTML file at build time to detect form fields. With the App Router and the OpenNext adapter, the standard action=\"/\" approach fails the build with a \"Failed assembling prerendered content\" error.",
    fix: "Created a static public/netlify-forms.html file with every field and data-netlify=\"true\", and pointed the contact form's POST at /netlify-forms.html instead of /. This is the approach OpenNext documents specifically for Netlify Forms compatibility.",
  },
  {
    title: "Solved: domain propagation & SSL",
    problem: "The domain was purchased through Squarespace. After connecting to Netlify it failed to propagate for 24+ hours, then briefly showed an SSL error (NET::ERR_CERT_COMMON_NAME_INVALID).",
    fix: "Switched Squarespace Domains from default to custom nameservers and entered all four Netlify nameservers (dns1-4.p04.nsone.net). The SSL error was expected — Netlify needed to reprovision the certificate — and resolved automatically within a few hours.",
  },
  {
    title: "Solved: heavy dark location section",
    problem: "The original location section stacked two Google Maps embeds vertically on a dark background, which felt heavy and hard to scan.",
    fix: "Redesigned as a light-themed two-column grid of white venue cards, each with a map, venue name, address and directions link — also breaking up the surrounding dark sections for better visual rhythm.",
  },
];

export const buildExtras = [
  { title: "Kit section", desc: "Luca has a kit partnership with Sixth Man Basketball — a homepage section with the Dronyk jersey, a \"REPRESENT DRONYK\" heading, and a link to the product page." },
  { title: "CTA sections", desc: "Reviewer feedback flagged CTA sections as feeling like a small afterthought — vertical padding was significantly increased across all of them, and player photography was added to the homepage CTA for visual energy." },
];

export const deploymentPoints = [
  { title: "Hosting", detail: "Netlify Pro, for team access" },
  { title: "Deployment", detail: "Connected to the Git repo — every push to main triggers a build" },
  { title: "Domain", detail: "dronykskillscoaching.co.uk via Squarespace, pointed to Netlify DNS" },
  { title: "SSL", detail: "Auto-provisioned by Netlify after nameserver propagation" },
  { title: "Forms", detail: "Netlify Forms with email notifications to the client" },
  { title: "SEO", detail: "Submitted to Google Search Console; sitemap indexed; Open Graph validated via Facebook Sharing Debugger" },
];

export const nextSteps = [
  { emoji: "🎥", title: "Video manifesto section", desc: "A full-width section with a video background of players training, overlaid with \"PLAY SMARTER / NOT HARDER\" — waiting on footage from the client." },
];

export const clientFeedback = [
  "I tried to find a problem with it. I can't — it looks brilliant, really professional, and on-brand all the way through.",
  "The booking function looks really simple. I tried booking a few different things and it was easy — it's a one-stop shop.",
];

export const wentWellText =
  "The email-first discovery approach meant the kick-off conversation could focus on visual direction instead of chasing logistics, and analysing three competitor sites in depth before designing anything surfaced concrete, reusable takeaways rather than vague inspiration.";

export const opportunitiesText =
  "The video manifesto section is still ahead, and once the site has been live long enough to gather real traffic, a proper analytics review (Search Console data, booking conversion from the Setmore embed) is the natural next step.";

export const lessonsFull = [
  "Verify third-party pricing against the live source (Setmore) rather than the client's first-draft email — the session add-on (£5, not £7) and the bundle machine prices both needed correcting after checking the live booking page.",
  "Framework-specific quirks like Netlify Forms under the Next.js App Router are worth researching before build day, not after a failed deploy.",
  "Domain and SSL propagation needs to be scoped into the client timeline as a wait state, not a bug to chase.",
  "Learning TypeScript on a real client project, on top of an already-familiar React/Next.js base, is a low-friction way to close a skill gap without slowing delivery.",
];
