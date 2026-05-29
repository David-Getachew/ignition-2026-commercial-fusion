import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { motion } from "framer-motion";
import { Activity, Flame, Zap } from "lucide-react";
import { useReactorConfig } from "../hooks/useReactorConfig";
import { Panel } from "./layout/Panel";

const ICON_COLOR = "#f87171";
const ICONS = [Flame, Activity, Zap, Flame];

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: { payload: { year: number; temp: number; prototype: string } }[];
}) {
  if (!active || !payload?.[0]) return null;
  const d = payload[0].payload;
  return (
    <div className="border border-zinc-800 bg-black px-3 py-2 text-xs">
      <p className="font-bold text-red-500">{d.year}</p>
      <p className="tabular-nums text-white">{d.temp}M °C</p>
      <p className="text-zinc-500">{d.prototype}</p>
    </div>
  );
}

export function TemperatureChart() {
  const { config } = useReactorConfig();

  const chartData = config.historicalTemperatures.map((d) => ({
    year: d.year,
    temp: d.tempMillionC,
    prototype: d.prototype,
  }));

  return (
    <Panel title={config.chartTitle} className="h-full">
      <motion.div
        key={config.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="h-48 w-full md:h-56"
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={`tempGradient-${config.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ef4444" stopOpacity={0.9} />
                <stop offset="100%" stopColor="#000000" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#27272a" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="year"
              stroke="#52525b"
              tick={{ fill: "#ef4444", fontSize: 11 }}
              axisLine={{ stroke: "#27272a" }}
            />
            <YAxis
              stroke="#52525b"
              tick={{ fill: "#71717a", fontSize: 10 }}
              axisLine={{ stroke: "#27272a" }}
              tickFormatter={(v) => `${v}M`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="temp"
              stroke="#ef4444"
              strokeWidth={2}
              fill={`url(#tempGradient-${config.id})`}
              dot={({ cx, cy, index }) => {
                const Icon = ICONS[index % ICONS.length];
                if (cx == null || cy == null) return null;
                return (
                  <g key={index} transform={`translate(${cx - 8}, ${cy - 8})`}>
                    <foreignObject width={16} height={16}>
                      <Icon size={16} color={ICON_COLOR} strokeWidth={2} />
                    </foreignObject>
                  </g>
                );
              }}
              activeDot={{ r: 6, fill: "#ef4444", stroke: "#f87171" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
      <div className="mt-2 flex flex-wrap gap-3 text-[10px] text-zinc-500">
        {chartData.map((d) => (
          <span key={d.year}>
            <span className="text-red-500">{d.year}</span> {d.prototype} ({d.temp}M)
          </span>
        ))}
      </div>
    </Panel>
  );
}
