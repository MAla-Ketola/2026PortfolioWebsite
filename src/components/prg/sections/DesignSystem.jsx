import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "../shared/ui";
import { prgPalette, typeScale, spacingScale, shapeTokens } from "../content";
import { prgCardArt } from "../../../assets";
import "../prg-fonts.css";

/*
 * Live recreations of PRG's design system. PRG's brand colours appear only
 * inside the white / ink demo panels below, never as page chrome.
 */

const PRG = {
  accent: "#B400D8",
  accentHover: "#8400C0",
  ink: "#0D0D0D",
  dark: "#1C1C1C",
  light: "#F0F0F0",
  accentSoft: "#C27AFF",
  tag: "#00C2C7",
  lilac: "#E9BCF0",
  bodyOnDark: "#C9BEC6",
  disabledBg: "#D1D5DC", // bg-disabled
  disabledText: "#6A7282", // disabled-text
  error: "#C8102E", // error
  errorOnDark: "#FF8FA3", // error-on-dark
};

// PRG's font families: display, body and accent.
const FONT = {
  display: "'Dela Gothic One', sans-serif",
  body: "'Inter', sans-serif",
  accent: "'Jost', sans-serif",
};
const FONT_NAME = { display: "Dela Gothic One", body: "Inter", accent: "Jost" };

const fadeUp = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

function GroupLabel({ children }) {
  return (
    <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-3">
      {children}
    </p>
  );
}

function StateTile({ state, children, dark = false }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="w-full rounded-xl flex items-center justify-center p-2 sm:p-5 min-h-[96px]"
        style={{ backgroundColor: dark ? PRG.ink : "#FFFFFF" }}
      >
        {children}
      </div>
      <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wide sm:tracking-widest text-white/50 text-center">
        {state}
      </span>
    </div>
  );
}

const Arrow = () => (
  <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="currentColor" aria-hidden>
    <path d="M8.5 2.5 14 8l-5.5 5.5-1.4-1.4L10.2 9H2V7h8.2L7.1 3.9z" />
  </svg>
);

/* ── Colour ─────────────────────────────────────────────────── */

