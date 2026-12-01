export const meta = {
  project: "Design system and responsive website (web and mobile)",
  role: "UI/UX design lead and design system owner",
  industry: "Gaming community",
  tools: ["Figma (variables, components, variants)", "GitHub Projects"],
};

export const stakes =
  "PRG is a Finnish nonprofit gaming community of more than 80 people, built to get newcomers into game making. Today people mostly reach PRG through ALT Zone, the game I lead on both its game and website side. ALT Zone's site carries some information about PRG, but ALT Zone should stay about ALT Zone, not become a catch all home for everything else PRG runs. PRG itself had no website: no proper place to send someone who wanted to join one of the other projects under PRG, and no clear home where a potential funder could understand what PRG is and does.";

export const keyStats = [
  { value: "80+", label: "Community Members" },
  { value: "6", label: "Designers Led" },
  { value: "3", label: "Products: A Game and Two Websites" },
];

export const siteJobs = [
  {
    title: "Help people join",
    desc: "Someone who found PRG through the game should land here and quickly see how to get involved in the projects under PRG, as an intern, a work trial or a volunteer.",
  },
  {
    title: "Speak to funders",
    desc: "A potential funder should find clear, credible information about what PRG is and does.",
  },
  {
    title: "Be buildable by a team",
    desc: "A shared system so the designers ship consistent pages without routing every decision through me.",
  },
];

export const sitemapText =
  "The sitemap maps the whole site: the front page and 14 subpages, some with their own sections. That number is why the system came first: every one of those pages will be built by the team, not by me.";

export const status =
  "This project is ongoing and I update this case study as it moves. The design system and the front page are done, for web and mobile. The team starts on the 14 subpages next, built from the same system. Nothing here is presented as finished.";

/* ── 02 / Ideate ─────────────────────────────────────────────── */

export const ideateOpening =
  "First I found the direction, then I locked it into a design system the whole team could pull from: one source of truth for colour, type, spacing and components, so the look was decided once and reused everywhere. Two constraints shaped it. It had to be learnable by designers of mixed experience, and flexible enough for PRG's bold, playful game-brand look across alternating light and dark sections. The system is still growing: components are added as new pages need them.";

export const directionSteps = {
  inspiration: {
    title: "Inspiration",
    desc: "Before sketching, I collected references for illustration style, section rhythm and how bold a single accent colour can go.",
  },
  wireframe: {
    title: "Lo-fi wireframe",
    desc: "Locked the structure and the image slots, and doubled as a brief to the graphics team on what art each slot needs, so design and graphics could run in parallel.",
  },
  explorations: {
    title: "Hi-fi explorations",
    desc: "Built a few hi-fi versions of the wireframe to test different colour and section treatments against PRG's energy and accessibility.",
  },
  chosen: {
    title: "Chosen direction",
    desc: "The one that best balanced PRG's playful game-brand energy with readability and contrast.",
  },
};

// Third-party references (not my work), shown as a moodboard.
export const inspirationTakeaways = [
  {
    title: "Black line art",
    desc: "Hand-drawn black line illustration on a flat background: characterful, cheap to keep consistent, and works on both light and dark sections.",
  },
  {
    title: "Alternating light and dark",
    desc: "Sections that switch between light and dark surfaces give a long page rhythm and let one accent colour pop on both.",
  },
  {
    title: "Stat strips and chunky CTAs",
    desc: "A row of big numbers for credibility, and bold, high-contrast buttons that read instantly.",
  },
];

export const graphicDirection =
  "Together with the graphics team, I chose black line art as the graphic direction for the website. The final illustrations are still in production, so every graphic on the site today is a placeholder.";

// PRG brand tokens. Shown as content inside demo panels, never as page chrome.
export const prgPalette = [
  {
    group: "Primary",
    colors: [
      { token: "accent", hex: "#B400D8" },
      { token: "accent-hover", hex: "#8400C0" },
      { token: "bg-ink", hex: "#0D0D0D" },
      { token: "bg-dark", hex: "#1C1C1C" },
      { token: "graphite", hex: "#202123" },
      { token: "bg-light", hex: "#F0F0F0" },
    ],
  },
  {
    group: "Secondary",
    colors: [
      { token: "accent-soft", hex: "#C27AFF" },
      { token: "tag", hex: "#00C2C7" },
      { token: "accent-lilac", hex: "#E9BCF0" },
      { token: "accent-violet-light", hex: "#CC3CD8" },
    ],
  },
  {
    group: "Text",
    colors: [
      { token: "header-on-light", hex: "#0D0D0D" },
      { token: "body-on-light", hex: "#1C1C1C" },
      { token: "body-on-dark", hex: "#C9BEC6" },
      { token: "header-on-dark", hex: "#FFFFFF" },
    ],
  },
  {
    group: "State",
    colors: [
      { token: "error", hex: "#C8102E" },
      { token: "error-on-dark", hex: "#FF8FA3" },
      { token: "disabled-text", hex: "#6A7282" },
      { token: "bg-disabled", hex: "#D1D5DC" },
    ],
  },
];

