import { motion } from "framer-motion";

/* PRG-only layout helpers shared across its sections. */

export const palette = ["#25E995", "#F087FE", "#8C52FD", "#FED814", "#01D6FB", "#F844C2"];

export const bodyText = "mt-4 max-w-3xl text-lg text-gray-400 leading-relaxed text-center mx-auto";

export function SubHeading({ children, className = "mt-20" }) {
  return (
    <h3
      className={`text-2xl md:text-4xl font-black text-white uppercase tracking-tight text-center ${className}`}
      style={{ fontFamily: "'Milkyway', sans-serif" }}
    >
      {children}
    </h3>
  );
}

/*
 * Tall full-page screenshots. From md up they scroll inside a fixed-height
 * frame; on phones they show a clipped preview (no nested scroll trap) and
 * the "Full size" link opens the whole image.
 */
export function ScrollFrame({ src, alt, caption, height = "md:h-[600px]" }) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-[#111] rounded-[20px] border border-white/10 overflow-hidden shadow-lg"
    >
      <div
        className={`relative h-[360px] overflow-hidden md:overflow-y-auto ${height} bg-white`}
        tabIndex={0}
        aria-label={`${caption}, scrollable`}
      >
        <img src={src} alt={alt} className="w-full h-auto select-none" loading="lazy" />
        <div className="md:hidden pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/40 to-transparent" />
      </div>
      <figcaption className="flex items-center justify-between gap-3 px-5 py-3 border-t border-white/10">
        <span className="text-sm text-gray-400">{caption}</span>
        <span className="flex items-center gap-4 flex-shrink-0">
          <span className="hidden md:inline text-[10px] font-bold uppercase tracking-widest text-white/40">
            Scroll ↕
          </span>
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] font-bold uppercase tracking-widest text-white/60 hover:text-white"
          >
            Full size ↗
          </a>
        </span>
      </figcaption>
    </motion.figure>
  );
}

/* Pulsing yellow status tag, e.g. "In Progress". */
export function StatusPill({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[#FED814]/40 px-3 py-1 text-[10px] md:text-xs font-black uppercase tracking-widest text-[#FED814]">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full rounded-full bg-[#FED814] opacity-75 animate-ping" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FED814]" />
      </span>
      {children}
    </span>
  );
}

/* "Where it stands" status card with a pulsing In Progress tag. */
export function InProgressCard({ title = "Where It Stands", children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mt-16 bg-[#111] rounded-[20px] border border-white/10 p-8 md:p-12 text-center"
    >
      <StatusPill>In Progress</StatusPill>
      <h4 className="mt-4 font-bold text-white text-xl">{title}</h4>
      <p className="mt-4 max-w-2xl mx-auto text-base md:text-lg text-gray-400 leading-relaxed">
        {children}
      </p>
    </motion.div>
  );
}