// WCAG 2.x relative luminance and contrast ratio.
function luminance(hex) {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

function rating(ratio) {
  if (ratio >= 7) return "AAA";
  if (ratio >= 4.5) return "AA";
  if (ratio >= 3) return "AA Large";
  return "Fail";
}

function ContrastLine({ bg, fg }) {
  const r = contrast(bg, fg);
  return (
    <span className="block text-[11px] leading-tight" style={{ color: fg, fontFamily: FONT.body, fontWeight: 600 }}>
      Aa {r.toFixed(1)} · {rating(r)}
    </span>
  );
}

// The pairing each primary colour is used with. Ratios are computed from hex.
const PRIMARY_PAIRING = {
  accent: { text: "#FFFFFF", name: "white" },
  "accent-hover": { text: "#FFFFFF", name: "white" },
  "bg-ink": { text: "#FFFFFF", name: "white" },
  "bg-dark": { text: "#FFFFFF", name: "white" },
  "bg-light": { text: PRG.ink, name: "bg-ink" },
};

const formatRatio = (a, b) => contrast(a, b).toFixed(1);

function Takeaway({ children }) {
  return <p className="mb-6 max-w-3xl text-base text-gray-400 leading-relaxed">{children}</p>;
}

function Disclosure({ label, children }) {
  return (
    <details className="group mt-6 border-t border-white/10 pt-4">
      <summary className="inline-flex cursor-pointer list-none items-center gap-3 rounded-full border border-white/15 px-4 py-2 text-sm font-bold text-white outline-none transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-4 focus-visible:ring-offset-black [&::-webkit-details-marker]:hidden">
        {label}
        <svg
          className="h-4 w-4 flex-shrink-0 text-white/60 transition-transform group-open:rotate-180"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
          aria-hidden
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </summary>
      <div className="mt-6">{children}</div>
    </details>
  );
}

function Swatch({ color, children }) {
  return (
    <div className="rounded-xl overflow-hidden border border-white/10">
      <div
        className="h-20 md:h-24 p-2.5 flex flex-col justify-end gap-0.5"
        style={{ backgroundColor: color.hex, boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.12)" }}
      >
        {children}
      </div>
      <div className="px-3 py-2 bg-[#0b0b0b]">
        <div className="text-xs font-bold text-white break-words">{color.token}</div>
        <code className="text-[11px] text-white/60">{color.hex}</code>
      </div>
    </div>
  );
}

const swatchGrid = "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3";

function Palette() {
  const [primary, ...rest] = prgPalette;
  const restCount = rest.reduce((n, g) => n + g.colors.length, 0);

  return (
    <Card title="Colour">
      <Takeaway>One accent, used sparingly, with key pairings checked against WCAG.</Takeaway>

      <GroupLabel>{primary.group}</GroupLabel>
      <motion.div
        className="grid grid-cols-2 sm:grid-cols-5 gap-3"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04 } } }}
      >
        {primary.colors.map((c, i, arr) => {
          const pair = PRIMARY_PAIRING[c.token];
          // With an odd count, the last swatch fills the two column row on phones.
          const fillRow = arr.length % 2 && i === arr.length - 1;
          return (
            <motion.div
              key={c.token}
              className={fillRow ? "col-span-2 sm:col-span-1" : ""}
              variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
            >
              <Swatch color={c}>
                <span
                  className="text-[11px] leading-tight"
                  style={{ color: pair.text, fontFamily: FONT.body, fontWeight: 600 }}
                >
                  {formatRatio(pair.text, c.hex)}:1
                  <span className="block">
                    {pair.name} on {c.token}
                  </span>
                </span>
              </Swatch>
            </motion.div>
          );
        })}
      </motion.div>
      <p className="mt-3 text-sm text-gray-400 leading-relaxed">
        On dark sections, accent text is large only (3:1 minimum).
      </p>

      <Disclosure label={`Full palette (${restCount} more colours)`}>
        <div className="space-y-6">
          {rest.map((group) => (
            <div key={group.group}>
              <GroupLabel>{group.group}</GroupLabel>
              <div className={swatchGrid}>
                {group.colors.map((c) => (
                  <Swatch key={c.token} color={c}>
                    <ContrastLine bg={c.hex} fg="#FFFFFF" />
                    <ContrastLine bg={c.hex} fg={PRG.ink} />
                  </Swatch>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm text-gray-400 leading-relaxed border-t border-white/10 pt-4">
          Each swatch shows its contrast ratio with white text and with{" "}
          <code className="text-white/80">bg-ink</code> text. WCAG AA needs 4.5:1 for body
          text and 3:1 for large text.
        </p>
      </Disclosure>
    </Card>
  );
}

/* ── Typography ─────────────────────────────────────────────── */

const TYPEFACES = [
  { font: "display", role: "Display", sample: "Osallistu" },
  { font: "body", role: "Body", sample: "Yhteisö" },
  { font: "accent", role: "Accent", sample: "Toiminta" },
];

// One row per token, joining the web and mobile values.
function buildTypeTable() {
  const rows = new Map();
  for (const mode of ["web", "mobile"]) {
    for (const t of [...typeScale[mode].headings, ...typeScale[mode].text]) {
      const name = t.token.replace(/^(web|mob)\//, "");
      rows.set(name, { ...rows.get(name), name, [mode]: t });
    }
  }
  return [...rows.values()];
}

const TYPE_TABLE = buildTypeTable();

function faceLabel({ web, mobile }) {
  if (!web || !mobile || web.font === mobile.font) return FONT_NAME[(web || mobile).font];
  return `${FONT_NAME[web.font]} (web), ${FONT_NAME[mobile.font]} (mobile)`;
}

function sizeLabel(t) {
  if (!t) return "Web only";
  return t.lineHeight ? `${t.size} / ${t.lineHeight}` : `${t.size}`;
}

function TypeTable() {
  return (
    <table className="w-full text-left text-sm">
      <caption className="pb-3 text-left text-xs text-gray-400">
        Size / line height in px. A single number is the size only.
      </caption>
      <thead>
        <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-white/60">
          <th scope="col" className="py-2 pr-3 font-bold">Token</th>
          <th scope="col" className="hidden py-2 pr-3 font-bold sm:table-cell">Typeface</th>
          <th scope="col" className="py-2 pr-3 font-bold">Web</th>
          <th scope="col" className="py-2 font-bold">Mobile</th>
        </tr>
      </thead>
      <tbody>
        {TYPE_TABLE.map((row) => (
          <tr key={row.name} className="border-b border-white/10 last:border-0 align-top">
            <th scope="row" className="py-2 pr-3 font-bold text-white">
              {row.name}
              {/* On phones the typeface sits under the token, so nothing scrolls sideways. */}
              <span className="block text-xs font-normal text-gray-400 sm:hidden">{faceLabel(row)}</span>
            </th>
            <td className="hidden py-2 pr-3 text-gray-400 sm:table-cell">{faceLabel(row)}</td>
            <td className="whitespace-nowrap py-2 pr-3 text-gray-300">{sizeLabel(row.web)}</td>
            <td className="whitespace-nowrap py-2 text-gray-300">{sizeLabel(row.mobile)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function TypeRow({ t, scale }) {
  const lh = t.lineHeight
    ? scale
      ? `calc(${t.lineHeight}px * var(--ts))`
      : `${t.lineHeight}px`
    : 1.3;
  return (
    <div className="flex flex-col md:flex-row md:items-baseline gap-1 md:gap-6 border-b border-black/10 last:border-0 py-3 first:pt-0 last:pb-0">
      <div className="md:w-44 flex-shrink-0">
        <code className="text-xs font-bold" style={{ color: PRG.accent }}>
          {t.token}
        </code>
        <div className="text-[11px] text-black/50">
          {FONT_NAME[t.font]} · {t.size}
          {t.lineHeight ? ` / ${t.lineHeight}` : ""} px
        </div>
      </div>
      <p
        className={`min-w-0 ${scale ? "whitespace-nowrap" : "break-words"} ${t.upper ? "uppercase" : ""}`}
        style={{
          fontFamily: FONT[t.font],
          fontWeight: t.font === "accent" ? 600 : 400,
          fontSize: scale ? `calc(${t.size}px * var(--ts))` : t.size,
          lineHeight: lh,
          color: PRG.ink,
        }}
      >
        {t.sample}
      </p>
    </div>
  );
}

function TypeSpecimens() {
  const [mode, setMode] = useState("web");
  const scale = typeScale[mode];
  const isWeb = mode === "web";

  return (
    <>
      <div className="mb-4 inline-flex rounded-full border border-white/15 p-1" role="group" aria-label="Type scale">
        {["web", "mobile"].map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === m}
            onClick={() => setMode(m)}
            className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest transition-colors ${
              mode === m ? "bg-white text-black" : "text-white/60 hover:text-white"
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        <div className={`rounded-xl bg-white p-5 md:p-6 overflow-hidden ${isWeb ? "[--ts:0.2] sm:[--ts:0.3] md:[--ts:0.45] lg:[--ts:0.55]" : ""}`}>
          <p className="text-[10px] font-bold uppercase tracking-widest text-black/40 mb-3">
            {isWeb ? "Headings · scaled down to fit, true sizes listed" : "Headings · true size"}
          </p>
          {scale.headings.map((t) => (
            <TypeRow key={t.token} t={t} scale={isWeb} />
          ))}
        </div>
        <div className="rounded-xl bg-white p-5 md:p-6 overflow-hidden">
          <p className="text-[10px] font-bold uppercase tracking-widest text-black/40 mb-3">
            Text and UI · true size
          </p>
          {scale.text.map((t) => (
            <TypeRow key={t.token} t={t} />
          ))}
        </div>
      </div>
    </>
  );
}

function TypeSection() {
  return (
    <Card title="Type">
      <Takeaway>A bold display face for game energy, a neutral body face for reading.</Takeaway>
      <div className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
        {TYPEFACES.map(({ font, role, sample }) => (
          <div key={font} className="rounded-xl bg-white px-4 py-3">
            <p className="text-2xl" style={{ fontFamily: FONT[font], color: PRG.ink }}>{sample}</p>
            <p className="mt-1 text-xs text-black/60">
              <span className="font-bold text-black">{FONT_NAME[font]}</span> · {role}
            </p>
          </div>
        ))}
      </div>
      <TypeTable />
      <Disclosure label={`Full type scale (${TYPE_TABLE.length} styles shown on web and mobile)`}>
        <TypeSpecimens />
      </Disclosure>
    </Card>
  );
}

/* ── Spacing and shape ──────────────────────────────────────── */

function TokenTile({ token, value, style }) {
  return (
    <div className="flex items-center gap-3 min-w-0">
      <div className="w-12 h-12 flex-shrink-0" style={{ backgroundColor: PRG.light, ...style }} />
      <div className="min-w-0">
        <code className="block text-xs font-bold break-words" style={{ color: PRG.accent }}>{token}</code>
        <span className="text-[11px] text-black/60">{value}</span>
      </div>
    </div>
  );
}

function TokenRow({ label, tokens }) {
  return (
    <div>
      <GroupLabel>{label}</GroupLabel>
      <div className="rounded-xl bg-white p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {tokens.map((t) => (
          <TokenTile key={t.token} {...t} />
        ))}
      </div>
    </div>
  );
}

function SpacingAndShape() {
  const { borders, radii, shadows } = shapeTokens;
  const withUsage = [...borders, ...radii];

  return (
    <Card title="Spacing and shape">
      <Takeaway>Sharp corners on buttons, hard outlines and a fixed spacing scale keep sections consistent.</Takeaway>
      <div className="space-y-6">
        <div>
          <GroupLabel>Spacing (space/ tokens, in px)</GroupLabel>
          <div className="flex items-end justify-between gap-1 rounded-xl bg-white p-4">
            {spacingScale.map((v) => (
              <div key={v} className="flex flex-1 flex-col items-center gap-2">
                {/* Heights are scaled down so the largest step fits the row. */}
                <div className="w-full max-w-6" style={{ height: Math.max(1, v * 0.25), backgroundColor: PRG.accent }} />
                <code className="text-[10px] sm:text-[11px] font-bold text-black">
                  {/* The full token name only fits on wide screens. */}
                  <span className="hidden lg:inline">space/</span>
                  {v}
                </code>
              </div>
            ))}
          </div>
        </div>
        <TokenRow
          label="Border"
          tokens={borders.map(({ token, value }) => ({
            token,
            value: `${value}px`,
            style: { border: `${value}px solid ${PRG.ink}` },
          }))}
        />
        <TokenRow
          label="Radius"
          tokens={radii.map(({ token, value }) => ({
            token,
            value: `${value}px`,
            // One corner only, so large radii do not turn into circles.
            style: {
              borderTopLeftRadius: value,
              borderTop: `1px solid ${PRG.ink}`,
              borderLeft: `1px solid ${PRG.ink}`,
            },
          }))}
        />
        <TokenRow
          label="Shadow (x / y / blur)"
          tokens={shadows.map(({ token, value, css }) => ({
            token,
            value,
            style: { border: `1px solid ${PRG.ink}`, boxShadow: css },
          }))}
        />
      </div>
      <Disclosure label={`Usage notes (${withUsage.length} border and radius tokens)`}>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
          {withUsage.map(({ token, usage }) => (
            <div key={token}>
              <dt><code className="text-xs font-bold text-white">{token}</code></dt>
              <dd className="mt-1 text-sm text-gray-400 leading-relaxed">{usage}</dd>
            </div>
          ))}
        </dl>
      </Disclosure>
    </Card>
  );
}

/* ── Components ─────────────────────────────────────────────── */

// Button: Dela Gothic One, radius/xs, border/strong, shadow/hard on hover.
const buttonBase =
  "inline-flex items-center gap-1.5 sm:gap-2 px-2 sm:px-5 py-3 text-xs sm:text-sm whitespace-nowrap rounded-[2px] border-2";
const buttonFont = { fontFamily: FONT.display };

// Dark surface: white focus ring and an accent-soft hover shadow.
function buttonStates(dark) {
  const fill = (color, text = "#FFFFFF") => ({ ...buttonFont, backgroundColor: color, borderColor: color, color: text });
  return {
    Default: fill(PRG.accent),
    Hover: {
      ...fill(PRG.accentHover),
      boxShadow: `4px 4px 0 ${dark ? PRG.accentSoft : PRG.ink}`,
      transform: "translate(-2px, -2px)",
    },
    Focus: {
      ...fill(PRG.accent),
      outline: `2px solid ${dark ? "#FFFFFF" : PRG.ink}`,
      outlineOffset: 3,
    },
    Disabled: fill(PRG.disabledBg, PRG.disabledText),
  };
}

const DEFAULT_BUTTONS = [
  [false, "Default"],
  [true, "Hover"],
  [true, "Focus"],
];

const DEFAULT_FIELDS = [
  [false, "Default"],
  [false, "Focus"],
  [false, "Error"],
];

// Every [dark, state] pair: all light states first, then all dark states.
const allPairs = (getStates) =>
  [false, true].flatMap((dark) => Object.keys(getStates(dark)).map((state) => [dark, state]));

const stateLabel = (dark, state) => `${dark ? "Dark" : "Light"} · ${state}`;

function ButtonTiles({ pairs, className }) {
  return (
    <div className={`grid gap-3 ${className}`}>
      {pairs.map(([dark, state]) => (
        <StateTile key={stateLabel(dark, state)} state={stateLabel(dark, state)} dark={dark}>
          <span className={buttonBase} style={buttonStates(dark)[state]}>
            Osallistu <Arrow />
          </span>
        </StateTile>
      ))}
    </div>
  );
}

function Buttons() {
  const all = allPairs(buttonStates);
  return (
    <div>
      <GroupLabel>Button · Surface × State</GroupLabel>
      <ButtonTiles pairs={DEFAULT_BUTTONS} className="grid-cols-1 sm:grid-cols-3" />
      <Disclosure label={`All button states (${all.length})`}>
        <ButtonTiles pairs={all} className="grid-cols-2 lg:grid-cols-4" />
      </Disclosure>
    </div>
  );
}

// Text field, as built in Figma: Surface (Light / Dark) x State.
function textFieldStates(dark) {
  const line = dark ? "#FFFFFF" : PRG.ink;
  const base = {
    backgroundColor: dark ? PRG.dark : "#FFFFFF",
    border: `2px solid ${line}`,
    color: dark ? PRG.bodyOnDark : PRG.disabledText,
  };
  return {
    Default: base,
    Hover: { ...base, border: `3px solid ${line}` },
    Focus: {
      ...base,
      border: `2px solid ${PRG.accent}`,
      boxShadow: `4px 4px 0 ${dark ? PRG.accentSoft : PRG.ink}`,
    },
    Filled: { ...base, color: line },
    Error: { ...base, color: line, border: `2px solid ${dark ? PRG.errorOnDark : PRG.error}` },
    Disabled: {
      backgroundColor: dark ? PRG.dark : PRG.disabledBg,
      border: `2px solid ${PRG.disabledText}`,
      color: PRG.disabledText,
    },
  };
}

function TextField({ dark, style, value }) {
  return (
    <div className="w-full max-w-[220px] text-left">
      <p
        className="mb-1.5 text-base"
        style={{ fontFamily: FONT.accent, fontWeight: 600, color: dark ? "#FFFFFF" : PRG.ink }}
      >
        Sähköposti
      </p>
      <div
        className="w-full h-11 px-3 flex items-center text-sm rounded-[2px]"
        style={{ fontFamily: FONT.body, ...style }}
      >
        {value}
      </div>
    </div>
  );
}

function FieldTiles({ pairs, className }) {
  return (
    <div className={`grid gap-3 ${className}`}>
      {pairs.map(([dark, state]) => (
        <StateTile key={stateLabel(dark, state)} state={stateLabel(dark, state)} dark={dark}>
          <TextField
            dark={dark}
            style={textFieldStates(dark)[state]}
            value={state === "Error" ? "maija@prg" : "nimi@esimerkki.fi"}
          />
        </StateTile>
      ))}
    </div>
  );
}

function Inputs() {
  const all = allPairs(textFieldStates);
  return (
    <div>
      <GroupLabel>Text field · Surface × State</GroupLabel>
      <FieldTiles pairs={DEFAULT_FIELDS} className="grid-cols-1 md:grid-cols-3" />
      <Disclosure label={`All text field states (${all.length})`}>
        <FieldTiles pairs={all} className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" />
      </Disclosure>
    </div>
  );
}

// Field: the text field with its label, required mark, helper and error message.
function FieldDemo() {
  return (
    <div>
      <GroupLabel>Field · All parts</GroupLabel>
      <div className="rounded-xl bg-white p-5 max-w-[360px]">
        <div className="w-full text-left text-sm">
          <p className="mb-1.5 text-lg" style={{ fontFamily: FONT.accent, fontWeight: 600, color: PRG.ink }}>
            Sähköposti <span style={{ color: PRG.accent, fontFamily: FONT.accent }}>*</span>
          </p>
          <div
            className="w-full h-11 px-3 flex items-center rounded-[2px]"
            style={{ ...textFieldStates(false).Error, fontFamily: FONT.body }}
          >
            maija@prg
          </div>
          <p className="mt-2" style={{ color: PRG.ink, fontFamily: FONT.body }}>Emme jaa osoitetta eteenpäin</p>
          <p className="mt-2 flex items-center gap-2" style={{ color: PRG.error, fontFamily: FONT.body }}>
            <svg viewBox="0 0 16 16" className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <circle cx="8" cy="8" r="6.8" />
              <path d="M8 4.2v4.6M8 10.8v1" />
            </svg>
            Tarkista sähköpostiosoite
          </p>
        </div>
      </div>
    </div>
  );
}

// Activity card, as built in Figma: Surface (Light / Dark) x State (Default / Hover).
function ActivityCard({ dark = false, hover = false }) {
  const accentText = dark ? PRG.accentSoft : PRG.accent;
  return (
    <div
      className="w-full max-w-[280px] p-5 text-left"
      style={{
        backgroundColor: dark ? PRG.ink : PRG.light,
        border: `1px solid ${dark ? PRG.accent : PRG.ink}`,
        boxShadow: hover ? `4px 4px 0 ${dark ? PRG.accentSoft : PRG.ink}` : undefined,
        transform: hover ? "translate(-2px, -2px)" : undefined,
      }}
    >
      <img
        src={prgCardArt}
        alt=""
        className="w-full aspect-[401/232] object-cover select-none"
        style={{ border: `1px solid ${dark ? PRG.accent : PRG.ink}` }}
        loading="lazy"
      />
      <h5 className="mt-4 text-2xl leading-tight" style={{ color: accentText, fontFamily: FONT.display }}>
        Pitchaamo
      </h5>
      <p className="mt-2 text-sm" style={{ color: dark ? PRG.bodyOnDark : PRG.dark, fontFamily: FONT.body }}>
        Avoin ideahautomo, johon kuka tahansa voi tuoda oman peli-ideansa.
        Autamme kehittämään idean selkeäksi ja esiteltävään muotoon.
      </p>
      <span
        className="mt-4 inline-flex items-center gap-1.5 text-sm"
        style={{ color: accentText, fontFamily: FONT.display }}
      >
        Lue lisää <Arrow />
      </span>
    </div>
  );
}

function Cards() {
  const variants = [
    { state: "Light · Default" },
    { state: "Light · Hover", hover: true },
    { state: "Dark · Default", dark: true },
    { state: "Dark · Hover", dark: true, hover: true },
  ];
  return (
    <div>
      <GroupLabel>Card · Surface × State</GroupLabel>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        {variants.map((v) => (
          <StateTile key={v.state} state={v.state}>
            <ActivityCard dark={v.dark} hover={v.hover} />
          </StateTile>
        ))}
      </div>
    </div>
  );
}

export default function DesignSystem() {
  return (
    <motion.div {...fadeUp} className="mt-10 flex flex-col gap-4">
      <Palette />
      <TypeSection />
      <SpacingAndShape />
      <Card title="Components">
        <Takeaway>Every component carries its states and a light and dark surface.</Takeaway>
        <p className="mb-6 max-w-3xl text-sm text-gray-400 leading-relaxed">
          A selection, not the full library: the Figma file holds 50+ components
          and is still growing. These show how states and light and dark
          surfaces are handled.
        </p>
        <div className="space-y-8">
          <Buttons />
          <Inputs />
          <FieldDemo />
          <Cards />
        </div>
      </Card>
    </motion.div>
  );
}
