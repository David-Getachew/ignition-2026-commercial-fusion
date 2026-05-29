import type { ReactNode } from "react";
import { Activity, Flame, Zap, Radiation } from "lucide-react";
import { useCountUp, formatTempCelsius } from "../hooks/useCountUp";
import { useReactorConfig } from "../hooks/useReactorConfig";
import { usePulseTrigger } from "../hooks/usePulseTrigger";
import { formatNeutronYield } from "../utils/generatePulseMetrics";
import { Panel } from "./layout/Panel";

const ICON_COLOR = "#f87171";

export function TelemetryTerminal() {
  const { isPulsing, pulseCount, pulseMetrics } = usePulseTrigger();
  const { config } = useReactorConfig();
  const { currentTest, metricsRanges } = config;

  const animating = isPulsing || pulseCount > 0;
  const showLive = isPulsing;
  const metrics = pulseMetrics;

  const tempTarget = metrics?.plasmaTempCelsius ?? currentTest.plasmaTempCelsius;
  const pulseTarget = metrics?.pulseRateHz ?? currentTest.pulseRateHz;
  const coilTarget = metrics?.fieldCoilLoad ?? 0;
  const neutronTarget = metrics?.neutronYield ?? 0;

  const tempDisplay = useCountUp(tempTarget, showLive, 1200);
  const pulseDisplay = useCountUp(Math.round(pulseTarget * 100), showLive, 800);
  const coilDisplay = useCountUp(coilTarget, showLive, 1000);
  const neutronDisplay = useCountUp(neutronTarget, showLive, 1200);

  const temp = showLive
    ? tempDisplay
    : pulseCount > 0 && metrics
      ? metrics.plasmaTempCelsius
      : 0;

  const pulseHz = showLive
    ? pulseDisplay / 100
    : pulseCount > 0 && metrics
      ? metrics.pulseRateHz
      : 0;

  const coilLoad = showLive
    ? coilDisplay
    : pulseCount > 0 && metrics
      ? metrics.fieldCoilLoad
      : 0;

  const neutron = showLive
    ? neutronDisplay
    : pulseCount > 0 && metrics
      ? metrics.neutronYield
      : 0;

  const status =
    pulseCount === 0
      ? "STANDBY"
      : isPulsing
        ? "IGNITION SEQUENCE"
        : metrics && metrics.confinementIntegrity >= metricsRanges.stableThreshold
          ? config.statusStable
          : config.statusMarginal;

  return (
    <Panel title={`Telemetry · ${config.codename}`} className="h-full">
      <div className="space-y-4">
        <TelemetryRow
          icon={<Flame className="h-4 w-4" style={{ color: ICON_COLOR }} />}
          label="Plasma Temperature"
          value={
            <span className="tabular-nums text-2xl font-bold text-red-500">
              {animating && pulseCount > 0 ? formatTempCelsius(temp) : "—"}
            </span>
          }
        />
        <TelemetryRow
          icon={<Activity className="h-4 w-4" style={{ color: ICON_COLOR }} />}
          label="Pulse Rate"
          value={
            <span className="tabular-nums text-xl font-semibold text-red-500">
              {animating && pulseCount > 0 ? `${pulseHz.toFixed(2)} Hz` : "—"}
            </span>
          }
        />
        <TelemetryRow
          icon={<Radiation className="h-4 w-4" style={{ color: ICON_COLOR }} />}
          label="Neutron Yield"
          value={
            <span className="tabular-nums text-sm font-semibold text-red-500">
              {animating && pulseCount > 0 ? formatNeutronYield(neutron) : "—"}
            </span>
          }
        />
        <TelemetryRow
          icon={<Zap className="h-4 w-4" style={{ color: ICON_COLOR }} />}
          label={config.coilLabel}
          value={
            <span className="tabular-nums text-lg font-semibold text-red-500">
              {animating && pulseCount > 0 ? `${coilLoad}%` : "—"}
            </span>
          }
        />
        <TelemetryRow
          icon={<Zap className="h-4 w-4" style={{ color: ICON_COLOR }} />}
          label="Prototype"
          value={
            <span className="text-sm font-medium text-white">
              {currentTest.prototype}
            </span>
          }
        />
        <div className="border-t border-zinc-800 pt-3">
          <p className="text-[10px] uppercase tracking-wider text-zinc-500">
            Fuel Cycle
          </p>
          <p className="mt-1 text-sm text-red-500">{currentTest.fuel}</p>
        </div>
        <div className="flex items-center justify-between rounded border border-zinc-800 bg-black px-3 py-2">
          <span className="text-[10px] uppercase tracking-wider text-zinc-500">
            Status
          </span>
          <span
            className={`text-xs font-bold uppercase ${
              status === "STANDBY" ? "text-zinc-500" : "text-red-500 animate-pulse"
            }`}
          >
            {status}
          </span>
        </div>
        <p className="text-[10px] text-zinc-600">
          Pulse #{pulseCount.toString().padStart(3, "0")}
          {metrics && pulseCount > 0 && (
            <span className="text-zinc-700">
              {" "}
              · {config.codename} seed {metrics.confinementIntegrity}
            </span>
          )}
        </p>
      </div>
    </Panel>
  );
}

function TelemetryRow({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 rounded border border-zinc-800 p-2">{icon}</div>
      <div>
        <p className="text-[10px] uppercase tracking-wider text-zinc-500">
          {label}
        </p>
        <div className="mt-1">{value}</div>
      </div>
    </div>
  );
}
