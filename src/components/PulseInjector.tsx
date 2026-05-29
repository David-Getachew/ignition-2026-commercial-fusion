import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { useReactorConfig } from "../hooks/useReactorConfig";
import { usePulseTrigger } from "../hooks/usePulseTrigger";

export function PulseInjector() {
  const { triggerPulse, isPulsing } = usePulseTrigger();
  const { config } = useReactorConfig();

  return (
    <motion.button
      type="button"
      onClick={triggerPulse}
      disabled={isPulsing}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="group flex w-full max-w-md items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-red-600 to-red-500 px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-white shadow-lg shadow-red-600/30 ring-2 ring-rose-500 transition disabled:cursor-not-allowed disabled:opacity-70 focus:outline-none focus:ring-4"
    >
      <Zap
        className="h-5 w-5 group-hover:animate-pulse"
        style={{ color: "#f87171" }}
      />
      Pulse Injector
      <span className="text-[10px] font-normal tracking-normal opacity-80">
        {config.codename} · [SPACE]
      </span>
    </motion.button>
  );
}
