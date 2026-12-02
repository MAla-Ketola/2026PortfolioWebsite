import { motion } from "framer-motion";
import { SectionHeader, Card } from "../shared/ui";
import { stakes, keyStats, siteJobs, sitemapText } from "../content";
import { prgSitemap } from "../../../assets";
import { palette, bodyText, SubHeading } from "../shared/blocks";

export default function Define() {
  return (
    <section id="define" className="mt-12">
      <SectionHeader label="DEFINE" title="Starting from a Blank Slate" color="#25E995" />

      <motion.div
        className="mt-10 flex flex-wrap justify-center gap-x-10 gap-y-6"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
        }}
      >
        {keyStats.map((s, i) => (
          <motion.div
            key={s.label}
            variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
            className="text-center"
          >
            <div
              className="text-4xl md:text-5xl font-black tracking-tight"
              style={{ color: palette[i % palette.length], fontFamily: "'Milkyway', sans-serif" }}
            >
              {s.value}
            </div>
            <div className="mt-1 text-xs md:text-sm text-gray-400 uppercase tracking-wide">
              {s.label}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Subsection: The Stakes */}
      <SubHeading className="mt-12">The Stakes</SubHeading>

      <p className={bodyText}>{stakes}</p>

      {/* Subsection: My Role and the Decision */}
      <SubHeading>My Role and the Decision</SubHeading>

      <p className={bodyText}>
        I lead PRG&rsquo;s UI/UX design team: six designers, three on the
        websites and three on the game. I stepped into the lead role without a
        formal handover. The PRG site was only just getting started, from a
        blank slate.
      </p>

      <p className={bodyText}>
        The first real decision was where to begin: design finished pages
        quickly, or build a shared foundation the team could build on. With a
        team about to produce 14 more pages,{" "}
        <strong className="text-[#F087FE]">I chose the foundation</strong>,
        because without shared components and tokens a brand new site drifts
        into inconsistency within weeks.
      </p>

      {/* Subsection: What the Site Has to Do */}
      <SubHeading className="mt-24">What the Site Has to Do</SubHeading>

      <p className={bodyText}>
        The site has{" "}
        <strong className="text-[#F087FE]">three jobs</strong>:
      </p>

      <motion.div
        className="mt-8"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
        }}
      >
        <Card>
          {siteJobs.map((item, i, arr) => (
            <motion.div
              key={item.title}
              variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
              className={`flex gap-4 p-5 md:p-6 ${i < arr.length - 1 ? "border-b border-white/10" : ""}`}
            >
              <span
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-sm font-black text-black flex-shrink-0 mt-0.5"
                style={{ backgroundColor: palette[i % palette.length] }}
              >
                {i + 1}
              </span>
              <div className="flex-1 md:grid md:grid-cols-[5fr_8fr] md:gap-8">
                <h4 className="font-bold text-white text-base leading-snug">
                  {item.title}
                </h4>
                <p className="mt-1 md:mt-0 text-sm text-gray-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </Card>
      </motion.div>

      {/* Subsection: The Scope (sitemap) */}
      <SubHeading className="mt-24">The Scope</SubHeading>

      <p className={bodyText}>{sitemapText}</p>

      <motion.figure
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-10 bg-[#111] rounded-[20px] border border-white/10 overflow-hidden shadow-lg"
      >
        <div className="overflow-x-auto bg-[#F8F8F8]" tabIndex={0} aria-label="PRG sitemap, scrolls sideways">
          <img
            src={prgSitemap}
            alt="PRG sitemap: the front page, six main navigation items, 14 subpages and six subpage sections"
            className="h-auto max-w-none w-[1400px] md:w-[2000px] select-none"
            loading="lazy"
          />
        </div>
        <figcaption className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-t border-white/10">
          <span className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-400">
            {[
              ["#F9C4E8", "Front page"],
              ["#BFE0FA", "Main navigation"],
              ["#FCE6B8", "Subpage"],
              ["#C8F0CF", "Subpage section"],
            ].map(([c, l]) => (
              <span key={l} className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: c }} />
                {l}
              </span>
            ))}
          </span>
          <span className="flex items-center gap-4 flex-shrink-0">
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Scroll ↔</span>
            <a
              href={prgSitemap}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] font-bold uppercase tracking-widest text-white/60 hover:text-white"
            >
              Full size ↗
            </a>
          </span>
        </figcaption>
      </motion.figure>
    </section>
  );
}
