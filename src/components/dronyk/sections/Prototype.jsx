import { motion } from "framer-motion";
import { SectionHeader, Card, CTAButton, ShapeBullet } from "../shared/ui";
import { solved, keyCopy, philosophyPillars, prototypeFeedback } from "../content";
import {
  dronykPrototype,
  dronykMyStory,
  dronykAboutHero,
  dronykWhatsOn,
  dronykSessions,
  dronykBooking,
} from "../../../assets";

const accentPalette = ["#25E995", "#F087FE", "#8C52FD", "#FED814", "#01D6FB", "#F844C2"];
const pillarColors = ["#25E995", "#01D6FB", "#8C52FD"];

const solvedImages = {
  myStory: dronykMyStory,
  aboutHero: dronykAboutHero,
  whatsOn: dronykWhatsOn,
  sessions: dronykSessions,
  booking: dronykBooking,
};

export default function Prototype() {
  return (
    <section id="prototype" className="mt-12">
      <SectionHeader label="PROTOTYPE" title="Solving It, Selling It" color="#8C52FD" />

      <h3
        className="text-2xl md:text-4xl font-black text-white mt-12 uppercase tracking-tight text-center"
        style={{ fontFamily: "'Milkyway', sans-serif" }}
      >
        From Problems to a Working Site
      </h3>

      <p className="mt-4 max-w-3xl text-lg text-gray-400 leading-relaxed text-center mx-auto mb-10">
        Each pain point named in Define shows up somewhere concrete in the hi-fi prototype:
      </p>

      <div className="flex flex-col gap-6">
        {solved.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
          >
            <img
              src={solvedImages[item.image]}
              alt={`${item.title} — Dronyk Skills Coaching prototype screenshot`}
              className="w-full h-auto object-cover select-none rounded-[20px]"
              loading="lazy"
            />
            <div className="mt-4 bg-[#111] border border-white/10 rounded-[20px] p-6 md:p-8">
              <div className="flex items-center gap-3 mb-2">
                <ShapeBullet type="circle" color={accentPalette[i % accentPalette.length]} />
                <span className="font-bold text-white text-lg">Solved: {item.title}</span>
              </div>
              <p className="text-sm md:text-base text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <h3
        className="text-2xl md:text-4xl font-black text-white mt-20 uppercase tracking-tight text-center"
        style={{ fontFamily: "'Milkyway', sans-serif" }}
      >
        Writing Copy That Leads With Credibility
      </h3>

      <p className="mt-4 max-w-3xl text-lg text-gray-400 leading-relaxed text-center mx-auto mb-10">
        I rewrote Luca's Vancouver Grizzlies and Duke University references
        into headline hooks and worked the business name into body copy for
        local SEO:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {keyCopy.map((item, i) => (
          <Card key={i} className="h-full">
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: accentPalette[i % accentPalette.length] }}
            >
              {item.label}
            </span>
            <p
              className="mt-2 text-lg font-black text-white uppercase leading-tight"
              style={{ fontFamily: "'Oswald', sans-serif" }}
            >
              {item.value}
            </p>
            {item.note && (
              <p className="mt-2 text-xs text-gray-500">{item.note}</p>
            )}
          </Card>
        ))}
      </div>

      <Card title="Coaching Philosophy Pillars" className="mt-4">
        <div className="flex flex-wrap gap-3">
          {philosophyPillars.map((p, i) => (
            <span
              key={p.text}
              className="px-4 py-2 rounded-full text-sm font-bold text-black"
              style={{ backgroundColor: pillarColors[i % pillarColors.length] }}
            >
              {p.emoji} {p.text}
            </span>
          ))}
        </div>
      </Card>

      {/* Prototype feedback */}
      <h3
        className="text-2xl md:text-4xl font-black text-white mt-20 uppercase tracking-tight text-center"
        style={{ fontFamily: "'Milkyway', sans-serif" }}
      >
        Prototype Review
      </h3>

      <p className="mt-4 max-w-3xl text-lg text-gray-400 leading-relaxed text-center mx-auto">
        The full hi-fi prototype — desktop and mobile — was built in Figma:
      </p>

      <motion.figure
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-8"
      >
        <div className="w-full overflow-hidden rounded-[20px]">
          <img
            src={dronykPrototype}
            alt="Dronyk Skills Coaching hi-fi desktop and mobile prototype showcase"
            className="w-full h-auto object-cover select-none"
            loading="lazy"
          />
        </div>
      </motion.figure>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <CTAButton
          href="https://www.figma.com/proto/BaQaaen1aifTpHdmR31Z4i/Coach-Luca---WEBSITE?node-id=10-3377&t=37lrd86N92F68xGd-1"
          target="_blank"
          label="View the desktop prototype"
        >
          View the desktop prototype
        </CTAButton>
        <CTAButton
          href="https://www.figma.com/proto/BaQaaen1aifTpHdmR31Z4i/Coach-Luca---WEBSITE?node-id=131-1414&t=37lrd86N92F68xGd-1"
          target="_blank"
          label="View the mobile prototype"
        >
          View the mobile prototype
        </CTAButton>
      </div>

      <p className="mt-12 max-w-3xl text-lg text-gray-400 leading-relaxed text-center mx-auto">
        Shared with Luca, it was approved with two pieces of feedback, both
        made before moving to build:
      </p>

      <div className="mt-8 max-w-2xl mx-auto space-y-3">
        {prototypeFeedback.map((item, i) => (
          <div key={i} className="flex items-start gap-4 bg-[#111] border border-white/10 rounded-xl p-4">
            <span
              className="inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-black text-black flex-shrink-0"
              style={{ backgroundColor: accentPalette[i % accentPalette.length] }}
            >
              {i + 1}
            </span>
            <p className="text-sm md:text-base text-gray-300 leading-relaxed">{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
