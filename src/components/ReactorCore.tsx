import { motion, AnimatePresence } from "framer-motion";
import { useReactorConfig } from "../hooks/useReactorConfig";
import { usePulseTrigger } from "../hooks/usePulseTrigger";
import { CollisionBoom } from "./CollisionBoom";
import { FieldLinesOverlay } from "./FieldLinesOverlay";
import { ReactorVessel } from "./ReactorVessel";

const SPARKS = Array.from({ length: 12 }, (_, i) => ({
  angle: (i / 12) * Math.PI * 2,
  id: i,
}));

export function ReactorCore() {
  const { isPulsing, isColliding, showBoom } = usePulseTrigger();
  const { config } = useReactorConfig();
  const isLaser = config.reactorVisual === "laser";

  return (
    <motion.div
      key={config.id}
      initial={{ opacity: 0.6, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35 }}
      className={`relative mx-auto aspect-square w-full max-w-lg ${showBoom ? "animate-reactor-shake" : ""}`}
    >
      <CollisionBoom />
      <FieldLinesOverlay />
      <svg
        viewBox="0 0 400 400"
        className="relative z-10 h-full w-full"
        aria-label={`${config.method} reactor core`}
      >
        <defs>
          <filter id="plasmaGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="coreFlash" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="1" />
            <stop offset="40%" stopColor="#ef4444" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <filter id="boomBlur" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="12" />
          </filter>
        </defs>

        <ReactorVessel visual={config.reactorVisual} />

        {/* Boom shockwaves in SVG */}
        <AnimatePresence>
          {showBoom &&
            [0, 1, 2].map((ring) => (
              <motion.ellipse
                key={`wave-${ring}`}
                cx="200"
                cy="200"
                rx="30"
                ry="25"
                fill="none"
                stroke="#ef4444"
                strokeWidth={3 - ring}
                initial={{ opacity: 0.9, scale: 0.3 }}
                animate={{ opacity: 0, scale: 2.5 + ring * 0.8 }}
                transition={{ duration: 0.65, delay: ring * 0.08, ease: "easeOut" }}
              />
            ))}
        </AnimatePresence>

        <AnimatePresence>
          {isColliding && (
            <>
              <motion.ellipse
                cx="200"
                cy="200"
                rx="80"
                ry="65"
                fill="url(#coreFlash)"
                filter="url(#boomBlur)"
                initial={{ opacity: 0, scale: 0.2 }}
                animate={{ opacity: [0, 1, 0.7, 0], scale: [0.2, 2.4, 1.8, 1] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55 }}
              />
              <motion.ellipse
                cx="200"
                cy="200"
                rx="50"
                ry="42"
                fill="#ef4444"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: [1, 0.8, 0], scale: [0, 1.6, 2.2] }}
                transition={{ duration: 0.4 }}
              />
            </>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isColliding &&
            SPARKS.map(({ angle, id }) => (
              <motion.circle
                key={id}
                cx={200 + Math.cos(angle) * 40}
                cy={200 + Math.sin(angle) * 34}
                r={3 + (id % 3)}
                fill="#ef4444"
                initial={{ opacity: 1 }}
                animate={{
                  opacity: 0,
                  cx: 200 + Math.cos(angle) * (110 + id * 4),
                  cy: 200 + Math.sin(angle) * (95 + id * 3),
                }}
                transition={{ duration: 0.65, ease: "easeOut" }}
              />
            ))}
        </AnimatePresence>

        {isLaser ? (
          <>
            <motion.circle
              cx="200"
              cy="200"
              r="22"
              fill="none"
              stroke="#ef4444"
              strokeWidth="3"
              filter="url(#plasmaGlow)"
              className="animate-pulse"
              animate={{
                r: isPulsing ? 8 : [18, 26, 18],
                opacity: showBoom ? [1, 1.5, 1] : 1,
              }}
              transition={
                isPulsing
                  ? { r: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } }
                  : { r: { duration: 2, repeat: Infinity } }
              }
            />
            <motion.circle
              cx="200"
              cy="200"
              r="38"
              fill="none"
              stroke="#ef4444"
              strokeWidth="1.5"
              strokeOpacity="0.5"
              animate={{ r: isPulsing ? 12 : [34, 42, 34] }}
              transition={
                isPulsing
                  ? { duration: 0.6 }
                  : { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
              }
            />
          </>
        ) : (
          <>
            <motion.ellipse
              cy="200"
              rx={config.reactorVisual === "stellarator" ? 22 : 28}
              ry={config.reactorVisual === "stellarator" ? 40 : 48}
              fill="none"
              stroke="#ef4444"
              strokeWidth="3"
              filter="url(#plasmaGlow)"
              className="animate-pulse"
              animate={{
                cx: isPulsing ? 200 : [125, 145, 125],
                scale: showBoom ? [1, 1.15, 1] : 1,
              }}
              transition={
                isPulsing
                  ? {
                      cx: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
                      scale: { duration: 0.35 },
                    }
                  : { cx: { duration: 3, repeat: Infinity, ease: "easeInOut" } }
              }
            />
            <motion.ellipse
              cy="200"
              rx={config.reactorVisual === "stellarator" ? 22 : 28}
              ry={config.reactorVisual === "stellarator" ? 40 : 48}
              fill="none"
              stroke="#ef4444"
              strokeWidth="3"
              filter="url(#plasmaGlow)"
              className="animate-pulse"
              animate={{
                cx: isPulsing ? 200 : [275, 255, 275],
                scale: showBoom ? [1, 1.15, 1] : 1,
              }}
              transition={
                isPulsing
                  ? {
                      cx: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
                      scale: { duration: 0.35 },
                    }
                  : { cx: { duration: 3, repeat: Infinity, ease: "easeInOut" } }
              }
            />
          </>
        )}
      </svg>
    </motion.div>
  );
}
