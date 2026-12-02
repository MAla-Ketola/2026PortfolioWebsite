import { motion } from "framer-motion";
import { SectionHeader, Card } from "../shared/ui";
import {
  prototypeOpening,
  assembledFrom,
  twoReaders,
  readerRoutes,
  orderStory,
  orderDifference,
  sectionOrders,
} from "../content";
import { prgHomeWeb, prgHomeMob } from "../../../assets";
import { palette, bodyText, SubHeading, ScrollFrame } from "../shared/blocks";

/* How the front page section order changed, with Get Involved highlighted. */
function SectionOrders() {
  return (
    <motion.div
      className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
    >
      {sectionOrders.map(({ version, order }) => (
        <motion.div
          key={version}
          variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
        >
          <Card className="h-full">
            <h4 className="font-bold text-white text-base mb-4">{version}</h4>
            <ol className="space-y-2">
              {order.map((name, i) => {
                const highlight = name === "Get Involved";
                return (
                  <li
                    key={name}
                    className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-bold ${
                      highlight
                        ? "bg-[#F087FE] border-[#F087FE] text-black"
                        : "border-white/10 text-gray-300"
                    }`}
                  >
                    <span>{i + 1}</span>
                    <span>{name}</span>
                  </li>
                );
              })}
            </ol>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  );
}

export default function Prototype() {
  return (
    <section id="prototype" className="mt-12">
      <SectionHeader label="PROTOTYPE" title="The Front Page, Built from the System" color="#8C52FD" />

      <p className={`${bodyText} mt-8`}>{prototypeOpening}</p>

      {/* Part A: The page */}
      <SubHeading>The Page</SubHeading>

      <p className={bodyText}>The Etusivu (front page), on web and on mobile:</p>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-[1fr_300px] gap-4">
        <ScrollFrame
          src={prgHomeWeb}
          alt="PRG front page on web, full length: hero, about, get involved, community, activity areas, news and footer"
          caption="Web: the full front page"
          height="md:h-[640px]"
        />
        <div className="w-full max-w-[300px] mx-auto md:mx-0">
          <ScrollFrame
            src={prgHomeMob}
            alt="PRG front page on mobile, full length, with the same sections stacked in a single column"
            caption="Mobile: the full front page"
            height="md:h-[640px]"
          />
        </div>
      </div>

      <p className="mt-4 text-sm text-gray-500 leading-relaxed text-center">
        The illustrations are placeholders; the final art is produced by
        PRG&rsquo;s graphics team.
      </p>

      {/* Part B: Assembled from the system */}
      <SubHeading className="mt-24">Assembled from the System</SubHeading>

      <p className={bodyText}>
        The page is built from shared parts, not drawn from scratch:
      </p>

      <motion.div
        className="mt-10 rounded-[20px] overflow-hidden border border-white/10"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
      >
        {assembledFrom.map((row, i, arr) => (
          <motion.div
            key={row.part}
            variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
            className={`flex flex-col md:flex-row md:items-baseline gap-1 md:gap-6 p-5 md:p-6 bg-[#111] ${
              i < arr.length - 1 ? "border-b border-white/10" : ""
            }`}
          >
            <span
              className="font-black text-sm uppercase tracking-wider w-full md:w-64 flex-shrink-0"
              style={{ color: palette[i % palette.length] }}
            >
              {row.part}
            </span>
            <p className="text-sm md:text-base text-gray-400 leading-relaxed">{row.desc}</p>
          </motion.div>
        ))}
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className={`${bodyText} mt-8`}
      >
        <strong className="text-[#F087FE]">Nothing here is drawn twice</strong>,
        so the next 14 pages will not have to start from scratch.
      </motion.p>

      {/* Part C: A decision I made */}
      <SubHeading className="mt-24">A Decision I Made</SubHeading>

      <p className={bodyText}>{twoReaders}</p>

      <motion.div
        className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
      >
        {readerRoutes.map((r, i) => (
          <motion.div
            key={r.reader}
            variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
          >
            <Card className="h-full">
              <span
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: palette[(i + 1) % palette.length] }}
              >
                {r.reader}
              </span>
              <p
                className="mt-2 text-xl md:text-2xl font-black text-white uppercase leading-tight"
                style={{ fontFamily: "'Milkyway', sans-serif" }}
              >
                {r.question}
              </p>
              <p className="mt-3 text-sm md:text-base text-gray-400 leading-relaxed">
                <span className="text-white/70 font-bold">Routed to: </span>
                {r.route}
              </p>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <SubHeading className="mt-24">How the Section Order Changed</SubHeading>

      <p className={bodyText}>{orderStory}</p>

      <SectionOrders />

      <p className="mt-4 text-sm text-gray-400 leading-relaxed text-center">
        Order of these sections after the hero and about sections.
      </p>

      <p className={`${bodyText} mt-8`}>{orderDifference}</p>
    </section>
  );
}
