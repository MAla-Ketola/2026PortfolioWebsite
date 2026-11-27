import { motion } from "framer-motion";
import { SectionHeader, Card, ShapeBullet } from "../shared/ui";
import { palette, paletteNote, typography, typographyNote, siteStructure, contentStrategy } from "../content";
import { dronykLogo, dronykSiteMap, dronykMoodboard } from "../../../assets";

const moodboardTakeaways = [
  {
    title: "Dark, Editorial Photography",
    desc: "High-contrast, moodily lit action shots instead of bright generic stock photos — a natural fit for the DSC Gold-on-Dark palette.",
  },
  {
    title: "Bold, Oversized Headlines",
    desc: "Short, punchy phrases (\"Play Hard, Go Further\", \"Join The Game\") in heavy sans-serif type — the same instinct behind \"Elevate Your Game.\"",
  },
  {
    title: "Stat Strips & Accent CTAs",
    desc: "Match results and player stats paired with a single bold accent colour for CTAs — echoed in the animated stats strip and gold Book Now buttons.",
  },
];

const accentPalette = ["#25E995", "#F087FE", "#8C52FD", "#FED814", "#01D6FB", "#F844C2"];

const uiButtons = [
  {
    label: "Book Now",
    padding: "px-5 py-2.5",
    text: "text-xs",
    default: { background: "#FFC200", color: "#0C0C0C" },
    hover: { background: "#0C0C0C", color: "#FFC200" },
  },
  {
    label: "Book Your First Session",
    padding: "px-7 py-4",
    text: "text-sm",
    span: "col-span-2",
    default: { background: "#FFC200", color: "#0C0C0C" },
    hover: { background: "#0C0C0C", color: "#FFC200", boxShadow: "0 0 24px rgba(255,194,0,0.35)" },
  },
  {
    label: "View Services",
    padding: "px-5 py-2.5",
    text: "text-xs",
    default: { background: "transparent", color: "#FFFFFF", border: "2px solid #1A72D5" },
    hover: { background: "#1A72D5", color: "#FFFFFF", border: "2px solid #1A72D5" },
  },
  {
    label: "View Services",
    padding: "px-5 py-2.5",
    text: "text-xs",
    default: { background: "transparent", color: "#FFC200", border: "2px solid #FFC200" },
    hover: { background: "#FFC200", color: "#0C0C0C", border: "2px solid #FFC200" },
  },
];

const uiLinks = [
  { label: "Book Now →", color: "#FFC200" },
  { label: "Book Now →", color: "#1A72D5" },
];

const uiNavLink = { label: "Home", default: "rgba(255,255,255,0.55)", hover: "#FFC200" };

const socialPlatforms = [
  {
    name: "Instagram",
    path: "M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.703.01 5.556 0 5.83 0 8.001c0 2.172.01 2.445.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.83 16 8 16s2.445-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8c0-2.172-.01-2.445-.048-3.298-.04-.851-.175-1.433-.372-1.942a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.171 0 8 0Zm0 1.442c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.232s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.275-.843.039-1.096.047-3.232.047s-2.39-.008-3.233-.047c-.78-.035-1.203-.166-1.485-.275a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.232s.008-2.389.046-3.232c.036-.78.166-1.204.276-1.485.145-.374.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.275.843-.039 1.096-.046 3.233-.046ZM8 3.892a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217Zm0 6.775a2.667 2.667 0 1 1 0-5.333 2.667 2.667 0 0 1 0 5.333Zm5.23-6.937a.96.96 0 1 1-1.92 0 .96.96 0 0 1 1.92 0Z",
  },
  {
    name: "TikTok",
    path: "M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3V0Z",
  },
  {
    name: "Facebook",
    path: "M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.994 0-1.304.62-1.304 1.257v1.51h2.219l-.355 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951Z",
  },
  {
    name: "YouTube",
    path: "M8.051 1.999h.089c.822.003 4.987.033 6.11.335a2.01 2.01 0 0 1 1.415 1.42c.101.38.172.883.22 1.402l.01.104.022.26.008.104c.065.914.073 1.77.074 1.957v.075c-.001.194-.01 1.108-.082 2.06l-.008.105-.009.104c-.05.572-.124 1.14-.235 1.558a2.007 2.007 0 0 1-1.415 1.42c-1.16.312-5.569.334-6.183.335h-.142c-.309 0-1.587-.006-2.927-.052l-.17-.006-.087-.004-.171-.007-.171-.007c-1.11-.049-2.167-.128-2.654-.26a2.007 2.007 0 0 1-1.415-1.419c-.111-.417-.185-.986-.235-1.558L.09 9.82l-.008-.104A31.4 31.4 0 0 1 0 7.68v-.123c.002-.215.01-.958.064-1.778l.007-.103.003-.052.008-.104.022-.26.01-.104c.048-.519.119-1.023.22-1.402a2.007 2.007 0 0 1 1.415-1.42c.487-.13 1.544-.21 2.654-.26l.17-.007.172-.006.086-.003.171-.007A99.788 99.788 0 0 1 7.858 2h.193Zm-1.62 3.4v3.545l3.038-1.771-3.037-1.774Z",
  },
];

