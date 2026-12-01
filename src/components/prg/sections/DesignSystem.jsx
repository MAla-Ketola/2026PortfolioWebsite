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
        className="w-full rounded-xl flex items-center justify-center p-5 min-h-[96px]"
        style={{ backgroundColor: dark ? PRG.ink : "#FFFFFF" }}
      >
        {children}
      </div>
      <span className="text-[11px] font-bold uppercase tracking-widest text-white/50">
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

function Palette() {
  return (
    <Card title="Colour">
      <div className="space-y-6">
        {prgPalette.map((group) => (
          <div key={group.group}>
            <GroupLabel>{group.group}</GroupLabel>
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04 } } }}
            >
              {group.colors.map((c) => (
                <motion.div
                  key={c.token}
                  variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
                  className="rounded-xl overflow-hidden border border-white/10"
                >
                  <div
                    className="h-20 md:h-24 p-2.5 flex flex-col justify-end gap-0.5"
                    style={{ backgroundColor: c.hex, boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.12)" }}
                  >
                    <ContrastLine bg={c.hex} fg="#FFFFFF" />
                    <ContrastLine bg={c.hex} fg={PRG.ink} />
                  </div>
                  <div className="px-3 py-2 bg-[#0b0b0b]">
                    <div className="text-xs font-bold text-white truncate">{c.token}</div>
                    <code className="text-[11px] text-white/60">{c.hex}</code>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        ))}
      </div>
      <p className="mt-5 text-sm text-gray-400 leading-relaxed border-t border-white/10 pt-4">
        Each swatch shows its contrast ratio with white text and with{" "}
        <code className="text-white/80">bg-ink</code> text. WCAG AA needs 4.5:1 for body
        text and 3:1 for large text.
      </p>
    </Card>
  );
}

/* ── Typography ─────────────────────────────────────────────── */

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

function TypeScale() {
  const [mode, setMode] = useState("web");
  const scale = typeScale[mode];
  const isWeb = mode === "web";

  return (
    <Card title="Type Scale">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-400">
          {Object.entries(FONT_NAME).map(([role, name]) => (
            <span key={role}>
              <span className="text-white/40 uppercase tracking-widest mr-1.5">{role}</span>
              <span className="text-white" style={{ fontFamily: FONT[role] }}>
                {name}
              </span>
            </span>
          ))}
        </div>
        <div className="inline-flex rounded-full border border-white/15 p-1" role="tablist" aria-label="Type scale">
          {["web", "mobile"].map((m) => (
            <button
              key={m}
              role="tab"
              aria-selected={mode === m}
              onClick={() => setMode(m)}
              className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest transition-colors ${
                mode === m ? "bg-white text-black" : "text-white/60 hover:text-white"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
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
    </Card>
  );
}

/* ── Spacing ────────────────────────────────────────────────── */

function Spacing() {
  return (
    <Card title="Spacing">
      <p className="text-xs text-gray-400 mb-4">Bars at true size, in px.</p>
      <div className="space-y-2">
        {spacingScale.map((v) => (
          <div key={v} className="flex items-center gap-4">
            <code className="w-10 flex-shrink-0 text-xs font-bold text-white text-right">{v}</code>
            <div className="h-3 rounded-[1px] max-w-full" style={{ width: v, backgroundColor: PRG.accentSoft }} />
          </div>
        ))}
      </div>
    </Card>
  );
}

/* ── Shape & effects ────────────────────────────────────────── */

function ShapeTile({ token, value, usage, style }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-[72px] h-[72px] flex-shrink-0" style={{ backgroundColor: PRG.light, ...style }} />
      <div className="min-w-0">
        <div className="flex items-baseline gap-2">
          <code className="text-xs font-bold" style={{ color: PRG.accent }}>{token}</code>
          <span className="text-[11px] text-black/50">{value}</span>
        </div>
        {usage && <p className="text-xs text-black/60 leading-snug">{usage}</p>}
      </div>
    </div>
  );
}

function ShapeEffects() {
  return (
    <Card title="Shape and Effects">
      <div className="space-y-6">
        <div>
          <GroupLabel>Border</GroupLabel>
          <div className="rounded-xl bg-white p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {shapeTokens.borders.map((b) => (
              <ShapeTile
                key={b.token}
                token={b.token}
                value={`${b.value}px`}
                usage={b.usage}
                style={{ border: `${b.value}px solid ${PRG.ink}` }}
              />
            ))}
          </div>
        </div>
        <div>
          <GroupLabel>Radius</GroupLabel>
          <div className="rounded-xl bg-white p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {shapeTokens.radii.map((r) => (
              <ShapeTile
                key={r.token}
                token={r.token}
                value={`${r.value}px`}
                usage={r.usage}
                style={{ borderRadius: r.value, border: `1px solid ${PRG.ink}` }}
              />
            ))}
          </div>
        </div>
        <div>
          <GroupLabel>Shadow (x / y / blur)</GroupLabel>
          <div className="rounded-xl bg-white p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {shapeTokens.shadows.map((sh) => (
              <div key={sh.token} className="flex items-center gap-3">
                <div
                  className="w-12 h-12 flex-shrink-0"
                  style={{ backgroundColor: PRG.light, border: `1px solid ${PRG.ink}`, boxShadow: sh.css }}
                />
                <div>
                  <code className="block text-xs font-bold" style={{ color: PRG.accent }}>
                    {sh.token}
                  </code>
                  <span className="text-[11px] text-black/50">{sh.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}

