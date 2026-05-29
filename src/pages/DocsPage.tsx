import { Link } from "react-router-dom";
import { ArrowLeft, BookOpen, Keyboard, MousePointerClick, Zap } from "lucide-react";
import { reactorConfigs } from "../data/reactorConfigs";
import { TopBar } from "../components/layout/TopBar";
import { Panel } from "../components/layout/Panel";

export function DocsPage() {
  return (
    <div className="scanline-overlay min-h-screen bg-black">
      <TopBar />
      <div className="mx-auto max-w-3xl px-4 py-8 md:px-6">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-sm text-red-500 transition hover:text-red-400"
        >
          <ArrowLeft className="h-4 w-4" style={{ color: "#f87171" }} />
          Back to Diagnostic Terminal
        </Link>

        <div className="mb-8 flex items-center gap-3">
          <BookOpen className="h-8 w-8 text-red-500" />
          <div>
            <h1 className="text-2xl font-bold text-white">Documentation</h1>
            <p className="text-sm text-zinc-500">
              Ignition 2026 — Interactive Portfolio Infographic
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <Panel title="What This Simulates">
            <p className="text-sm leading-relaxed text-zinc-400">
              This application is a stylized diagnostic terminal supporting three
              fusion reactor profiles:{" "}
              <strong className="text-red-500">FRC Polaris D-T</strong>,{" "}
              <strong className="text-red-500">Laser Inertial Thunderwall</strong>, and{" "}
              <strong className="text-red-500">Stellarator ARC-9 Hybrid</strong>.
              Each configuration changes telemetry ranges, historical charts, core
              geometry, and competitor benchmarks.
            </p>
          </Panel>

          <Panel title="How to Interact">
            <ul className="space-y-4 text-sm text-zinc-400">
              <li className="flex gap-3">
                <MousePointerClick
                  className="mt-0.5 h-5 w-5 shrink-0"
                  style={{ color: "#f87171" }}
                />
                <span>
                  Choose one of three <strong className="text-red-500">Reactor Configuration</strong>{" "}
                  buttons (CONFIG-A/B/C), then click <strong className="text-red-500">Pulse Injector</strong>{" "}
                  to trigger a config-specific collision and telemetry run.
                </span>
              </li>
              <li className="flex gap-3">
                <Keyboard
                  className="mt-0.5 h-5 w-5 shrink-0"
                  style={{ color: "#f87171" }}
                />
                <span>
                  Press <kbd className="rounded border border-zinc-800 px-2 py-0.5 text-red-500">Space</kbd>{" "}
                  anywhere on the home page to fire a pulse without using the mouse.
                </span>
              </li>
              <li className="flex gap-3">
                <Zap className="mt-0.5 h-5 w-5 shrink-0" style={{ color: "#f87171" }} />
                <span>
                  Watch the telemetry terminal count up to{" "}
                  <span className="tabular-nums text-red-500">150M °C</span>, the
                  confinement gauge spike, field lines intensify, and the status ticker
                  accelerate during ignition.
                </span>
              </li>
            </ul>
          </Panel>

          <Panel title="Configuration Profiles">
            <ul className="space-y-3 text-xs text-zinc-400">
              {reactorConfigs.map((cfg) => (
                <li key={cfg.id} className="border-b border-zinc-800 pb-3 last:border-0">
                  <span className="font-bold text-red-500">{cfg.codename}</span> — {cfg.label}
                  <br />
                  <span className="text-zinc-500">{cfg.description}</span>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Component Map">
            <table className="w-full text-left text-xs text-zinc-400">
              <thead>
                <tr className="border-b border-zinc-800 text-red-500">
                  <th className="py-2 pr-4">UI Region</th>
                  <th className="py-2">Module</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {[
                  ["Reactor cutaway & plasma rings", "ReactorCore.tsx"],
                  ["Pulse Injector CTA", "PulseInjector.tsx"],
                  ["Live telemetry readouts", "TelemetryTerminal.tsx"],
                  ["Temperature history chart", "TemperatureChart.tsx"],
                  ["Confinement radial gauge", "ConfinementGauge.tsx"],
                  ["Competitor comparison", "CompetitorCard.tsx"],
                  ["Magnetic field overlay", "FieldLinesOverlay.tsx"],
                  ["Diagnostic log ticker", "StatusTicker.tsx"],
                  ["Reactor config selector", "ConfigSelector.tsx"],
                  ["Config profiles & ranges", "data/reactorConfigs.ts"],
                ].map(([region, mod]) => (
                  <tr key={mod}>
                    <td className="py-2 pr-4">{region}</td>
                    <td className="py-2 font-mono text-red-500">{mod}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Panel>

          <Panel title="Deploy on Vercel">
            <p className="text-sm text-zinc-400">
              Build with <code className="text-red-500">npm run build</code> and deploy
              the <code className="text-red-500">dist</code> folder. The included{" "}
              <code className="text-red-500">vercel.json</code> rewrites all routes to{" "}
              <code className="text-red-500">index.html</code> for SPA routing — so{" "}
              <code className="text-red-500">/docs</code> works on direct refresh.
            </p>
          </Panel>
        </div>
      </div>
    </div>
  );
}
