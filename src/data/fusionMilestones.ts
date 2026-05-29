export interface CurrentTest {
  prototype: string;
  fuel: string;
  plasmaTempCelsius: number;
  pulseRateHz: number;
  status: string;
}

export interface CompetitorTech {
  name: string;
  method: string;
  laserPowerMultiplier: number;
  status: string;
}

export interface HistoricalTemperature {
  year: number;
  tempMillionC: number;
  prototype: string;
}

export interface FusionMilestones {
  currentTest: CurrentTest;
  competitorTech: CompetitorTech;
  historicalTemperatures: HistoricalTemperature[];
}

export const fusionMilestones: FusionMilestones = {
  currentTest: {
    prototype: "Helion Polaris (7th Gen)",
    fuel: "Deuterium-Tritium (D-T)",
    plasmaTempCelsius: 150000000,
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
};
