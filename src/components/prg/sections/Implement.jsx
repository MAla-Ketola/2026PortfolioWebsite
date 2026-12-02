import { motion } from "framer-motion";
import { SectionHeader, ShapeBullet } from "../shared/ui";
import {
  implementOpening,
  boardText,
  boardColumns,
  briefText,
  briefSections,
  conventions,
} from "../content";
import { prgGithubBoard } from "../../../assets";
import { palette, bodyText, SubHeading } from "../shared/blocks";

/* Column flow of the delivery board, coded live. */
function BoardFlow() {
  return (
    <motion.div
      className="mt-10 flex flex-col md:flex-row md:items-stretch gap-2 md:gap-0"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
    >
      {/* Each step is a list of lanes: the first step has one lane per product. */}
      {boardColumns.map((lanes, i) => (
        <motion.div
          key={lanes.join()}
          variants={{ hidden: { opacity: 0, x: -8 }, show: { opacity: 1, x: 0 } }}
          className="flex flex-col md:flex-row md:items-center flex-1"
        >
          <div className="flex-1 h-full flex flex-col gap-2">
            {lanes.map((lane) => (
              <div
                key={lane}
                className="flex-1 bg-[#111] border border-white/10 rounded-xl px-4 py-3 flex items-center gap-3"
              >
                <span
                  className="w-3 h-3 rounded-full border-2 flex-shrink-0"
                  style={{ borderColor: palette[i % palette.length] }}
                />
                <span className="text-sm font-bold text-white">{lane}</span>
              </div>
            ))}
          </div>
          {i < boardColumns.length - 1 && (
            <span className="self-center text-white/30 text-lg px-2 rotate-90 md:rotate-0" aria-hidden>
              →
            </span>
          )}
        </motion.div>
      ))}
    </motion.div>
  );
}

/* The structure of a page brief, shown as a GitHub-style issue checklist. */
function BriefIssue() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mt-10 max-w-3xl mx-auto bg-[#0d1117] rounded-[20px] border border-white/10 overflow-hidden shadow-lg"
    >
      <div className="px-5 md:px-6 py-4 border-b border-white/10 flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#238636] px-3 py-1 text-xs font-bold text-white">
          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="currentColor" aria-hidden>
            <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
            <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z" />
          </svg>
          Open
        </span>
        <span className="font-bold text-white">Page brief: Pitchaamo (WEB and MOB)</span>
        <span className="rounded-full border border-[#DB6D28]/60 px-2 py-0.5 text-[11px] font-bold text-[#DB6D28]">
          P1
        </span>
      </div>
      <div className="px-5 md:px-6 py-5">
        <p className="text-[11px] font-bold uppercase tracking-widest text-white/40 mb-4">
          Brief structure
        </p>
        <ul className="space-y-3">
          {briefSections.map((s) => (
            <li key={s} className="flex items-center gap-3">
              <span className="w-4 h-4 rounded border border-white/40 flex-shrink-0" aria-hidden />
              <span className="text-sm md:text-base text-gray-300">{s}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function Implement() {
  return (
    <section id="implement" className="mt-12">
      <SectionHeader label="IMPLEMENT" title="Built to Be Handed Off" color="#FED814" />

      <p className={`${bodyText} mt-8`}>{implementOpening}</p>

      {/* Part A: How work moves */}
      <SubHeading>How Work Moves</SubHeading>

      <p className={bodyText}>{boardText}</p>

      <BoardFlow />

      <motion.figure
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-4 bg-[#111] rounded-[20px] border border-white/10 overflow-hidden shadow-lg"
      >
        <img
          src={prgGithubBoard}
          alt="The Web UI/UX GitHub Projects board, with the Pitchaamo, Creative Crossroads and Design System cards in the In Progress column"
          className="w-full h-auto select-none"
          loading="lazy"
        />
        <figcaption className="flex items-center justify-between gap-3 px-5 py-3 border-t border-white/10">
          <span className="text-sm text-gray-400">
            The team&rsquo;s GitHub Projects board: one card per page, with owners assigned as work starts.
          </span>
          <a
            href={prgGithubBoard}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 text-[10px] font-bold uppercase tracking-widest text-white/60 hover:text-white"
          >
            Full size ↗
          </a>
        </figcaption>
      </motion.figure>

      {/* Part B: How I hand a page to a designer */}
      <SubHeading className="mt-24">How I Hand a Page to a Designer</SubHeading>

      <p className={bodyText}>{briefText}</p>

      <BriefIssue />

      {/* Part C: Conventions */}
      <SubHeading className="mt-24">The Conventions That Keep It Consistent</SubHeading>

      <motion.div
        className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
      >
        {conventions.map((text, i) => (
          <motion.div
            key={text}
            variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
            className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors flex gap-3"
          >
            <span className="mt-1 flex-shrink-0">
              <ShapeBullet type="star" color={palette[i % palette.length]} />
            </span>
            <p className="text-sm md:text-base text-gray-300 leading-relaxed">{text}</p>
          </motion.div>
        ))}
      </motion.div>

    </section>
  );
}