// Type scales from the Figma "Typography" variables and specimen frames.
// font: display = Dela Gothic One, body = Inter, accent = Jost.
export const typeScale = {
  web: {
    headings: [
      { token: "web/display", sample: "Display", font: "display", size: 128, lineHeight: 120, upper: true },
      { token: "web/section", sample: "Section", font: "display", size: 110, lineHeight: 105, upper: true },
      { token: "web/h1", sample: "H1 Pääotsikko", font: "display", size: 96, lineHeight: 96, upper: true },
      { token: "web/h2", sample: "H2 Pääotsikko", font: "display", size: 64, lineHeight: 72, upper: true },
      { token: "web/h3", sample: "H3 Alaotsikko", font: "display", size: 48, lineHeight: 48, upper: true },
      { token: "web/h4", sample: "H4 Alaotsikko", font: "accent", size: 40, lineHeight: 40 },
      { token: "web/h5", sample: "H5 Alaotsikko", font: "display", size: 32, lineHeight: 32 },
    ],
    text: [
      { token: "Body", sample: "Body (primaarinen teksti)", font: "body", size: 18 },
      { token: "Secondary", sample: "Sekundaarinen teksti", font: "body", size: 16 },
      { token: "Small", sample: "Pienet tekstit", font: "body", size: 14 },
      { token: "Button", sample: "Osallistu toimintaan", font: "display", size: 18 },
      { token: "Nav", sample: "Yhdistyksestä", font: "accent", size: 24 },
      { token: "Marquee", sample: "PRG * PRG * PRG", font: "display", size: 32 },
    ],
  },
  mobile: {
    headings: [
      { token: "mob/display", sample: "Display", font: "display", size: 40, lineHeight: 37, upper: true },
      { token: "mob/h1", sample: "H1 Pääotsikko", font: "display", size: 32, lineHeight: 32, upper: true },
      { token: "mob/h2", sample: "H2 Väliotsikko", font: "display", size: 24, lineHeight: 24, upper: true },
      { token: "mob/h3", sample: "H3 Väliotsikko", font: "accent", size: 24 },
      { token: "mob/h4", sample: "H4 Alaotsikko", font: "display", size: 20, lineHeight: 20, upper: true },
      { token: "mob/h5", sample: "H5 Alaotsikko", font: "display", size: 18, upper: true },
    ],
    text: [
      { token: "Body", sample: "Body, primaarinen teksti", font: "body", size: 16 },
      { token: "Secondary", sample: "Sekundaarinen teksti", font: "body", size: 14 },
      { token: "Small", sample: "Pienet tekstit / footeri", font: "body", size: 12 },
      { token: "Button", sample: "Osallistu toimintaan", font: "display", size: 16 },
      { token: "Nav", sample: "Yhdistyksestä", font: "body", size: 14 },
      { token: "Marquee", sample: "PRG * PRG * PRG", font: "display", size: 20 },
    ],
  },
};

// Spacing scale from the Figma "Spacing scale" frame, in px.
export const spacingScale = [4, 8, 10, 12, 16, 24, 32, 64, 96, 240];

// "Effects & Shape" variables.
export const shapeTokens = {
  borders: [
    { token: "border/hair", value: 1, usage: "Section dividers, outline buttons, image frames" },
    { token: "border/mid", value: 1.5, usage: "News row sides and bottom" },
    { token: "border/strong", value: 2, usage: "Buttons, section frames, stats band" },
    { token: "border/heavy", value: 3, usage: "Cards, the Osallistu section frame" },
  ],
  radii: [
    { token: "radius/xs", value: 2, usage: "Buttons" },
    { token: "radius/sm", value: 8, usage: "Tags, small elements" },
    { token: "radius/md", value: 16, usage: "Cards" },
    { token: "radius/lg", value: 25, usage: "Large cards" },
  ],
  shadows: [
    { token: "shadow/hard", value: "4 / 4 / 0", css: "4px 4px 0 #0D0D0D" },
    { token: "shadow/soft", value: "0 / 4 / 4", css: "0 4px 4px rgba(0,0,0,0.25)" },
  ],
};

