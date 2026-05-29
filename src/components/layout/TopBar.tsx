import { Link } from "react-router-dom";
import { BookOpen, Radio } from "lucide-react";
import { useReactorConfig } from "../../hooks/useReactorConfig";

export function TopBar() {
  const { config } = useReactorConfig();

  return (
    <header className="flex items-center justify-between border-b border-zinc-800 bg-black px-4 py-3 md:px-6">
      <div className="flex items-center gap-3">
        <Radio className="h-5 w-5 text-red-500" strokeWidth={2} />
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-red-500">
            {config.codename} · {config.method}
          </p>
          <h1 className="text-sm font-bold text-white md:text-lg">
            Ignition 2026: Commercial Fusion Plasma Confinement
          </h1>
        </div>
      </div>
      <Link
        to="/docs"
        className="flex items-center gap-2 rounded border border-red-600 bg-black px-4 py-2 text-xs font-semibold uppercase tracking-wider text-red-500 ring-rose-500 transition hover:scale-105 hover:bg-red-600 hover:text-white focus:outline-none focus:ring-2"
      >
        <BookOpen className="h-4 w-4" style={{ color: "#f87171" }} />
        Documentation
      </Link>
    </header>
  );
}
