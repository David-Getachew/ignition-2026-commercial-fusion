import { motion } from "framer-motion";
import { useReactorConfig } from "../hooks/useReactorConfig";
import { usePulseTrigger } from "../hooks/usePulseTrigger";
import { Panel } from "./layout/Panel";

export function ConfinementGauge() {
  const { isPulsing, isColliding, pulseCount, pulseMetrics } = usePulseTrigger();
  const { config } = useReactorConfig();

  const idle =
    config.id === "laser-inertial" ? 18 : config.id === "stellarator-hybrid" ? 24 : 12;

  const target =
    pulseCount === 0 || !pulseMetrics
      ? idle
      : isColliding
        ? pulseMetrics.confinementIntegrity
        : isPulsing
          ? pulseMetrics.rampIntegrity
          : pulseMetrics.confinementIntegrity;

  const circumference = 2 * Math.PI * 42;
  const offset = circumference - (target / 100) * circumference;

  return (
    <Panel title="Confinement Integrity">
      <div className="flex items-center gap-4">
        <svg width="100" height="100" viewBox="0 0 100 100" className="-rotate-90">
          <circle cx="50" cy="50" r="42" fill="none" stroke="#27272a" strokeWidth="8" />
          <motion.circle
            key={config.id}
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="#ef4444"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={false}
            animate={{ strokeDashoffset: offset }}
            transition={{ type: "spring", stiffness: isColliding ? 120 : 80, damping: 15 }}
          />
        </svg>
        <div>
          <motion.p
            key={`${config.id}-${pulseCount}-${target}`}
            className="tabular-nums text-3xl font-bold text-red-500"
            initial={isColliding ? { scale: 1.3 } : false}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 12 }}
          >
            {pulseCount === 0 ? "—" : `${target}%`}
          </motion.p>
          <p className="text-[10px] uppercase tracking-wider text-zinc-500">
            {config.integrityLabel}
          </p>
          {pulseMetrics && pulseCount > 0 && (
            <p className="mt-1 tabular-nums text-[10px] text-zinc-600">
              max {config.metricsRanges.confinementIntegrity[1]}% ·{" "}
              {config.codename}
            </p>
          )}
        </div>
      </div>
    </Panel>
  );
}
