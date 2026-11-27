import { useCallback, useRef, useState } from "react";

// The browser doesn't guarantee it will restore a lost WebGL context (it
// depends on GPU/memory pressure at the time), and react-three-fiber has no
// built-in recovery for that case — the canvas just stays blank forever with
// no error. If "webglcontextrestored" hasn't fired a few seconds after
// "webglcontextlost", force a full remount (via `key`) so the scene
// reinitializes from scratch instead of staying dead for the rest of the
// session.
//
// `isRecovering` lets the caller hide the dead canvas (which otherwise shows
// a stale/broken frame) behind a loading state for that window, and
// `onLost`/`onRecovered` let a parent component sync its own loading UI
// (e.g. re-show a "scene loading" shimmer) to the same window.
export const useCanvasRecovery = (timeoutMs = 4000, { onLost, onRecovered } = {}) => {
  const [canvasKey, setCanvasKey] = useState(0);
  const [isRecovering, setIsRecovering] = useState(false);
  const timerRef = useRef(null);

  const onContextEvents = useCallback(
    (gl) => {
      const canvas = gl.domElement;
      const handleLost = () => {
        setIsRecovering(true);
        onLost?.();
        timerRef.current = setTimeout(() => {
          setCanvasKey((k) => k + 1);
          setIsRecovering(false);
        }, timeoutMs);
      };
      const handleRestored = () => {
        if (timerRef.current) clearTimeout(timerRef.current);
        setIsRecovering(false);
        onRecovered?.();
      };
      canvas.addEventListener("webglcontextlost", handleLost);
      canvas.addEventListener("webglcontextrestored", handleRestored);
    },
    [timeoutMs, onLost, onRecovered],
  );

  return [canvasKey, onContextEvents, isRecovering];
};
