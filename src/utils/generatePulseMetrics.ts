import type { MetricsRanges } from "../data/reactorConfigs";

export interface PulseMetrics {
  confinementIntegrity: number;
  rampIntegrity: number;
  plasmaTempCelsius: number;
  pulseRateHz: number;
  fieldCoilLoad: number;
  neutronYield: number;
  helionOutput: number;
  competitorBar: number;
}

function randBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function randInt(min: number, max: number): number {
  return Math.floor(randBetween(min, max + 1));
}

export function generatePulseMetrics(ranges: MetricsRanges): PulseMetrics {
  const [cMin, cMax] = ranges.confinementIntegrity;
  const [rMin, rMax] = ranges.rampIntegrity;
  const [tMin, tMax] = ranges.plasmaTempCelsius;
  const [pMin, pMax] = ranges.pulseRateHz;
  const [fMin, fMax] = ranges.fieldCoilLoad;
  const [nMin, nMax] = ranges.neutronYield;
  const [hMin, hMax] = ranges.helionOutput;
  const [compMin, compMax] = ranges.competitorBar;

  return {
    confinementIntegrity: randInt(cMin, cMax),
    rampIntegrity: randInt(rMin, rMax),
    plasmaTempCelsius: Math.round(randBetween(tMin, tMax)),
    pulseRateHz: Math.round(randBetween(pMin, pMax) * 100) / 100,
    fieldCoilLoad: randInt(fMin, fMax),
    neutronYield: Math.round(randBetween(nMin, nMax)),
    helionOutput: randInt(hMin, hMax),
    competitorBar: randInt(compMin, compMax),
  };
}

export function formatNeutronYield(n: number): string {
  if (n >= 1e14) return `${(n / 1e14).toFixed(2)}×10¹⁴`;
  return n.toExponential(2);
}