export default function Ideate() {
  return (
    <section id="ideate" className="mt-12">
      <SectionHeader label="IDEATE" title="Design Direction" color="#F087FE" />

      <h3
        className="text-2xl md:text-4xl font-black text-white mt-12 uppercase tracking-tight text-center"
        style={{ fontFamily: "'Milkyway', sans-serif" }}
      >
        Bold on the Court, Warm Off It
      </h3>

      <p className="mt-4 max-w-3xl text-lg text-gray-400 leading-relaxed text-center mx-auto">
        Before designing anything, a handful of basketball-brand references
        were pulled together alongside Luca's own session photography —
        mixing inspiration with the real thing to pin down what "court
        energy" should actually look like:
      </p>

      <img
        src={dronykMoodboard}
        alt="Aesthetic moodboard: basketball site inspiration references mixed with Luca's session photography, plus the DSC colour palette"
        className="w-full h-auto object-cover select-none mt-10 rounded-[20px]"
        loading="lazy"
      />

      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        {moodboardTakeaways.map((item) => (
          <Card key={item.title}>
            <h4 className="font-bold text-white text-base mb-2">{item.title}</h4>
            <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
          </Card>
        ))}
      </div>

      <p className="mt-12 max-w-3xl text-lg text-gray-400 leading-relaxed text-center mx-auto">
        Luca's logo was designed for a dark background, so the theme mixes
        dark and light sections — playing to the logo's strengths while
        keeping content sections accessible and easy to read.
      </p>

      <p className="mt-12 max-w-3xl text-lg text-gray-400 leading-relaxed text-center mx-auto">
        From these references, here's the system I built:
      </p>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-4">
        <div className="flex flex-col gap-4">
          <Card title="Typography">
            <div className="space-y-3">
              {typography.map((t, i) => (
                <div key={i} className="flex items-baseline justify-between gap-3 flex-wrap">
                  <span className="text-sm font-bold text-white">{t.role}</span>
                  <span className="text-xs text-gray-400 text-right">
                    {t.font} &middot; {t.weight}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm text-gray-400 leading-relaxed border-t border-white/10 pt-4">
              {typographyNote}
            </p>
          </Card>

          <Card title="Logo">
            <div className="flex items-center justify-center gap-4">
              <div className="bg-white rounded-xl p-4 w-28 h-28 flex items-center justify-center flex-shrink-0">
                <img
                  src={dronykLogo}
                  alt="Dronyk Skills Coaching logo"
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>
              <div
                className="rounded-xl p-4 w-28 h-28 flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: "#0C0C0C" }}
              >
                <img
                  src={dronykLogo}
                  alt="Dronyk Skills Coaching logo on dark background"
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>
            </div>
          </Card>

          <Card title="Buttons & UI States">
            <div className="space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-3">
                  Buttons — Default / Hover
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {uiButtons.map((btn, i) => (
                    <div key={i} className={`flex flex-col gap-2 ${btn.span || ""}`}>
                      <span
                        className={`text-center font-black uppercase tracking-wide rounded-md leading-tight ${btn.padding} ${btn.text}`}
                        style={btn.default}
                      >
                        {btn.label}
                      </span>
                      <span
                        className={`text-center font-black uppercase tracking-wide rounded-md leading-tight ${btn.padding} ${btn.text}`}
                        style={btn.hover}
                      >
                        {btn.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-3">
                  Text Links
                </p>
                <div className="flex flex-wrap gap-x-8 gap-y-3">
                  {uiLinks.map((link, i) => (
                    <div key={i} className="flex items-center gap-4 text-sm font-bold uppercase tracking-wide">
                      <span style={{ color: link.color }}>{link.label}</span>
                      <span style={{ color: link.color }} className="underline underline-offset-4">
                        {link.label}
                      </span>
                    </div>
                  ))}
                  <div className="flex items-center gap-4 text-sm font-bold uppercase tracking-wide">
                    <span style={{ color: uiNavLink.default }}>{uiNavLink.label}</span>
                    <span style={{ color: uiNavLink.hover }}>{uiNavLink.label}</span>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-3">
                  Social Icons
                </p>
                <div className="flex flex-wrap gap-4">
                  {socialPlatforms.map((s) => (
                    <div key={s.name} className="flex items-center gap-2">
                      <span
                        className="w-11 h-11 rounded-full flex items-center justify-center border-2"
                        style={{ borderColor: "#FFC200", color: "#FFC200" }}
                      >
                        <svg viewBox="0 0 16 16" fill="currentColor" className="w-5 h-5">
                          <path d={s.path} />
                        </svg>
                      </span>
                      <span
                        className="w-11 h-11 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: "#FFC200", color: "#0C0C0C" }}
                      >
                        <svg viewBox="0 0 16 16" fill="currentColor" className="w-5 h-5">
                          <path d={s.path} />
                        </svg>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>

        <Card title="Colour Palette" className="h-full">
          <div className="space-y-5">
            {palette.map((group) => (
              <div key={group.group}>
                <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-3">
                  {group.group}
                </p>
                <div className="space-y-3">
                  {group.colors.map((c, i) => (
                    <div key={`${group.group}-${i}`} className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-lg flex-shrink-0 border border-white/10"
                        style={{ backgroundColor: c.hex }}
                      />
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2">
                          <span className="text-sm font-bold text-white">{c.name}</span>
                          <code className="text-xs text-white/60">{c.hex}</code>
                        </div>
                        <p className="text-xs text-gray-400 leading-relaxed truncate">{c.usage}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm text-gray-400 leading-relaxed border-t border-white/10 pt-4">
            {paletteNote}
          </p>
        </Card>
      </div>

      {/* Content strategy */}
      <h3
        className="text-2xl md:text-4xl font-black text-white mt-20 uppercase tracking-tight text-center"
        style={{ fontFamily: "'Milkyway', sans-serif" }}
      >
        Content Strategy Decisions
      </h3>

      <p className="mt-4 max-w-3xl text-lg text-gray-400 leading-relaxed text-center mx-auto mb-10">
        Four decisions shaped how the site's content was organised:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {contentStrategy.map((item, i) => (
          <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors">
            <div className="flex items-center gap-3 mb-2">
              <ShapeBullet type="star" color={accentPalette[i % accentPalette.length]} />
              <span className="font-bold text-white">{item.title}</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Site structure */}
      <h3
        className="text-2xl md:text-4xl font-black text-white mt-20 uppercase tracking-tight text-center"
        style={{ fontFamily: "'Milkyway', sans-serif" }}
      >
        Site Structure
      </h3>

      <p className="mt-4 max-w-3xl text-lg text-gray-400 leading-relaxed text-center mx-auto mb-10">
        Five pages, each built for desktop (1440px) and mobile (390px):
      </p>

      <motion.figure
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-6"
      >
        <div className="w-full overflow-hidden rounded-[20px] bg-white shadow-lg p-5">
          <img
            src={dronykSiteMap}
            alt="Dronyk Skills Coaching site map"
            className="w-full h-auto object-contain select-none"
            loading="lazy"
          />
        </div>
      </motion.figure>

      <motion.div
        className="rounded-[20px] overflow-hidden border border-white/10"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.06 } },
        }}
      >
        {siteStructure.map((row, i, arr) => (
          <motion.div
            key={row.page}
            variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
            className={`flex flex-col md:flex-row md:items-baseline gap-1 md:gap-6 p-5 md:p-6 bg-[#111] ${i < arr.length - 1 ? "border-b border-white/10" : ""}`}
          >
            <span
              className="font-black text-sm uppercase tracking-wider w-full md:w-32 flex-shrink-0"
              style={{ color: accentPalette[i % accentPalette.length] }}
            >
              {row.page}
            </span>
            <p className="text-sm text-gray-400 leading-relaxed">{row.sections}</p>
          </motion.div>
        ))}
      </motion.div>

      <p className="mt-6 max-w-3xl text-sm text-gray-500 leading-relaxed text-center mx-auto">
        Navigation: Home &middot; About &middot; Services &middot; Booking &middot; Contact + a gold Book Now button.
      </p>
    </section>
  );
}
