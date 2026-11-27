import { useEffect, useRef, useState } from "react";

// Tracks whether the observed element is on/near screen so callers can
// avoid mounting a live WebGL canvas (and its render loop) while it's
// nowhere near the viewport.
export const useInView = ({ rootMargin = "200px", once = false } = {}) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, once]);

  return [ref, inView];
};

// Like useInView, but also latches a sticky "mounted" flag once the element
// has been seen. Canvases should mount once and stay mounted (pausing their
// render loop via `active` when off-screen) rather than unmount/remount on
// every scroll in/out — remounting re-fetches things like Environment HDR
// maps from a CDN, and a single failed fetch (flaky network, ad blocker)
// permanently breaks that canvas since react-three-fiber can't recover from
// an errored Canvas.
export const useLazyVisible = ({ rootMargin = "300px" } = {}) => {
  const ref = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setActive(entry.isIntersecting);
        if (entry.isIntersecting) setMounted(true);
      },
      { rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return [ref, mounted, active];
};
