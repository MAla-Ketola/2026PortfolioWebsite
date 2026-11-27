import { motion } from "framer-motion";
import { SectionHeader, Card, CTAButton } from "../shared/ui";
import {
  deploymentPoints,
  nextSteps,
  clientFeedback,
  wentWellText,
  opportunitiesText,
  lessonsFull,
} from "../content";
import { dronykMobile } from "../../../assets";

const accentPalette = ["#25E995", "#F087FE", "#8C52FD", "#FED814", "#01D6FB", "#F844C2"];

export default function Validate() {
  return (
    <section id="validate" className="mt-12">
      <SectionHeader label="VALIDATE" title="Launch & Reflections" color="#01D6FB" />

      {/* Opening pull quote */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-10 bg-[#111] rounded-[20px] border border-white/10 p-8 md:p-14 relative overflow-hidden text-center"
      >
        <span
          className="absolute z-0 top-3 left-3 md:top-6 md:left-6 text-6xl md:text-8xl font-black leading-none select-none pointer-events-none"
          style={{ color: "#01D6FB", opacity: 0.7 }}
        >
          "
        </span>
        <span
          className="absolute z-0 bottom-1 right-3 md:bottom-4 md:right-6 text-6xl md:text-8xl font-black leading-none select-none pointer-events-none"
          style={{ color: "#01D6FB", opacity: 0.7 }}
        >
          "
        </span>
        <p className="relative z-10 text-xl md:text-3xl font-bold text-white leading-snug max-w-3xl mx-auto">
          {clientFeedback[0]}
        </p>
        <p
          className="relative z-10 mt-5 text-sm md:text-base font-bold uppercase tracking-widest"
          style={{ color: "#01D6FB" }}
        >
          — Luca Dronyk
        </p>
      </motion.div>

      <p className="mt-8 max-w-2xl text-lg text-gray-400 leading-relaxed text-center mx-auto">
        That's the reaction a deployment built and locked down end-to-end
        earns — here's what shipped:
      </p>

      <motion.figure
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-10"
      >
        <div className="w-full overflow-hidden rounded-[20px] shadow-lg">
          <img
            src={dronykMobile}
            alt="Dronyk Skills Coaching mobile website screens"
            className="w-full h-auto object-cover select-none"
            loading="lazy"
          />
        </div>
      </motion.figure>

      <div className="mt-10 flex justify-center">
        <CTAButton
          href="https://dronykskillscoaching.co.uk"
          target="_blank"
          label="View live Dronyk Skills Coaching website"
        >
          View Live Website
        </CTAButton>
      </div>

      {/* Deployment grid */}
      <motion.div
        className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
        }}
      >
        {deploymentPoints.map((item, i) => (
          <motion.div
            key={item.title}
            variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
          >
            <Card className="h-full">
              <span className="text-xs font-bold uppercase tracking-widest" style={{ color: accentPalette[i % accentPalette.length] }}>
                {item.title}
              </span>
              <p className="mt-2 text-sm text-white/90 leading-relaxed">{item.detail}</p>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Client feedback — closing beat */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-8 bg-[#111] rounded-[20px] border border-white/10 p-8 md:p-10 text-center"
      >
        <p className="text-base md:text-lg text-gray-400 leading-relaxed max-w-2xl mx-auto">
          {clientFeedback[1]}
        </p>
        <p
          className="mt-4 text-xs md:text-sm font-bold uppercase tracking-widest"
          style={{ color: "#01D6FB" }}
        >
          — Luca Dronyk
        </p>
      </motion.div>

      {/* What's coming next */}
      <h3
        className="text-2xl md:text-4xl font-black text-white mt-20 uppercase tracking-tight text-center"
        style={{ fontFamily: "'Milkyway', sans-serif" }}
      >
        What's Coming Next
      </h3>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        {nextSteps.map((item) => (
          <Card key={item.title} title={`${item.emoji} ${item.title}`}>
            <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
          </Card>
        ))}
      </div>

      {/* Reflections */}
      <h3
        className="text-2xl md:text-4xl font-black text-white mt-20 uppercase tracking-tight text-center"
        style={{ fontFamily: "'Milkyway', sans-serif" }}
      >
        Reflections & Next Steps
      </h3>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="h-full">
          <div className="text-3xl mb-4" style={{ color: "#25E995" }}>✓</div>
          <h4 className="font-bold text-white text-lg mb-3">What Went Well</h4>
          <p className="text-sm text-gray-400 leading-relaxed">{wentWellText}</p>
        </Card>
        <Card className="h-full">
          <div className="text-3xl mb-4">🕐</div>
          <h4 className="font-bold text-white text-lg mb-3">Future Opportunities</h4>
          <p className="text-sm text-gray-400 leading-relaxed">{opportunitiesText}</p>
        </Card>
      </div>

      {/* What I Learned */}
      <h3
        className="text-2xl md:text-4xl font-black text-white mt-16 uppercase tracking-tight text-center"
        style={{ fontFamily: "'Milkyway', sans-serif" }}
      >
        What I Learned
      </h3>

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
          {lessonsFull.map((lesson, i) => (
            <motion.li
              key={i}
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

    </section>
  );
}
