import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  generatePulseMetrics,
  type PulseMetrics,
} from "../utils/generatePulseMetrics";
import { useReactorConfig } from "./useReactorConfig";

export interface PulseState {
  isPulsing: boolean;
  isColliding: boolean;
  showBoom: boolean;
  pulseCount: number;
  pulseMetrics: PulseMetrics | null;
  triggerPulse: () => void;
  resetPulse: () => void;
}

const PulseContext = createContext<PulseState | null>(null);

const PULSE_DURATION_MS = 2400;
const COLLISION_AT_MS = 600;
const BOOM_DURATION_MS = 900;

export function PulseProvider({ children }: { children: ReactNode }) {
  const { config } = useReactorConfig();
  const [isPulsing, setIsPulsing] = useState(false);
  const [isColliding, setIsColliding] = useState(false);
  const [showBoom, setShowBoom] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);
  const [pulseMetrics, setPulseMetrics] = useState<PulseMetrics | null>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }, []);

  const resetPulse = useCallback(() => {
    clearTimers();
    setIsPulsing(false);
    setIsColliding(false);
    setShowBoom(false);
    setPulseCount(0);
    setPulseMetrics(null);
  }, [clearTimers]);

  const triggerPulse = useCallback(() => {
    if (isPulsing) return;

    clearTimers();
    const metrics = generatePulseMetrics(config.metricsRanges);
    setPulseMetrics(metrics);
    setIsPulsing(true);
    setIsColliding(false);
    setShowBoom(false);
    setPulseCount((c) => c + 1);

    timersRef.current.push(
      setTimeout(() => {
        setIsColliding(true);
        setShowBoom(true);
      }, COLLISION_AT_MS),
      setTimeout(() => setShowBoom(false), COLLISION_AT_MS + BOOM_DURATION_MS),
      setTimeout(() => {
        setIsColliding(false);
        setIsPulsing(false);
      }, PULSE_DURATION_MS),
    );
  }, [isPulsing, clearTimers, config.metricsRanges]);

  useEffect(() => {
    resetPulse();
  }, [config.id, resetPulse]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code !== "Space") return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "BUTTON") return;
      e.preventDefault();
      triggerPulse();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [triggerPulse]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  return (
    <PulseContext.Provider
      value={{
        isPulsing,
        isColliding,
        showBoom,
        pulseCount,
        pulseMetrics,
        triggerPulse,
        resetPulse,
      }}
    >
      {children}
    </PulseContext.Provider>
  );
}

export function usePulseTrigger(): PulseState {
  const ctx = useContext(PulseContext);
  if (!ctx) {
    throw new Error("usePulseTrigger must be used within PulseProvider");
  }
  return ctx;
}
