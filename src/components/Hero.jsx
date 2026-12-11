import React, { useMemo, useRef, useState, useEffect, Suspense, lazy } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useAnimation,
} from "framer-motion";
import { SectionWrapper } from "../hoc";
import { useInView } from "../hooks/useInView";

const HeroCanvas = lazy(() => import("./HeroCanvas"));

/* --- [Sparkles] --- */
const Sparkles = ({ isMobile }) => {
  const count = isMobile ? 10 : 20;
  const sparkles = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        size: 8 + Math.random() * 12,
        delay: Math.random() * 5,
        duration: 3 + Math.random() * 4,
        rotate: Math.random() * 360,
      })),
    [count],
  );

  return (
    <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden">
      {sparkles.map((s, i) => (
        <img
          key={`sparkle-${i}`}
          src="/star.webp"
          alt=""
          className="absolute"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            "--sparkle-rotate": `${s.rotate}deg`,
            animation: `sparkle-twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
            opacity: 0,
          }}
        />
      ))}
    </div>
  );
};

/* -------------------------------------------
   Hero Dots Loader
------------------------------------------- */
const HeroShimmer = ({ visible }) => (
  <div
    className="absolute inset-0 pointer-events-none flex items-start justify-center transition-opacity duration-500"
    style={{ zIndex: 5, opacity: visible ? 1 : 0 }}
    aria-hidden="true"
  >
    <style>{`
      @keyframes bounce-dot {
        0%, 80%, 100% { transform: translateY(0); }
        40%            { transform: translateY(-14px); }
      }
    `}</style>
    <div className="flex items-center gap-3" style={{ marginTop: "calc(50svh + 150px)" }}>
      {["#F087FE", "#8C52FD", "#FED814"].map((color, i) => (
        <div
          key={i}
          className="w-3 h-3 rounded-full"
          style={{
            backgroundColor: color,
            animation: `bounce-dot 1.2s ease-in-out ${i * 0.2}s infinite`,
          }}
        />
      ))}
    </div>
  </div>
);

/* -------------------------------------------
   Main Hero Section
------------------------------------------- */
const Hero = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const reduceMotion = useReducedMotion();
  const pinRef = useRef(null);
  const [visibilityRef, heroInView] = useInView({ rootMargin: "200px" });
  const scrollContainerRef = useRef(null);
  const heroRef = useRef(null);
  const depthFadeRef = useRef(0);
  const [textHidden, setTextHidden] = useState(false);
  const [containerReady, setContainerReady] = useState(false);
  const ringControls = useAnimation();

  const { scrollYProgress } = useScroll({
    container: containerReady ? scrollContainerRef : undefined,
    target: pinRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.7,
  });

  const shapesProgress = useTransform(smoothProgress, [0.15, 1], [0, 1]);
  const textOpacity = useTransform(smoothProgress, [0, 0.3], [1, 0]);
  const textY = useTransform(smoothProgress, [0, 0.3], [0, 12]);
  const textBlur = useTransform(
    smoothProgress,
    [0, 0.3],
    ["blur(0px)", "blur(4px)"],
  );

  useEffect(() => {
    scrollContainerRef.current = document.getElementById("app-scroll");
    setContainerReady(!!scrollContainerRef.current);
    const media = window.matchMedia("(max-width: 768px)");
    setIsMobile(media.matches);
    const handleMediaChange = (e) => setIsMobile(e.matches);
    media.addEventListener("change", handleMediaChange);
    return () => media.removeEventListener("change", handleMediaChange);
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      depthFadeRef.current = 0;
      return;
    }
    const unsub = shapesProgress.on("change", (v) => {
      depthFadeRef.current = Math.min(1, Math.max(0, v));
    });
    return () => unsub();
  }, [reduceMotion, shapesProgress]);

  /* Scroll cue: spin the ring while hovered OR keyboard-focused */
  const cueStateRef = useRef({ hover: false, focus: false });
  const setCueActive = (key, value) => {
    const state = cueStateRef.current;
    const wasActive = state.hover || state.focus;
    state[key] = value;
    const isActive = state.hover || state.focus;
    if (isActive === wasActive) return;
    if (isActive) {
      if (!reduceMotion) {
        ringControls.start({ rotate: 360, transition: { duration: 3, repeat: Infinity, ease: "linear" } });
      }
    } else {
      ringControls.start({ rotate: 0, transition: { duration: 0.6, ease: "easeOut" } });
    }
  };

  /* Scroll cue: land with the hero transition finished and "Projects" fully in view.
     Base target is the end of the pin wrapper (scrollYProgress === 1), where the
     pulled-up Works section has the heading on screen. If the heading would still
     be cut off there (short viewports, or reduced motion where there is no pin
     or overlap), scroll further until the whole heading fits below the navbar. */
  const scrollToProjects = () => {
    const container = scrollContainerRef.current || document.getElementById("app-scroll");
    const pin = pinRef.current;
    if (!container || !pin) return;

    const containerTop = container.getBoundingClientRect().top;
    const toScrollY = (rect) => rect - containerTop + container.scrollTop;
    const viewportH = container.clientHeight;
    const pinRect = pin.getBoundingClientRect();

    // Scroll position where the pinned hero has finished its transition
    const pinEnd = toScrollY(pinRect.bottom) - viewportH;
    let target = pinEnd;

    const heading = document.querySelector("#work h2");
    if (heading) {
      const nav = document.querySelector("nav");
      const navH = nav ? nav.getBoundingClientRect().height : 0;
      const gap = 24;
      const hRect = heading.getBoundingClientRect();
      const headingTop = toScrollY(hRect.top);
      const headingBottom = toScrollY(hRect.bottom);

      const headingAtTop = headingTop - navH - gap;

      if (reduceMotion) {
        // No pin and no overlap: the hero is a plain 100svh block, so bring
        // the Works section up under the navbar.
        target = headingAtTop;
      } else if (headingBottom + gap > pinEnd + viewportH) {
        // Heading would be cut off at the pin end: scroll just enough to show
        // it, but never so far that its top slides under the navbar.
        target = Math.max(pinEnd, Math.min(headingBottom + gap - viewportH, headingAtTop));
      }
    }

    const maxScroll = container.scrollHeight - viewportH;
    target = Math.min(Math.max(0, Math.ceil(target)), maxScroll);

    container.scrollTo({ top: target, behavior: reduceMotion ? "instant" : "smooth" });
  };

  useMotionValueEvent(smoothProgress, "change", (v) => {
    if (reduceMotion) {
      setTextHidden(false);
      return;
    }
    setTextHidden(v >= 0.3);
  });

  return (
    <div
      ref={(node) => {
        pinRef.current = node;
        visibilityRef.current = node;
      }}
      className={
        reduceMotion ? "relative w-full" : "relative w-full h-[170svh]"
      }
    >
      <section
        ref={heroRef}
        className={[
          "hero-depth-fade w-full h-[100svh] min-h-[640px] overflow-hidden bg-black",
          reduceMotion ? "relative" : "sticky top-0",
        ].join(" ")}
      >
        {/* Sparkles (Custom DOM version) - Z-0 */}
        <Sparkles isMobile={isMobile} />

        {/* 1. THE 3D CANVAS - Z-0 (Transparent to show sparkles behind) */}
        <div className="absolute inset-0 z-0">
          <HeroShimmer visible={!heroLoaded} />
          <Suspense fallback={null}>
            <HeroCanvas
              isMobile={isMobile}
              depthFadeRef={depthFadeRef}
              onReady={() => setHeroLoaded(true)}
              onLost={() => setHeroLoaded(false)}
              frameloop={heroInView ? "always" : "never"}
            />
          </Suspense>
        </div>

        {/* 3. CONTENT */}
        <div className="hero-content relative z-10 h-full flex flex-col items-center justify-center px-4 pb-48 md:pb-56 pointer-events-none">
          <motion.div
            className={[
              "pointer-events-auto text-center relative",
              textHidden ? "pointer-events-none" : "",
            ].join(" ")}
            style={
              reduceMotion
                ? {
                    opacity: 1,
                    transform: "translateY(0)",
                    filter: "blur(0px)",
                    willChange: "transform, opacity, filter",
                  }
                : {
                    opacity: textOpacity,
                    y: textY,
                    filter: textBlur,
                    willChange: "transform, opacity, filter",
                  }
            }
            aria-hidden={textHidden}
          >
            <h1
              className="
              animate-hero-fill-fade
              tracking-tighter
              text-[16vw] sm:text-[11vw]
              leading-[0.9] mb-8
            "
              style={{ fontFamily: "'Milkyway', sans-serif" }}
            >
              Hi, I'm Marjut
            </h1>
            {/* TAGS */}
            <div className="animate-fade-up delay-200 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mb-8 text-white/80 font-mono text-[10px] sm:text-xs md:text-sm font-bold tracking-[0.2em] uppercase opacity-0">
              <span>UI/UX Design</span>
              <span className="w-1 h-1 rounded-full bg-white/40" />
              <span>Design Systems</span>
              <span className="w-1 h-1 rounded-full bg-white/40" />
              <span>Frontend</span>
            </div>

            {/* SCROLL CUE */}
            <div className="animate-fade-up delay-300 flex items-center justify-center opacity-0">
              <button
                type="button"
                aria-label="Scroll to projects"
                tabIndex={textHidden ? -1 : 0}
                className="relative block w-[110px] h-[110px] flex-shrink-0 pointer-events-auto cursor-pointer appearance-none bg-transparent border-0 p-0 m-0 rounded-full focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F844C2]"
                onClick={scrollToProjects}
                onMouseEnter={() => setCueActive("hover", true)}
                onMouseLeave={() => setCueActive("hover", false)}
                onFocus={() => setCueActive("focus", true)}
                onBlur={() => setCueActive("focus", false)}
              >
                <motion.svg width="110" height="110" viewBox="0 0 100 100" fill="none" className="absolute inset-0" animate={ringControls} aria-hidden="true" focusable="false">
                  <defs>
                    <path id="hero-scroll-path" d="M 8,50 A 42,42 0 0,1 50,8 A 42,42 0 0,1 92,50 A 42,42 0 0,1 50,92 A 42,42 0 0,1 8,50" />
                    <linearGradient id="ringGradient" gradientUnits="userSpaceOnUse" x1="29" y1="14" x2="71" y2="86">
                      <stop offset="0%" stopColor="#F844C2" />
                      <stop offset="50%" stopColor="#F087FE" />
                      <stop offset="100%" stopColor="#FED814" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 86.4,29 A 42,42 0 1,1 13.6,29"
                    stroke="url(#ringGradient)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <text fontSize="8" fill="url(#ringGradient)" fillOpacity="1" letterSpacing="1.5" fontFamily="monospace" fontWeight="700">
                    <textPath href="#hero-scroll-path" startOffset="25%" textAnchor="middle" dy="4">SCROLL DOWN</textPath>
                  </text>
                </motion.svg>
                <motion.svg
                  width="110" height="110" viewBox="0 0 100 100" fill="none"
                  className="absolute inset-0"
                  aria-hidden="true"
                  focusable="false"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <path
                    d="M 50,65 C 50,65 37,55 37,47 C 37,41 41,38 45,41 C 47,42 49,45 50,48 C 51,45 53,42 55,41 C 59,38 63,41 63,47 C 63,55 50,65 50,65 Z"
                    fill="#F844C2"
                    fillOpacity="0.85"
                  />
                </motion.svg>
              </button>
            </div>

          </motion.div>
        </div>

        {/* 4. THE ABYSS GRADIENT */}
        <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-b from-transparent to-black pointer-events-none z-[5]" />

      </section>
    </div>
  );
};

export default SectionWrapper(Hero, "hero");