/* ── Components ─────────────────────────────────────────────── */

// Button: Dela Gothic One, radius/xs, border/strong, shadow/hard on hover.
const buttonBase =
  "inline-flex items-center gap-2 px-5 py-3 text-sm whitespace-nowrap rounded-[2px] border-2";
const buttonFont = { fontFamily: FONT.display };

function Buttons() {
  return (
    <div>
      <GroupLabel>Button · State</GroupLabel>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <StateTile state="Default">
          <span className={buttonBase} style={{ ...buttonFont, backgroundColor: PRG.accent, borderColor: PRG.accent, color: "#fff" }}>
            Osallistu <Arrow />
          </span>
        </StateTile>
        <StateTile state="Hover">
          <span
            className={buttonBase}
            style={{
              ...buttonFont,
              backgroundColor: PRG.accentHover,
              borderColor: PRG.accentHover,
              color: "#fff",
              boxShadow: `4px 4px 0 ${PRG.ink}`,
              transform: "translate(-2px, -2px)",
            }}
          >
            Osallistu <Arrow />
          </span>
        </StateTile>
        <StateTile state="Focus">
          <span
            className={buttonBase}
            style={{
              ...buttonFont,
              backgroundColor: PRG.accent,
              borderColor: PRG.accent,
              color: "#fff",
              outline: `2px solid ${PRG.ink}`,
              outlineOffset: 3,
            }}
          >
            Osallistu <Arrow />
          </span>
        </StateTile>
        <StateTile state="Disabled">
          <span
            className={buttonBase}
            style={{ ...buttonFont, backgroundColor: PRG.disabledBg, borderColor: PRG.disabledBg, color: PRG.disabledText }}
          >
            Osallistu <Arrow />
          </span>
        </StateTile>
      </div>
    </div>
  );
}

function InputDemo({ state }) {
  const border = {
    Default: `1.5px solid ${PRG.dark}`,
    Focus: `1.5px solid ${PRG.accent}`,
    Error: `1.5px solid ${PRG.error}`,
    Filled: `1.5px solid ${PRG.dark}`,
  }[state];
  const filled = state === "Filled" || state === "Error";

  return (
    <div className="w-full text-left" style={{ fontFamily: FONT.body }}>
      <span className="block text-xs font-semibold mb-1.5" style={{ color: PRG.ink }}>
        Sähköposti
      </span>
      <div
        className="w-full px-3 py-2.5 text-sm bg-white"
        style={{
          border,
          boxShadow: state === "Focus" ? "0 0 0 3px rgba(180,0,216,0.25)" : undefined,
          color: filled ? PRG.ink : PRG.disabledText,
        }}
      >
        {state === "Filled" ? "maija@prg.fi" : state === "Error" ? "maija@prg" : "nimi@esimerkki.fi"}
        {state === "Focus" && (
          <span className="inline-block w-px h-4 align-middle ml-px animate-pulse" style={{ backgroundColor: PRG.ink }} />
        )}
      </div>
      {state === "Error" && (
        <span className="block text-[11px] mt-1.5 font-bold" style={{ color: PRG.error }}>
          Tarkista sähköpostiosoite
        </span>
      )}
    </div>
  );
}

function Inputs() {
  return (
    <div>
      <GroupLabel>Input · State</GroupLabel>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {["Default", "Focus", "Error", "Filled"].map((s) => (
          <StateTile key={s} state={s}>
            <InputDemo state={s} />
          </StateTile>
        ))}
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
        fontFamily: FONT.body,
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
        otsikko
      </h5>
      <p className="mt-2 text-sm" style={{ color: dark ? PRG.bodyOnDark : PRG.dark }}>
        text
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
      <TypeScale />
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-4 lg:items-start">
        <Spacing />
        <ShapeEffects />
      </div>
      <Card title="Components">
        <div className="space-y-8">
          <Buttons />
          <Inputs />
          <Cards />
        </div>
      </Card>
    </motion.div>
  );
}
