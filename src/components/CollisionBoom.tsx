import { motion, AnimatePresence } from "framer-motion";
import { usePulseTrigger } from "../hooks/usePulseTrigger";

const SHOCKWAVES = [0, 1, 2, 3];

export function CollisionBoom() {
  const { showBoom } = usePulseTrigger();

  return (
    <AnimatePresence>
      {showBoom && (
        <div
          className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
          aria-hidden
        >
          {/* Screen flash */}
          <motion.div
            className="absolute inset-0 bg-red-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.35, 0.12, 0] }}
            transition={{ duration: 0.45, times: [0, 0.08, 0.25, 1] }}
          />

          {/* Expanding shockwave rings */}
          {SHOCKWAVES.map((i) => (
            <motion.div
              key={i}
              className="absolute rounded-full border-2 border-red-500"
              style={{ width: 40, height: 40 }}
              initial={{ scale: 0.2, opacity: 0.9 }}
              animate={{ scale: 4 + i * 1.2, opacity: 0 }}
              transition={{
                duration: 0.7 + i * 0.1,
                delay: i * 0.06,
                ease: "easeOut",
              }}
            />
          ))}

          {/* Core burst */}
          <motion.div
            className="absolute h-24 w-24 rounded-full bg-red-600 blur-xl"
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 3.5, opacity: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          />

          {/* Ignition label */}
          <motion.span
            className="absolute text-2xl font-black uppercase tracking-[0.35em] text-red-500 drop-shadow-[0_0_20px_#ef4444]"
            initial={{ scale: 0.3, opacity: 0, y: 8 }}
            animate={{ scale: [0.3, 1.15, 1], opacity: [0, 1, 0], y: [8, 0, -12] }}
            transition={{ duration: 0.65, times: [0, 0.2, 1] }}
          >
            Ignition
          </motion.span>

          {/* Debris shards */}
          {Array.from({ length: 12 }, (_, i) => {
            const angle = (i / 12) * Math.PI * 2;
            const dist = 80 + Math.random() * 40;
            return (
              <motion.div
                key={i}
                className="absolute h-1 w-6 origin-left rounded-full bg-red-500"
                style={{ rotate: `${(angle * 180) / Math.PI}deg` }}
                initial={{ scaleX: 0, opacity: 1 }}
                animate={{
                  scaleX: 1,
                  x: Math.cos(angle) * dist,
                  y: Math.sin(angle) * dist,
                  opacity: 0,
                }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            );
          })}
        </div>
      )}
    </AnimatePresence>
  );
}
