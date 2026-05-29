import { ConfigSelector } from "../components/ConfigSelector";
import { CompetitorCard } from "../components/CompetitorCard";
import { ConfinementGauge } from "../components/ConfinementGauge";
import { PulseInjector } from "../components/PulseInjector";
import { ReactorCore } from "../components/ReactorCore";
import { StatusTicker } from "../components/StatusTicker";
import { TelemetryTerminal } from "../components/TelemetryTerminal";
import { TemperatureChart } from "../components/TemperatureChart";
import { TopBar } from "../components/layout/TopBar";
import { usePulseTrigger } from "../hooks/usePulseTrigger";

function ReactorSection() {
  const { showBoom } = usePulseTrigger();

  return (
    <section
      className={`flex flex-col items-center justify-center gap-6 lg:col-span-7 lg:row-span-2 ${showBoom ? "animate-reactor-shake" : ""}`}
    >
      <ConfigSelector />
      <PulseInjector />
      <ReactorCore />
    </section>
  );
}

export function HomePage() {
  return (
    <div className="scanline-overlay flex min-h-screen flex-col bg-black">
      <TopBar />
      <main className="grid flex-1 grid-cols-1 gap-4 p-4 lg:grid-cols-12 lg:grid-rows-[1fr_auto_auto] lg:gap-4 lg:p-6">
        <ReactorSection />
        {/* Right rail */}
        <aside className="flex flex-col gap-4 lg:col-span-5 lg:row-span-2">
          <TelemetryTerminal />
          <ConfinementGauge />
          <CompetitorCard />
        </aside>

        {/* Bottom chart */}
        <section className="lg:col-span-12">
          <TemperatureChart />
        </section>
      </main>
      <StatusTicker />
    </div>
  );
}