export const systemDecisions = [
  {
    title: "Tokens as variables",
    desc: "Colour, spacing and type live as Figma variables, so every component and page pulls from one source.",
  },
  {
    title: "Variants, not duplicates",
    desc: "States and types are real variant properties (State, Type, Size, Style), so there is one button, not twelve copies.",
  },
  {
    title: "Light and dark by default",
    desc: "Components carry a light/dark surface dimension, so the same part works on PRG's alternating sections.",
  },
  {
    title: "Swappable content",
    desc: "Images use Instance Swap, so a card stays one component while its picture changes.",
  },
  {
    title: "Naming that scales",
    desc: "Structure is named in English, UI copy stays in Finnish, so the team and future developers read it the same way.",
  },
];

/* ── 03 / Prototype ──────────────────────────────────────────── */

export const prototypeOpening =
  "The front page is the first proof the system works. Every section is assembled from the components and tokens from the previous step, for both web and mobile. It is evidence that the system scales, not a one off page: the same parts now let the team build the pages that follow.";

export const assembledFrom = [
  { part: "Nav and footer", desc: "Shared components, identical on every page." },
  { part: "Stat tiles", desc: "Founded, members, events, active teams: one stat component, repeated." },
  { part: "Get involved cards", desc: "Intern, work trial, volunteer: the card component with swapped content." },
  { part: "Buttons, tags and headings", desc: "All pulled from the tokens and the type scale." },
];

export const twoReaders =
  "The front page has to serve two very different readers at once: a newcomer deciding whether to join, and a funder deciding whether to trust PRG. So it leads with the community and what it offers, then routes each reader on: the Get involved paths for newcomers, and the founding year, member count and activity stats as credibility for funders.";

export const readerRoutes = [
  { reader: "Newcomer", question: "Should I join?", route: "The Get involved paths: intern, work trial or volunteer." },
  { reader: "Funder", question: "Can I trust PRG?", route: "The founding year, member count and activity stats as credibility." },
];


/* ── 04 / Implement ──────────────────────────────────────────── */

export const implementOpening =
  "A design system is only worth building if other people can build with it. I run PRG's web design delivery so the designers can ship consistent pages without routing every decision through me. The system is the thing that makes a team, not just me, possible.";

export const boardText =
  "Delivery runs on a GitHub Projects board. The backlog is triaged by priority (P0 and P1), and each page moves through clear columns: Next To Do (one lane each for Alt Zone and PRG), In Progress, Waiting For Review UI/UX, Ready for Dev. Every page is a card with one owner, so at any point it is obvious what is in flight and what is next.";

export const boardColumns = [
  ["Next To Do Alt Zone", "Next To Do PRG"],
  ["In Progress"],
  ["Waiting For Review UI/UX"],
  ["Ready for Dev"],
];

export const briefText =
  "Every page goes to a designer as a GitHub issue with a written brief, a markdown checklist: what to build, which components and tokens to use, the naming rules, and a definition of done. Because the brief points at shared parts, a designer can build a whole page without reinventing anything, and I review against the same checklist.";

export const briefSections = [
  "What to build",
  "Which components and tokens to use",
  "The naming rules",
  "Definition of done",
];

export const conventions = [
  "One shared guidelines page holds the naming, variant and handoff rules, including the English structure and Finnish copy split, so the system stays consistent as it grows.",
  "Design options are reviewed and approved before anything moves to development.",
  "Graphics requests are briefed with the image slots defined in the wireframe, so the graphics team can work in parallel.",
];


/* ── 05 / Validate ───────────────────────────────────────────── */

export const validateOpening =
  "This project is ongoing, so this is a progress report, not a finish line. What is done: the design system, and the front page built entirely from it for web and mobile. I held the team back from starting any page until both were finished, so the 14 subpages that follow are built from shared parts instead of from scratch. The real test, how members and funders respond to the live site, comes once it launches, and I will add that here when it does.";

export const provenSoFar = [
  "A token and component system built from zero: 130 Figma variables across colour, type, spacing, and effects and shape.",
  "A front page assembled entirely from it, for web and mobile.",
  "A handoff ready to run: the 14 subpages mapped in the sitemap and set up on the GitHub board, each to be briefed against the system.",
];

export const lessons = [
  "A system is only real if the team can use it: naming, a shared guidelines page and clear briefs matter as much as the components.",
  "Stepping into a lead role without a handover meant building the ways of working, not just the designs.",
  "Keep placeholder art separate from the system: it had to work before the final graphics existed, so I designed around clearly marked placeholders rather than waiting on art.",
  "Serving two audiences, newcomers and funders, on one page forced clearer priorities about what leads and what simply routes.",
];

export const whatsNext = [
  "Hand the 14 subpages to the team, briefed against the system: the projects under PRG and the funder-facing information.",
  "Swap in the final illustrations from the graphics team.",
  "Launch, then validate with real members and funders, and bring those results back here.",
];
