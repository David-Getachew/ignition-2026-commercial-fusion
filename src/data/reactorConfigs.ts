import type { CurrentTest, CompetitorTech, HistoricalTemperature } from "./fusionMilestones";

export type ConfigId = "frc-polaris" | "laser-inertial" | "stellarator-hybrid";
export type ReactorVisual = "frc" | "laser" | "stellarator";

export interface MetricsRanges {
  confinementIntegrity: [number, number];
  rampIntegrity: [number, number];
  plasmaTempCelsius: [number, number];
  pulseRateHz: [number, number];
  fieldCoilLoad: [number, number];
  neutronYield: [number, number];
  helionOutput: [number, number];
  competitorBar: [number, number];
  stableThreshold: number;
}

export interface ReactorConfig {
  id: ConfigId;
  label: string;
  codename: string;
  method: string;
  description: string;
  currentTest: CurrentTest;
  competitorTech: CompetitorTech;
  historicalTemperatures: HistoricalTemperature[];
  metricsRanges: MetricsRanges;
  reactorVisual: ReactorVisual;
  tickerLines: string[];
  coilLabel: string;
  integrityLabel: string;
  chartTitle: string;
  statusStable: string;
  statusMarginal: string;
}

export const reactorConfigs: ReactorConfig[] = [
  {
    id: "frc-polaris",
    label: "FRC · Polaris D-T",
    codename: "CONFIG-A",
    method: "Field-Reversed Configuration",
    description:
      "Pulsed FRC merge — high-temperature D-T shots with stable axial confinement.",
    currentTest: {
      prototype: "Helion Polaris (7th Gen)",
      fuel: "Deuterium-Tritium (D-T)",
      plasmaTempCelsius: 150_000_000,
      pulseRateHz: 1,
      status: "Stable Confinement",
    },
    competitorTech: {
      name: "Inertia Thunderwall",
      method: "Laser-Induced Inertial Confinement",
      laserPowerMultiplier: 50,
      status: "Prototype Build",
    },
    historicalTemperatures: [
      { year: 2018, tempMillionC: 20, prototype: "Venti" },
      { year: 2021, tempMillionC: 100, prototype: "Trenta" },
      { year: 2024, tempMillionC: 120, prototype: "Polaris Alpha" },
      { year: 2026, tempMillionC: 150, prototype: "Polaris D-T" },
    ],
    metricsRanges: {
      confinementIntegrity: [86, 99],
      rampIntegrity: [48, 74],
      plasmaTempCelsius: [142_000_000, 158_000_000],
      pulseRateHz: [0.88, 1.14],
      fieldCoilLoad: [78, 96],
      neutronYield: [1.2e14, 2.8e14],
      helionOutput: [82, 97],
      competitorBar: [58, 72],
      stableThreshold: 95,
    },
    reactorVisual: "frc",
    tickerLines: [
      "FRC field reversed — axial symmetry nominal",
      "D-T injection manifold pressurized",
      "Magnetic mirror ratio 12:1 within tolerance",
      "Polaris 7th Gen confinement coil synchronized",
      "Neutron flux detectors armed",
    ],
    coilLabel: "Field Coil Load",
    integrityLabel: "Field Reversal Lock",
    chartTitle: "FRC Plasma Temperature Milestones (Million °C)",
    statusStable: "Stable Confinement",
    statusMarginal: "Confinement Hold",
  },
  {
    id: "laser-inertial",
    label: "Laser · Thunderwall",
    codename: "CONFIG-B",
    method: "Laser-Induced Inertial Confinement",
    description:
      "Petawatt laser compression — extreme peak temperatures, faster shot cadence, lower wall confinement.",
    currentTest: {
      prototype: "Inertia Thunderwall Mk.IV",
      fuel: "Cryogenic D-T Pellet",
      plasmaTempCelsius: 175_000_000,
      pulseRateHz: 3.2,
      status: "Peak Compression",
    },
    competitorTech: {
      name: "Helion Polaris (7th Gen)",
      method: "Field-Reversed Configuration",
      laserPowerMultiplier: 12,
      status: "Operational",
    },
    historicalTemperatures: [
      { year: 2018, tempMillionC: 35, prototype: "Spark-1" },
      { year: 2021, tempMillionC: 85, prototype: "Bolt-3" },
      { year: 2024, tempMillionC: 140, prototype: "Thunderwall β" },
      { year: 2026, tempMillionC: 175, prototype: "Thunderwall Mk.IV" },
    ],
    metricsRanges: {
      confinementIntegrity: [72, 92],
      rampIntegrity: [38, 62],
      plasmaTempCelsius: [165_000_000, 188_000_000],
      pulseRateHz: [2.4, 4.1],
      fieldCoilLoad: [88, 100],
      neutronYield: [2.5e14, 4.2e14],
      helionOutput: [65, 84],
      competitorBar: [70, 88],
      stableThreshold: 88,
    },
    reactorVisual: "laser",
    tickerLines: [
      "Laser array charged — 50× overdrive engaged",
      "Hohlraum symmetry correction active",
      "Pellet injection track locked",
      "Shock front convergence in 600ms window",
      "X-ray diagnostics sampling ablation rate",
    ],
    coilLabel: "Laser Array Load",
    integrityLabel: "Compression Symmetry",
    chartTitle: "Laser-ICF Temperature Milestones (Million °C)",
    statusStable: "Peak Compression",
    statusMarginal: "Symmetry Drift",
  },
  {
    id: "stellarator-hybrid",
    label: "Stellarator · ARC-9",
    codename: "CONFIG-C",
    method: "Quasi-Isodynamic Stellarator Hybrid",
    description:
      "Continuous steady-state path — highest confinement integrity, moderate temperature, low pulse cadence.",
    currentTest: {
      prototype: "ARC-9 Hybrid Stellarator",
      fuel: "Deuterium-Helium-3 (D-He³)",
      plasmaTempCelsius: 118_000_000,
      pulseRateHz: 0.45,
      status: "Steady-State Lock",
    },
    competitorTech: {
      name: "Inertia Thunderwall Mk.IV",
      method: "Laser-Induced Inertial Confinement",
      laserPowerMultiplier: 50,
      status: "Prototype Build",
    },
    historicalTemperatures: [
      { year: 2018, tempMillionC: 15, prototype: "ARC-3" },
      { year: 2021, tempMillionC: 52, prototype: "ARC-6" },
      { year: 2024, tempMillionC: 95, prototype: "ARC-8" },
      { year: 2026, tempMillionC: 118, prototype: "ARC-9 Hybrid" },
    ],
    metricsRanges: {
      confinementIntegrity: [91, 99],
      rampIntegrity: [62, 82],
      plasmaTempCelsius: [108_000_000, 128_000_000],
      pulseRateHz: [0.32, 0.58],
      fieldCoilLoad: [62, 78],
      neutronYield: [0.6e14, 1.4e14],
      helionOutput: [88, 99],
      competitorBar: [45, 58],
      stableThreshold: 93,
    },
    reactorVisual: "stellarator",
    tickerLines: [
      "Quasi-isodynamic field optimized — QI ratio 4.2",
      "D-He³ fueling manifold in steady flow",
      "Bootstrap current suppressed — neoclassical transport low",
      "Divertor heat flux within tungsten limit",
      "Continuous operation clock: 142h elapsed",
    ],
    coilLabel: "Toroidal Coil Load",
    integrityLabel: "Magnetic Surface Quality",
    chartTitle: "Stellarator Temperature Milestones (Million °C)",
    statusStable: "Steady-State Lock",
    statusMarginal: "Surface Re-alignment",
  },
];

export const defaultConfigId: ConfigId = "frc-polaris";

export function getConfigById(id: ConfigId): ReactorConfig {
  return reactorConfigs.find((c) => c.id === id) ?? reactorConfigs[0];
}
