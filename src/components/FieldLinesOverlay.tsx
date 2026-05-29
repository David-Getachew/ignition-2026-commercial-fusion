import { motion } from "framer-motion";
import { usePulseTrigger } from "../hooks/usePulseTrigger";

const FIELD_LINES = [
  "M 40 120 Q 200 80 360 120",
  "M 40 200 Q 200 160 360 200",
  "M 40 280 Q 200 240 360 280",
  "M 80 60 Q 200 200 320 340",
  "M 320 60 Q 200 200 80 340",
];

export function FieldLinesOverlay() {
  const { isPulsing, isColliding } = usePulseTrigger();
  const intensity = isColliding ? 1 : isPulsing ? 0.7 : 0.35;

  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid meet"
    >
      {FIELD_LINES.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          fill="none"
          stroke="#ef4444"
          strokeWidth={1}
          strokeDasharray="6 8"
          initial={false}
          animate={{
            opacity: intensity,
            strokeDashoffset: isPulsing ? [0, -28] : 0,
          }}
          transition={{
            opacity: { duration: 0.3 },
            strokeDashoffset: {
              duration: 1.2,
              repeat: isPulsing ? Infinity : 0,
              ease: "linear",
            },
          }}
        />
      ))}
    </svg>
  );
}
