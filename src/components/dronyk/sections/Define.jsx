import { motion } from "framer-motion";
import { SectionHeader, Card } from "../shared/ui";
import { client, keyStats, problems, goals, goalsParagraph, competitors, positioning, interview, discoveryPoints } from "../content";
import { dronykCoachMaitland, dronykM14Hoops, dronykTGK } from "../../../assets";

const competitorImages = [dronykCoachMaitland, dronykM14Hoops, dronykTGK];

const palette = ["#25E995", "#F087FE", "#8C52FD", "#FED814", "#01D6FB", "#F844C2"];

const goalItems = goals.map((title, i) => ({
  title,
  desc: (goalsParagraph && goalsParagraph[i]) || "",
}));

export default function Define() {
  return (
    <section id="define" className="mt-12">
      <SectionHeader label="DEFINE" title="The Client & The Problem" color="#25E995" />

      {/* Subsection: The Client */}
      <h3
        className="text-2xl md:text-4xl font-black text-white mt-12 uppercase tracking-tight text-center"
        style={{ fontFamily: "'Milkyway', sans-serif" }}
      >
        The Client
      </h3>

      <p className="mt-4 max-w-3xl text-lg text-gray-400 leading-relaxed text-center mx-auto">
        {client}
      </p>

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
              className="text-3xl md:text-4xl font-black tracking-tight"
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

      {/* Subsection: Discovery Approach */}
      <h3
        className="text-2xl md:text-4xl font-black text-white mt-16 uppercase tracking-tight text-center"
        style={{ fontFamily: "'Milkyway', sans-serif" }}
      >
        Discovery: Email First, Meeting Later
      </h3>

      <p className="mt-4 max-w-3xl text-lg text-gray-400 leading-relaxed text-center mx-auto">
        The initial brief came from a voice conversation. Rather than jumping
        straight into a kick-off call, I decided to send a
        structured onboarding email first:
      </p>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
        {discoveryPoints.map((item, i) => (
          <Card key={i} className="h-full">
            <div className="p-6 flex flex-col gap-3 h-full">
              <span className="text-4xl">{item.emoji}</span>
              <h4 className="font-bold text-white text-base">{item.title}</h4>
              <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Subsection: The Problem */}
      <h3
        className="text-2xl md:text-4xl font-black text-white mt-16 uppercase tracking-tight text-center"
        style={{ fontFamily: "'Milkyway', sans-serif" }}
      >
        The Problem
      </h3>

      <p className="mt-4 max-w-3xl text-lg text-gray-400 leading-relaxed text-center mx-auto">
        Luca's Setmore booking page already linked out to his Google reviews
        and Instagram — the tools worked. What he didn't have was a
        professional website of his own:
      </p>

      {/* Problem Cards */}
      <motion.div
        className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
        }}
      >
        {problems.map((text, i) => (
          <motion.div
            key={i}
            variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
          >
            <Card className="h-full">
              <div className="p-5 min-h-[160px] flex flex-col">
                <span
                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-sm font-black text-black mb-4 self-start flex-shrink-0"
                  style={{ backgroundColor: palette[i % palette.length] }}
                >
                  {i + 1}
                </span>
                <p className="text-base md:text-lg text-white/90 leading-relaxed text-center flex-1 flex items-center justify-center">
                  {text}
                </p>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Client ask */}
      <div className="mt-16 bg-[#111] rounded-[20px] border border-white/10 p-8 md:p-12 relative overflow-hidden">
        <h4 className="relative z-10 text-center font-bold text-white text-xl mb-8">
          What Luca asked for, in his own words
        </h4>
        <span
          className="absolute z-0 top-3 left-3 md:top-6 md:left-6 text-5xl md:text-7xl font-black leading-none select-none pointer-events-none"
          style={{ color: "#FED814", opacity: 0.7 }}
        >
          "
        </span>
        <span
          className="absolute z-0 bottom-1 right-3 md:bottom-4 md:right-6 text-5xl md:text-7xl font-black leading-none select-none pointer-events-none"
          style={{ color: "#FED814", opacity: 0.7 }}
        >
          "
        </span>
        <div className="relative z-10 space-y-6">
          {interview.map((quote, i) => (
            <p
              key={i}
              className="text-center text-gray-400 text-base md:text-lg leading-relaxed max-w-2xl mx-auto"
            >
              {quote}
            </p>
          ))}
        </div>
      </div>

      {/* Subsection: Goals */}
      <h3
        className="text-2xl md:text-4xl font-black text-white mt-24 uppercase tracking-tight text-center"
        style={{ fontFamily: "'Milkyway', sans-serif" }}
      >
        Goals
      </h3>

      <p className="mt-4 max-w-3xl text-lg text-gray-400 leading-relaxed text-center mx-auto">
        To address these issues, I set out{" "}
        <strong className="text-[#F087FE]">three focused goals</strong>:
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
          {goalItems.map((item, i, arr) => (
            <motion.div
              key={i}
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

      {/* Competitive Landscape */}
      <h3
        className="text-2xl md:text-4xl font-black text-white mt-24 uppercase tracking-tight text-center"
        style={{ fontFamily: "'Milkyway', sans-serif" }}
      >
        Competitive Landscape
      </h3>

      <p className="mt-4 max-w-3xl text-lg text-gray-400 leading-relaxed text-center mx-auto">
        I analysed{" "}
        <strong className="text-[#F087FE]">three coach and academy sites Luca liked</strong>{" "}
        in depth before any design work began:
      </p>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        {competitors.map((c, i) => (
          <div
            key={i}
            className="bg-[#111] rounded-[20px] border border-white/10 overflow-hidden"
          >
            <img
              src={competitorImages[i]}
              alt={`${c.name} website`}
              className="w-full h-auto object-cover select-none"
              loading="lazy"
            />
            <div className="p-5">
            <div className="text-base font-bold text-white">{c.name}</div>
            <div className="text-xs text-white/40 mb-3">{c.url}</div>
            <p className="text-sm text-gray-400 leading-relaxed">{c.notes}</p>
            {c.takeaway && (
              <div className="mt-4 border-l-2 border-[#FED814] pl-3 flex items-start gap-2">
                <span className="text-base leading-none mt-0.5">🔍</span>
                <p className="text-sm text-gray-400 leading-relaxed">
                  <span className="font-bold text-white">Key takeaway:</span> {c.takeaway}
                </p>
              </div>
            )}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-8 max-w-3xl text-lg text-gray-400 leading-relaxed text-center mx-auto">
        {positioning}
      </p>
    </section>
  );
}
