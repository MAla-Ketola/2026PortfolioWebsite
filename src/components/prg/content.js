export const meta = {
  project: "Design system and responsive website (web and mobile)",
  role: "UI/UX design lead and design system owner",
  industry: "Gaming community",
  tools: ["Figma (variables, components, variants)", "GitHub Projects"],
};

export const stakes =
  "PRG is a Finnish nonprofit gaming association, built to get newcomers into game making. More than 80 people work across its projects, including producers, testers, designers and developers. Today people mostly reach PRG through ALT Zone, the game I lead on both its game and website side. ALT Zone's site carries some information about PRG, but ALT Zone should stay about ALT Zone, not become a catch all home for everything else PRG runs. PRG itself had no website: no proper place to send someone who wanted to join one of the other projects under PRG, and no clear home where a potential funder could understand what PRG is and does.";

export const keyStats = [
  { value: "80+", label: "People Across PRG" },
  { value: "6", label: "Designers Led" },
  { value: "3", label: "Products: A Game and Two Websites" },
];

export const siteJobs = [
  {
    title: "Help people get involved",
    desc: "Someone who found PRG through the game should quickly see how to work on a project, as a volunteer, on a placement or for work experience.",
  },
  {
    title: "Speak to funders",
    desc: "A potential funder should find clear, credible information about what PRG is and does.",
  },
  {
    title: "Give every project a home",
    desc: "ALT Zone, Pitchaamo and Creative Crossroads should each have their own place, so visitors can see everything PRG runs, not just the game they came from.",
  },
];

export const sitemapText =
  "The sitemap maps the whole site: the front page and 14 subpages, some with their own sections. That number is why the system came first: every one of those pages will be built by the team, not by me.";

/* ── 02 / Ideate ─────────────────────────────────────────────── */

export const ideateOpening =
  "First I found the direction, then I locked it into a design system for the whole team to build from: one source of truth for colour, type, spacing and components, so the look is decided once and every page can reuse it. Two constraints shaped it. It had to be learnable by designers of mixed experience, and flexible enough for PRG's bold, playful game-brand look across alternating light and dark sections. The system will keep growing: components will be added as new pages need them.";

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
    desc: "Built a few hi-fi versions of the wireframe to test different colour and section treatments against PRG's energy and accessibility. The section order changed along the way too, as Prototype explains.",
  },
  chosen: {
    title: "Final direction",
    desc: "Built on what I learned from both versions: one main accent colour, simpler shapes and more variety between sections.",
  },
};

// Why the style changed between versions.
export const styleNotes = {
  version1: [
    { label: "What I tried", text: "Magenta from the PRG logo with a lime accent, gradients, rounded dark bands and a grid background." },
    { label: "Why I moved on", text: "Too many colours and effects competed for attention, and the grid felt more like a school notebook than game art." },
  ],
  version2: [
    { label: "What I tried", text: "I removed the lime and the grid, and put each section in its own box on a dark page." },
    { label: "Why I moved on", text: "The boxes felt repetitive. Almost all of them had to be white or a light accent colour, so the sections looked too alike." },
  ],
  final: [
    { label: "What I kept", text: "The bold display font, black line art and strong outlines from both versions." },
    { label: "What changed", text: "Full-width black and white sections replaced the boxes and bring variety to the page. Square corners, large capital headings and moving text bands make it feel bolder with fewer effects." },
  ],
};

export const logoColourNote =
  "PRG's Executive Director asked me to take the colours from the logo. Its outline was magenta when I designed versions 1 and 2. The logo was later updated to include the Creative Crossroads logo, and the outline became violet, so the site's accent colour changed with it. The change also helped on dark sections: contrast against the dark background rose from 2.8:1 to 3.2:1, which passes the 3:1 minimum for large text. A lighter violet reaches 6.1:1.";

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
      { token: "web/h5", sample: "H5 Alaotsikko", font: "accent", size: 32, lineHeight: 32 },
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
      { token: "mob/h3", sample: "H3 Väliotsikko", font: "display", size: 20 },
      { token: "mob/h4", sample: "H4 Alaotsikko", font: "accent", size: 20, lineHeight: 20, upper: true },
      { token: "mob/h5", sample: "H5 Alaotsikko", font: "accent", size: 18, upper: true },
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

// The space/ variables in Figma. Each is named after its px value, e.g. space/16.
export const spacingScale = [4, 6, 8, 10, 12, 16, 24, 32, 64, 96, 240];

