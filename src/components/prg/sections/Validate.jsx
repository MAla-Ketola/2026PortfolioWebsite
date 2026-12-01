import { motion } from "framer-motion";
import { SectionHeader, Card } from "../shared/ui";
import { validateOpening, provenSoFar, lessons, whatsNext, status } from "../content";
import { palette, bodyText, SubHeading, InProgressCard } from "../shared/blocks";

export default function Validate() {
  return (
    <section id="validate" className="mt-12">
      <SectionHeader label="VALIDATE" title="Where It Stands, and What's Next" color="#01D6FB" />

      <p className={`${bodyText} mt-8`}>{validateOpening}</p>

      {/* Proven so far */}
      <SubHeading>Proven So Far</SubHeading>

      <motion.div
        className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
        }}
      >
        {provenSoFar.map((text) => (
          <motion.div
            key={text}
            variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
          >
            <Card className="h-full">
              <div className="text-3xl mb-4" style={{ color: "#25E995" }}>✓</div>
              <p className="text-base text-white/90 leading-relaxed">{text}</p>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* What I learned */}
      <SubHeading>What I Learned</SubHeading>

      <motion.div
        className="mt-8 max-w-3xl mx-auto"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
        }}
      >
        <ul className="space-y-6">
          {lessons.map((lesson) => (
            <motion.li
              key={lesson}
              variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}
              transition={{ duration: 0.4 }}
              className="flex items-start gap-4"
            >
              <span className="text-2xl flex-shrink-0">💡</span>
              <p className="text-lg text-gray-400 leading-relaxed">{lesson}</p>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      {/* What's next */}
      <SubHeading>What&rsquo;s Next</SubHeading>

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
          {whatsNext.map((text, i, arr) => (
            <motion.div
              key={text}
              variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
              className={`flex items-start gap-4 p-5 md:p-6 ${i < arr.length - 1 ? "border-b border-white/10" : ""}`}
            >
              <span
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-sm font-black text-black flex-shrink-0"
                style={{ backgroundColor: palette[i % palette.length] }}
              >
                {i + 1}
              </span>
              <p className="flex-1 text-base text-gray-300 leading-relaxed pt-1">{text}</p>
            </motion.div>
          ))}
        </Card>
      </motion.div>

      <InProgressCard>{status}</InProgressCard>
    </section>
  );
}
