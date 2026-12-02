import { motion } from "framer-motion";
import { SectionHeader, Card, ShapeBullet } from "../shared/ui";
import {
  ideateOpening,
  directionSteps,
  inspirationTakeaways,
  graphicDirection,
  styleNotes,
  logoColourNote,
  systemDecisions,
} from "../content";
import {
  prgWireframe,
  prgHifiV1,
  prgHifiV4,
  prgHomeWebHero,
  prgInspo0,
  prgInspo1,
  prgInspo2,
  prgInspo3,
  prgInspo4,
} from "../../../assets";
import DesignSystem from "./DesignSystem";
import { palette, bodyText, SubHeading, ScrollFrame } from "../shared/blocks";

/* Short labelled notes on what each version tried and why it changed. */
function StyleNotes({ notes, className = "" }) {
  return (
    <dl className={`space-y-3 ${className}`}>
      {notes.map(({ label, text }) => (
        <div key={label}>
          <dt className="font-bold text-white text-sm">{label}</dt>
          <dd className="mt-1 text-sm md:text-base text-gray-400 leading-relaxed">{text}</dd>
        </div>
      ))}
    </dl>
  );
}

function StepIntro({ n, title, desc }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex gap-4 max-w-3xl mx-auto"
    >
      <span
        className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-sm font-black text-black flex-shrink-0 mt-0.5"
        style={{ backgroundColor: palette[(n - 1) % palette.length] }}
      >
        {n}
      </span>
      <div>
        <h4 className="font-bold text-white text-lg leading-snug">{title}</h4>
        <p className="mt-1 text-sm md:text-base text-gray-400 leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  );
}

const inspoImages = [
  { src: prgInspo0, alt: "Reference: education site with black line-art illustration and a stat row" },
  { src: prgInspo1, alt: "Reference: game community site with black-and-white illustration and bold rounded cards" },
  { src: prgInspo2, alt: "Reference: illustrator portfolio alternating black and neon sections" },
  { src: prgInspo3, alt: "Reference: learning platform with a big-number stat strip and numbered colour cards" },
  { src: prgInspo4, alt: "Reference: podcast studio site alternating dark and light sections with one yellow accent" },
];

export default function Ideate() {
  const { inspiration, wireframe, explorations, chosen } = directionSteps;

  return (
    <section id="ideate" className="mt-12">
      <SectionHeader label="IDEATE" title="Find the Direction, Then Lock It In" color="#F087FE" />

      <p className={`${bodyText} mt-8`}>{ideateOpening}</p>

      {/* Part A: Finding the direction */}
      <SubHeading>Finding the Direction</SubHeading>

      <p className={bodyText}>
        The front page went from references to a final look in four steps:
      </p>

      <div className="mt-12 space-y-16">
        <div className="space-y-6">
          <StepIntro n={1} {...inspiration} />
          <motion.figure
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-[#111] rounded-[20px] border border-white/10 overflow-hidden shadow-lg"
          >
            <motion.div
              className="grid grid-cols-2 md:grid-cols-6 gap-2 p-2"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
            >
              {inspoImages.map((img, i) => (
                <motion.img
                  key={img.alt}
                  src={img.src}
                  alt={img.alt}
                  variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
                  // The first reference is landscape, so it spans two columns.
                  className={`w-full h-48 md:h-64 object-cover object-top rounded-xl select-none ${
                    i === 0 ? "col-span-2" : ""
                  }`}
                  loading="lazy"
                />
              ))}
            </motion.div>
            <figcaption className="px-5 py-3 border-t border-white/10 text-sm text-gray-400">
              Moodboard: references collected from other sites (not my work).
            </figcaption>
          </motion.figure>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {inspirationTakeaways.map((item) => (
              <Card key={item.title}>
                <h4 className="font-bold text-white text-base mb-2">{item.title}</h4>
                <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <StepIntro n={2} {...wireframe} />
          <div className="max-w-4xl mx-auto">
            <ScrollFrame
              src={prgWireframe}
              alt="Annotated lo-fi front page wireframe with labelled image slots"
              caption="Lo-fi wireframe: structure and image slots"
            />
          </div>
        </div>

        <div className="space-y-6">
          <StepIntro n={3} {...explorations} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
            <ScrollFrame
              src={prgHifiV1}
              alt="Hi-fi exploration, version 1: light hero with dark rounded section bands on a grid texture"
              caption="Version 1: dark rounded bands on a grid texture"
            />
            <StyleNotes notes={styleNotes.version1} className="mt-4 px-5" />
            </div>
            <div>
            <ScrollFrame
              src={prgHifiV4}
              alt="Hi-fi exploration, version 2: magenta-led boxed cards on a dark page"
              caption="Version 2: magenta-led boxed cards on a dark page"
            />
            <StyleNotes notes={styleNotes.version2} className="mt-4 px-5" />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <StepIntro n={4} {...chosen} />
          <motion.figure
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto bg-[#111] rounded-[20px] border border-white/10 overflow-hidden shadow-lg"
          >
            <img
              src={prgHomeWebHero}
              alt="The final direction: front page hero with a lilac gradient, bold black headline, purple buttons and the PRG marquee band"
              className="w-full h-auto select-none"
              loading="lazy"
            />
            <figcaption className="px-5 py-3 border-t border-white/10 text-sm text-gray-400">
              Final direction: the front page hero. The full page follows in Prototype.
            </figcaption>
          </motion.figure>

          <StyleNotes notes={styleNotes.final} className="max-w-4xl mx-auto px-5" />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto space-y-4"
          >
            <Card>
              <h4 className="font-bold text-white text-base mb-2">Why magenta became violet</h4>
              <p className="text-sm md:text-base text-gray-400 leading-relaxed">{logoColourNote}</p>
            </Card>
            <Card>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h4 className="font-bold text-white text-base">Graphic direction: black line art</h4>
                <span className="rounded-full border border-[#FED814]/40 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest text-[#FED814]">
                  Placeholders
                </span>
              </div>
              <p className="text-sm md:text-base text-gray-400 leading-relaxed">{graphicDirection}</p>
            </Card>
          </motion.div>
        </div>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className={`${bodyText} mt-16`}
      >
        <strong className="text-[#F087FE]">The final direction became the tokens below.</strong>
      </motion.p>

      {/* Part B: Locking it into a system */}
      <SubHeading className="mt-16">Locking It into a System</SubHeading>

      <p className={bodyText}>
        Recreated live below in PRG&rsquo;s own tokens: colour with contrast
        ratios, type, spacing, shape and a selection of components with their states.
      </p>

      {/* Part C: How the system is built */}
      <SubHeading className="mt-16">How the System Is Built</SubHeading>

      <p className={bodyText}>
        Five decisions make it a real system rather than a sticker sheet:
      </p>

      <motion.div
        className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
      >
        {systemDecisions.map((item, i) => (
          <motion.div
            key={item.title}
            variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
            className={`bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors ${
              i === systemDecisions.length - 1 && systemDecisions.length % 2 ? "md:col-span-2" : ""
            }`}
          >
            <div className="flex items-center gap-3 mb-2">
              <ShapeBullet type="star" color={palette[i % palette.length]} />
              <span className="font-bold text-white">{item.title}</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* The tokens and components themselves */}
      <DesignSystem />
    </section>
  );
}
