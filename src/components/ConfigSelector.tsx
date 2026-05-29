import { motion } from "framer-motion";
import { Cpu, Crosshair, Orbit } from "lucide-react";
import { reactorConfigs, type ConfigId } from "../data/reactorConfigs";
import { useReactorConfig } from "../hooks/useReactorConfig";
import { Panel } from "./layout/Panel";

const ICONS = {
  "frc-polaris": Cpu,
  "laser-inertial": Crosshair,
  "stellarator-hybrid": Orbit,
} as const;

const ICON_COLOR = "#f87171";

export function ConfigSelector() {
  const { configId, setConfigId, config } = useReactorConfig();

  return (
    <Panel title="Reactor Configuration" className="w-full max-w-md">
      <p className="mb-3 text-[10px] leading-relaxed text-zinc-500">
        Select operational profile — telemetry ranges, chart history, and core
        geometry update per config.
      </p>
      <div className="flex flex-col gap-2">
        {reactorConfigs.map((cfg) => {
          const Icon = ICONS[cfg.id];
          const active = configId === cfg.id;
          return (
            <motion.button
              key={cfg.id}
              type="button"
              onClick={() => setConfigId(cfg.id as ConfigId)}
              whileHover={{ scale: active ? 1 : 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`flex items-start gap-3 rounded border px-3 py-3 text-left transition ${
                active
                  ? "border-red-600 bg-red-600/10 ring-2 ring-rose-500"
                  : "border-zinc-800 bg-black hover:border-red-600/50"
              }`}
            >
              <div
                className={`mt-0.5 rounded p-2 ${
                  active ? "bg-red-600" : "border border-zinc-800 bg-black"
                }`}
              >
                <Icon
                  className="h-4 w-4"
                  style={{ color: active ? "#fff" : ICON_COLOR }}
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-bold uppercase tracking-wider ${
                      active ? "text-red-500" : "text-zinc-400"
                    }`}
                  >
                    {cfg.label}
                  </span>
                  <span className="shrink-0 font-mono text-[9px] text-zinc-600">
                    {cfg.codename}
                  </span>
                </div>
                <p className="mt-0.5 text-[10px] text-zinc-500">{cfg.method}</p>
              </div>
            </motion.button>
          );
        })}
      </div>
      <motion.p
        key={config.id}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-3 border-t border-zinc-800 pt-3 text-[10px] leading-relaxed text-zinc-600"
      >
        <span className="text-red-500">Active:</span> {config.description}
      </motion.p>
    </Panel>
  );
}
