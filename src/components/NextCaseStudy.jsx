import { motion } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { projects } from "../constants";
import { styles } from "../styles";
import { CTAButton, SectionHeader } from "./ali-ketola/shared/ui";

// Projects with their own page, in the order the projects page shows them.
const caseStudies = projects.filter((project) => project.page);

/* Links each case study to the next one. The last links back to the first. */
export default function NextCaseStudy() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const current = caseStudies.findIndex(({ page }) => page === pathname.replace(/\/+$/, ""));
  if (current === -1) return null;
  const next = caseStudies[(current + 1) % caseStudies.length];

  return (
    <section id="next-case-study" className={`${styles.paddingX} max-w-7xl mx-auto mt-12 mb-16`}>
      <SectionHeader title="Want to see more?" />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-10 flex flex-col md:flex-row items-center gap-8"
      >
        <Link
          to={next.page}
          className="group w-full md:flex-1 bg-[#111] rounded-[20px] border border-white/10 overflow-hidden flex flex-col sm:flex-row shadow-lg transition-colors hover:bg-white/10 outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-4 focus-visible:ring-offset-black"
        >
          {next.image && (
            <div
              className="w-full sm:w-1/2 h-[200px] flex items-center justify-center p-6 flex-shrink-0"
              style={{ backgroundColor: next.bgColor }}
            >
              <img src={next.image} alt="" className="w-full h-full object-contain" loading="lazy" />
            </div>
          )}
          <div className="flex-1 p-6 flex flex-col justify-center gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
              Next case study
            </span>
            <span
              className="font-black text-2xl md:text-3xl text-white uppercase tracking-tighter leading-[0.9] break-words"
              style={{ fontFamily: "'Milkyway', sans-serif" }}
            >
              {next.name}
            </span>
          </div>
        </Link>

        <CTAButton
          href="/#contact"
          target="_self"
          className="flex-shrink-0"
          onClick={(e) => {
            // Let the browser handle opening in a new tab or window.
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            navigate("/#contact");
          }}
        >
          Get in touch
        </CTAButton>
      </motion.div>
    </section>
  );
}
