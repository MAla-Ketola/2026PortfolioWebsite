import { motion } from "framer-motion";
import { meta } from "../content";
import { prgHero } from "../../../assets";
import { StatusPill } from "../shared/blocks";

export default function Hero() {
  return (
    <>
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto text-center px-4"
      >
        <div className="flex flex-wrap items-center justify-center gap-3 mb-4">
          <p className="text-sm md:text-base text-gray-400 uppercase tracking-widest">
            Case Study
          </p>
          <StatusPill>In Progress</StatusPill>
        </div>
        <h1
          className="font-black text-white text-5xl md:text-8xl uppercase tracking-tighter leading-[0.9]"
          style={{ fontFamily: "'Milkyway', sans-serif", textShadow: "4px 4px 0 #8C52FD" }}
        >
          PRG: Psyche&rsquo;s Royale Gaming ry
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-lg md:text-xl text-gray-400 leading-relaxed"
        >
          Building a design system from scratch for a nonprofit gaming
          community, then shipping the front page entirely from it.
        </motion.p>
      </motion.div>

      {/* Preview + Meta side by side */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-4 lg:items-stretch">

        {/* Left: Hero image */}
        <motion.figure
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div
            className="w-full p-4 md:p-0 md:h-full md:min-h-[400px] rounded-[20px] md:rounded-[32px] shadow-2xl flex items-center justify-center overflow-hidden"
            style={{ backgroundColor: "#8C52FD" }}
          >
            <img
              src={prgHero}
              alt="Psyche's Royale Gaming ry front page preview on a laptop screen"
              className="w-full h-full object-contain select-none"
              loading="lazy"
            />
          </div>
        </motion.figure>

        {/* Right: Spec list card */}
        <motion.div
          className="flex flex-col gap-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
          }}
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
            className="bg-[#111] rounded-[20px] border border-white/10 overflow-hidden flex-1"
          >
            {[
              { label: "Project", value: meta.project, color: "#F087FE" },
              { label: "Role", value: meta.role, color: "#8C52FD" },
              { label: "Industry", value: meta.industry, color: "#25E995" },
              { label: "Tools", value: meta.tools.join(", "), color: "#FED814" },
            ].map((item, i, arr) => (
              <div
                key={item.label}
                className={`flex flex-col gap-1 px-6 py-5 ${i < arr.length - 1 ? "border-b border-white/10" : ""}`}
              >
                <span
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: item.color }}
                >
                  {item.label}
                </span>
                <p className="text-white text-base leading-relaxed">
                  {item.value}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </>
  );
}
