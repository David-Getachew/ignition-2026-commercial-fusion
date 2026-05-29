import { useReactorConfig } from "../hooks/useReactorConfig";
import { usePulseTrigger } from "../hooks/usePulseTrigger";

export function StatusTicker() {
  const { isPulsing } = usePulseTrigger();
  const { config } = useReactorConfig();
  const doubled = [...config.tickerLines, ...config.tickerLines];

  return (
    <div className="overflow-hidden border-t border-zinc-800 bg-black py-2">
      <div
        key={config.id}
        className={`flex whitespace-nowrap ${isPulsing ? "animate-marquee-fast" : "animate-marquee"}`}
      >
        {doubled.map((line, i) => (
          <span
            key={`${config.id}-${i}`}
            className="mx-8 text-xs uppercase tracking-wider text-zinc-500"
          >
            <span className="mr-2 text-red-500">▸</span>
            <span className="text-zinc-600">[{config.codename}]</span> {line}
          </span>
        ))}
      </div>
    </div>
  );
}
