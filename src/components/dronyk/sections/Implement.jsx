import { motion } from "framer-motion";
import { SectionHeader, Card, ShapeBullet } from "../shared/ui";
import { techStack, animations, avoided, integrations, gdprPoints, technicalChallenges, buildExtras } from "../content";
import {
  dronykSetmore,
  dronykInstagram,
  dronykGoogleReviews,
  dronykGoogleMaps,
  dronykKit,
  dronykCTA,
  dronykCookieBanner,
  dronykAnimationMp4,
  dronykAnimationWebm,
} from "../../../assets";

const integrationImages = [dronykSetmore, dronykInstagram, dronykGoogleReviews, dronykGoogleMaps];
const buildExtraImages = [dronykKit, dronykCTA];

export default function Implement() {
  return (
    <section id="implement" className="mt-12">
      <SectionHeader label="IMPLEMENT" title="Build & Integrations" color="#FED814" />

      <h3
        className="text-2xl md:text-4xl font-black text-white mt-12 uppercase tracking-tight text-center"
        style={{ fontFamily: "'Milkyway', sans-serif" }}
      >
        Tech Stack Decisions
      </h3>

      <p className="mt-4 max-w-3xl text-lg text-gray-400 leading-relaxed text-center mx-auto mb-10">
        Next.js + TypeScript + Tailwind CSS + Framer Motion + Sanity, each chosen deliberately:
      </p>

      <div className="flex flex-col gap-4">
        <Card title={`${techStack[0].emoji} ${techStack[0].title}`}>
          <p className="text-sm md:text-base text-gray-400 leading-relaxed max-w-2xl">
            {techStack[0].desc}
          </p>
        </Card>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {techStack.slice(1).map((item) => (
            <Card key={item.title} title={`${item.emoji} ${item.title}`} className="h-full">
              <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Animations */}
      <h3
        className="text-2xl md:text-4xl font-black text-white mt-20 uppercase tracking-tight text-center"
        style={{ fontFamily: "'Milkyway', sans-serif" }}
      >
        Animations & Interactions
      </h3>

      <p className="mt-4 max-w-3xl text-lg text-gray-400 leading-relaxed text-center mx-auto">
        All animations were implemented with Framer Motion:
      </p>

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
        <ul className="space-y-5">
          {animations.map((point, i) => (
            <motion.li
              key={i}
              variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}
              transition={{ duration: 0.4 }}
              className="flex items-start gap-4"
            >
              <ShapeBullet type="star" color="#FED814" className="mt-2" />
              <p className="text-lg text-gray-400 leading-relaxed">{point}</p>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      <div className="mt-10 max-w-3xl mx-auto bg-[#111] border border-white/10 rounded-[20px] p-6">
        <h4 className="font-bold text-white text-base mb-3">Deliberately avoided</h4>
        <ul className="space-y-2">
          {avoided.map((item, i) => (
            <li key={i} className="text-sm text-gray-400 leading-relaxed flex items-start gap-2">
              <span className="text-white/30 mt-0.5">—</span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <motion.figure
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-10 max-w-3xl mx-auto"
      >
        <div className="w-full overflow-hidden rounded-[20px] shadow-lg">
          <video
            className="w-full h-auto object-cover select-none"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-label="Screen recording of scroll animations and interactions on the live Dronyk Skills Coaching site"
          >
            <source src={dronykAnimationWebm} type="video/webm" />
            <source src={dronykAnimationMp4} type="video/mp4" />
          </video>
        </div>
        <figcaption className="mt-3 text-center text-base text-white/80">
          Staggered scroll reveals and the hero entrance, captured on the live site
        </figcaption>
      </motion.figure>

      {/* Integrations */}
      <h3
        className="text-2xl md:text-4xl font-black text-white mt-20 uppercase tracking-tight text-center"
        style={{ fontFamily: "'Milkyway', sans-serif" }}
      >
        Third-Party Integrations
      </h3>

      <p className="mt-4 max-w-3xl text-lg text-gray-400 leading-relaxed text-center mx-auto mb-10">
        Four services do the heavy lifting Luca can't maintain by hand:
      </p>

      <div className="flex flex-col gap-6">
        {integrations.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
          >
            <img
              src={integrationImages[i]}
              alt={`${item.title} on the Dronyk Skills Coaching site`}
              className="w-full h-auto object-cover select-none rounded-[20px]"
              loading="lazy"
            />
            <div className="mt-4 bg-[#111] border border-white/10 rounded-[20px] p-6 md:p-8">
              <div className="flex items-center gap-3 mb-2">
                <ShapeBullet type="circle" color="#FED814" />
                <span className="font-bold text-white text-lg">{item.title}</span>
              </div>
              <p className="text-sm md:text-base text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* GDPR */}
      <Card title="GDPR Compliance" className="mt-8">
        <ul className="space-y-3">
          {gdprPoints.map((point, i) => (
            <li key={i} className="text-sm text-gray-400 leading-relaxed flex items-start gap-3">
              <ShapeBullet type="heart" color="#FED814" className="mt-1" />
              {point}
            </li>
          ))}
        </ul>
        <img
          src={dronykCookieBanner}
          alt="Cookie consent banner on the Dronyk Skills Coaching site"
          className="w-full h-auto object-cover select-none rounded-xl mt-5"
          loading="lazy"
        />
      </Card>

      {/* Technical challenges */}
      <h3
        className="text-2xl md:text-4xl font-black text-white mt-20 uppercase tracking-tight text-center"
        style={{ fontFamily: "'Milkyway', sans-serif" }}
      >
        Technical Challenges
      </h3>

      <p className="mt-4 max-w-3xl text-lg text-gray-400 leading-relaxed text-center mx-auto mb-10">
        Three problems came up during build and deployment:
      </p>

      <div className="flex flex-col gap-4">
        {technicalChallenges.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="bg-[#111] rounded-[20px] border border-white/10 p-6 md:p-8"
          >
            <h4 className="font-black text-white text-lg mb-4" style={{ fontFamily: "'Milkyway', sans-serif" }}>
              {item.title}
            </h4>
            <p className="text-sm text-gray-400 leading-relaxed mb-3">
              <span className="font-bold text-white/70">Problem: </span>{item.problem}
            </p>
            <p className="text-sm text-gray-400 leading-relaxed border-l-2 border-[#FED814] pl-3">
              <span className="font-bold text-white/70">Fix: </span>{item.fix}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Build extras */}
      <div className="mt-8 flex flex-col gap-6">
        {buildExtras.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
          >
            <img
              src={buildExtraImages[i]}
              alt={`${item.title} on the Dronyk Skills Coaching site`}
              className="w-full h-auto object-cover select-none rounded-[20px]"
              loading="lazy"
            />
            <div className="mt-4 bg-[#111] border border-white/10 rounded-[20px] p-6 md:p-8">
              <h4 className="font-bold text-white text-lg mb-2">{item.title}</h4>
              <p className="text-sm md:text-base text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
