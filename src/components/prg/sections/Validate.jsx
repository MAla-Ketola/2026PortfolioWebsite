import { motion } from "framer-motion";
import { SectionHeader, Card, ShapeBullet } from "../shared/ui";
import {
  validateOpening,
  sequencing,
  doneSoFar,
  earlySignals,
  earlySignalsNote,
  testingIntro,
  testingTasks,
  testingLimits,
  measuresIntro,
  measures,
  lessons,
  whatsNext,
} from "../content";
import { palette, bodyText, SubHeading } from "../shared/blocks";

const MEASURE_LABELS = { success: "Success looks like", measure: "What I will measure" };

const listMotion = {
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, amount: 0.15 },
  variants: {
    hidden: {},
    show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
  },
};

const itemMotion = {
  variants: { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } },
};

function NumberedCard({ items }) {
  return (
    <motion.div className="mt-8" {...listMotion}>
      <Card>
        <ol>
          {items.map((item, i) => (
            <motion.li
              key={i}
              {...itemMotion}
              className={`flex items-start gap-4 p-5 md:p-6 ${i < items.length - 1 ? "border-b border-white/10" : ""}`}
            >
              <span
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-sm font-black text-black flex-shrink-0"
                style={{ backgroundColor: palette[i % palette.length] }}
              >
                {i + 1}
              </span>
              <p className="flex-1 text-base text-gray-300 leading-relaxed pt-1">{item}</p>
            </motion.li>
          ))}
        </ol>
      </Card>
    </motion.div>
  );
}

/* A table from 600px up, and one stacked card per job below that. */
function MeasuresTable() {
  return (
    <div className="mt-8">
      <div className="hidden min-[600px]:block">
        <Card>
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-white/60">
                <th scope="col" className="w-1/4 p-4 font-bold">Job</th>
                <th scope="col" className="p-4 font-bold">{MEASURE_LABELS.success}</th>
                <th scope="col" className="p-4 font-bold">{MEASURE_LABELS.measure}</th>
              </tr>
            </thead>
            <tbody>
              {measures.map((row) => (
                <tr key={row.job} className="border-b border-white/10 last:border-0 align-top">
                  <th scope="row" className="p-4 font-bold text-white">{row.job}</th>
                  <td className="p-4 text-gray-300 leading-relaxed">{row.success}</td>
                  <td className="p-4 text-gray-300 leading-relaxed">{row.measure}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>

      <div className="space-y-4 min-[600px]:hidden">
        {measures.map((row) => (
          <Card key={row.job}>
            <h4 className="font-bold text-white text-base">{row.job}</h4>
            <dl className="mt-3 space-y-3">
              {Object.entries(MEASURE_LABELS).map(([key, label]) => (
                <div key={key}>
                  <dt className="text-xs font-bold uppercase tracking-wider text-white/60">{label}</dt>
                  <dd className="mt-1 text-base text-gray-300 leading-relaxed">{row[key]}</dd>
                </div>
              ))}
            </dl>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default function Validate() {
  return (
    <section id="validate" className="mt-12">
      <SectionHeader label="VALIDATE" title="Where It Stands, and What's Next" color="#01D6FB" />

      <p className={`${bodyText} mt-8`}>{validateOpening}</p>

      <SubHeading>How I Sequenced It</SubHeading>

      <p className={bodyText}>{sequencing}</p>

      <SubHeading>Done So Far</SubHeading>

      <motion.div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4" {...listMotion}>
        {doneSoFar.map((text) => (
          <motion.div key={text} {...itemMotion}>
            <Card className="h-full">
              <div className="text-3xl mb-4" style={{ color: "#25E995" }}>✓</div>
              <p className="text-base text-white/90 leading-relaxed">{text}</p>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <SubHeading>Early Signals</SubHeading>

      <motion.div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4" {...listMotion}>
        {earlySignals.map(({ lead, text }) => (
          <motion.div key={lead} {...itemMotion}>
            <Card className="h-full">
              <div className="mb-4">
                <ShapeBullet type="star" color="#FED814" />
              </div>
              <p className="text-base text-white/90 leading-relaxed">
                <strong className="text-white">{lead}</strong> {text}
              </p>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <p className="mt-6 max-w-3xl mx-auto text-sm text-gray-400 leading-relaxed text-center">
        {earlySignalsNote}
      </p>

      <SubHeading>Coming Next: User Testing</SubHeading>

      <p className={bodyText}>{testingIntro}</p>

      <NumberedCard
        items={testingTasks.map(({ task, goal }) => (
          <>
            <span className="font-bold text-white">&quot;{task}&quot;</span> ({goal})
          </>
        ))}
      />

      <p className={bodyText}>{testingLimits}</p>

      <p className={bodyText}>The results will be added here.</p>

      <SubHeading>How I Will Know It Works</SubHeading>

      <p className={bodyText}>{measuresIntro}</p>

      <MeasuresTable />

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

      <SubHeading>What&rsquo;s Next</SubHeading>

      <NumberedCard items={whatsNext} />
    </section>
  );
}
