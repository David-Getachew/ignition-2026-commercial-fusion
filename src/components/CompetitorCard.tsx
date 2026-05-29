import { motion } from "framer-motion";
import { Crosshair } from "lucide-react";
import { useReactorConfig } from "../hooks/useReactorConfig";
import { usePulseTrigger } from "../hooks/usePulseTrigger";
import { Panel } from "./layout/Panel";

export function CompetitorCard() {
  const { isPulsing, pulseCount, pulseMetrics } = usePulseTrigger();
  const { config } = useReactorConfig();
  const { competitorTech, currentTest, method } = config;

  const primaryBar = pulseCount === 0 ? 28 : (pulseMetrics?.helionOutput ?? 88);
  const competitorBar =
    pulseCount === 0 ? 0 : (pulseMetrics?.competitorBar ?? 60);

  const methodTag = method.split(" ")[0].slice(0, 4).toUpperCase();

  return (
    <Panel title="Technology Comparison">
      <div className="space-y-3">
        <div>
          <div className="mb-1 flex justify-between text-[10px] uppercase tracking-wider">
            <span className="text-red-500">{currentTest.prototype}</span>
            <span className="tabular-nums text-zinc-400">
              {methodTag} · {pulseCount > 0 ? `${primaryBar}%` : "idle"}
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded bg-zinc-900">
            <motion.div
              key={`primary-${config.id}`}
              className="h-full bg-red-600"
              initial={{ width: "28%" }}
              animate={{ width: `${primaryBar}%` }}
              transition={{ duration: isPulsing ? 0.6 : 0.4 }}
            />
          </div>
        </div>
        <div>
          <div className="mb-1 flex items-center justify-between text-[10px] uppercase tracking-wider">
            <span className="flex items-center gap-1 text-zinc-400">
              <Crosshair className="h-3 w-3" style={{ color: "#f87171" }} />
              {competitorTech.name}
            </span>
            <span className="tabular-nums text-red-500">
              {competitorTech.laserPowerMultiplier > 20
                ? `${competitorTech.laserPowerMultiplier}× laser`
                : `${competitorTech.laserPowerMultiplier}× rel.`}
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded bg-zinc-900">
            <motion.div
              key={`comp-${config.id}`}
              className="h-full bg-red-500/60"
              initial={{ width: 0 }}
              animate={{ width: `${competitorBar}%` }}
              transition={{ duration: 1 }}
            />
          </div>
          <p className="mt-1 text-[10px] text-zinc-600">{competitorTech.method}</p>
          <p className="text-[10px] text-zinc-500">{competitorTech.status}</p>
        </div>
      </div>
    </Panel>
  );
}