// "Effects & Shape" variables.
export const shapeTokens = {
  borders: [
    { token: "border/hair", value: 1, usage: "Section dividers, outline buttons, image frames" },
    { token: "border/mid", value: 1.5, usage: "News row sides and bottom" },
    { token: "border/strong", value: 2, usage: "Buttons, section frames, stats band" },
    { token: "border/heavy", value: 3, usage: "Cards, the Get Involved section frame" },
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
    desc: "Colour, spacing and type live as Figma variables, so every component and page can pull from one source.",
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
  "The front page is the first test of the system. Every section is assembled from the components and tokens from the previous step, for both web and mobile. It is not a one-off page: the same parts are ready for the team to build the pages that follow.";

export const assembledFrom = [
  { part: "Nav and footer", desc: "Shared components, built once to be used on every page." },
  { part: "Stat tiles", desc: "Founded, members, events, active teams: one stat component, repeated." },
  { part: "Get Involved cards", desc: "Placement, work experience, volunteer: the card component with swapped content." },
  { part: "Buttons, tags and headings", desc: "All pulled from the tokens and the type scale." },
];

export const twoReaders =
  "The front page has to serve two very different readers at once: a newcomer deciding whether to get involved, and a funder deciding whether to trust PRG. So it first says what PRG is, with the founding year, member count and activity stats as credibility for funders, then goes straight to Get Involved for newcomers. Community and projects follow for anyone who wants to look further.";

export const orderStory =
  "I started with the projects, because I thought they were the first and most important thing people would look for. In version 2 I put the community first for the same reason. Then PRG's Executive Director told me the website's number one priority: helping people find their place in the gaming industry. So I moved Get Involved to the top.";

export const orderDifference =
  "Get Involved is for people who want to work on a project, as a volunteer, on a placement or for work experience. Community is for people who want to be part of PRG, keep up with what is happening and talk about the gaming industry.";

export const sectionOrders = [
  { version: "Wireframe and version 1", order: ["Projects", "Get Involved"] },
  { version: "Version 2", order: ["Community", "Projects", "Get Involved"] },
  { version: "Final design", order: ["Get Involved", "Community", "Projects"] },
];

export const readerRoutes = [
  { reader: "Newcomer", question: "Should I get involved?", route: "The Get Involved paths: placement, work experience or volunteer." },
  { reader: "Funder", question: "Can I trust PRG?", route: "The founding year, member count and activity stats as credibility." },
];


/* ── 04 / Implement ──────────────────────────────────────────── */

export const implementOpening =
  "A design system is only worth building if other people can build with it. I run PRG's web design delivery so the designers can ship consistent pages without routing every decision through me. The system is the thing that makes a team, not just me, possible.";

export const boardText =
  "Delivery runs on a GitHub Projects board. The backlog is triaged by priority (P0, P1 and P2), and each page moves through clear columns: Next To Do (one lane each for Alt Zone and PRG), In Progress, Waiting For Review UI/UX, Waiting For Review DEV, Ready for Dev. Every page is a card, and I assign owners as work starts, so it is always clear what is in flight and what is next.";

export const boardColumns = [
  ["Next To Do Alt Zone", "Next To Do PRG"],
  ["In Progress"],
  ["Waiting For Review UI/UX"],
  ["Waiting For Review DEV"],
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
  "This project is ongoing, so this is a progress report, not a finish line. The foundation of the design system and the front page are done for web and mobile, and the system stays open on the board as new pages need new components. The team's first pages, Creative Crossroads and Pitchaamo, are now being built from the system. The real test, how newcomers and funders respond, comes with user testing and launch.";

export const sequencing =
  "I timed the system so nobody had to wait for it. While I built the foundation, the team was busy with ALT Zone work. The system was ready by the time the first designer moved over to PRG, so every page from here starts from shared parts instead of from scratch.";

export const doneSoFar = [
  "A token and component system built from zero: 129 Figma variables across colour, type, spacing, and effects and shape, with key colour pairings checked against WCAG.",
  "A front page assembled entirely from it, for web and mobile.",
  "The 14 subpages mapped in the sitemap and set up on the GitHub board.",
];

export const earlySignals = [
  { lead: "Approved:", text: "PRG's Executive Director approved the front page design." },
  { lead: "Usable:", text: "the first designer has started building the Creative Crossroads and Pitchaamo pages from the system and so far uses its components and tokens correctly." },
  { lead: "In development:", text: "developers have started building the front page." },
];

export const earlySignalsNote =
  "These are early signals, not proof. The real test is whether the whole team can build consistent pages with the system, and whether visitors find what they came for.";

export const testingIntro =
  "In early spring 2027, I will test the front page prototype with five people who are new to PRG, with three tasks:";

export const testingTasks = [
  { task: "What is PRG?", goal: "does the page explain PRG clearly" },
  { task: "How would you get involved in a project?", goal: "Help people get involved" },
  { task: "What other projects does PRG run?", goal: "Give every project a home" },
];

export const testingLimits =
  "Newcomers can show whether the page explains PRG, but not whether it convinces a funder. For that, PRG's Executive Director will review the page from a funder's point of view.";

export const measuresIntro = "After launch, each of the site's three jobs gets its own signal:";

export const measures = [
  {
    job: "Help people get involved",
    success: "Newcomers find a way in without help",
    measure: "Clicks on Get Involved and on the placement, work experience and volunteer paths",
  },
  {
    job: "Speak to funders",
    success: "Funders understand what PRG is",
    measure: "Contact requests and visits to the Mikä PRG (What is PRG) page",
  },
  {
    job: "Give every project a home",
    success: "Visitors discover projects beyond the one they came from",
    measure: "Clicks from the front page to project pages",
  },
];

export const lessons = [
  "A system is only real if the team can use it: naming, a shared guidelines page and clear briefs matter as much as the components.",
  "Stepping into a lead role without a handover meant building the ways of working, not just the designs: the board, the briefs, and the timing that kept the team moving.",
  "Keep placeholder art separate from the system: it had to work before the final graphics existed, so I designed around clearly marked placeholders rather than waiting on art.",
  "Serving two audiences, newcomers and funders, on one page forced clearer priorities about what leads and what simply routes.",
];

export const whatsNext = [
  "Test the front page with five newcomers and add the results here.",
  "Brief the remaining subpages to the team as designers move over from ALT Zone work.",
  "Swap in the final illustrations from the graphics team.",
  "Launch, measure against the signals above, and update this case study.",
];
