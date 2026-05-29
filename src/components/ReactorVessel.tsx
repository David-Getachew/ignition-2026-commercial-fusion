import type { ReactorVisual } from "../data/reactorConfigs";

interface ReactorVesselProps {
  visual: ReactorVisual;
}

/** Static cutaway shell — varies per reactor configuration */
export function ReactorVessel({ visual }: ReactorVesselProps) {
  if (visual === "laser") {
    return (
      <>
        <circle cx="200" cy="200" r="155" fill="none" stroke="#27272a" strokeWidth="3" />
        <circle cx="200" cy="200" r="55" fill="#0a0a0a" stroke="#27272a" strokeWidth="2" />
        {Array.from({ length: 8 }, (_, i) => {
          const angle = (i / 8) * Math.PI * 2 - Math.PI / 2;
          const x1 = 200 + Math.cos(angle) * 150;
          const y1 = 200 + Math.sin(angle) * 150;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={200}
              y2={200}
              stroke="#3f3f46"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
          );
        })}
        <rect x="178" y="8" width="44" height="20" rx="2" fill="#000" stroke="#ef4444" strokeWidth="1" />
        <text x="200" y="395" textAnchor="middle" fill="#71717a" fontSize="10" fontFamily="Outfit, sans-serif">
          LASER ICF CHAMBER
        </text>
      </>
    );
  }

  if (visual === "stellarator") {
    return (
      <>
        {[0, 1, 2, 3, 4].map((i) => (
          <ellipse
            key={i}
            cx={200 + Math.cos((i / 5) * Math.PI * 2) * 8}
            cy={200 + Math.sin((i / 5) * Math.PI * 2) * 6}
            rx="155"
            ry="135"
            fill="none"
            stroke="#27272a"
            strokeWidth={i === 0 ? 3 : 1}
            opacity={0.4 + i * 0.12}
            transform={`rotate(${i * 18} 200 200)`}
          />
        ))}
        <ellipse cx="200" cy="200" rx="110" ry="95" fill="#0a0a0a" stroke="#27272a" strokeWidth="2" />
        <path
          d="M 200 105 Q 280 200 200 295 Q 120 200 200 105"
          fill="none"
          stroke="#3f3f46"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <text x="200" y="395" textAnchor="middle" fill="#71717a" fontSize="10" fontFamily="Outfit, sans-serif">
          STELLARATOR VESSEL · ARC-9
        </text>
      </>
    );
  }

  return (
    <>
      <ellipse cx="200" cy="200" rx="170" ry="150" fill="none" stroke="#27272a" strokeWidth="3" />
      <ellipse
        cx="200"
        cy="200"
        rx="140"
        ry="120"
        fill="none"
        stroke="#3f3f46"
        strokeWidth="1"
        strokeDasharray="4 6"
      />
      <ellipse cx="200" cy="200" rx="100" ry="85" fill="#0a0a0a" stroke="#27272a" strokeWidth="2" />
      <rect x="185" y="20" width="30" height="24" rx="2" fill="#000" stroke="#27272a" />
      <rect x="185" y="356" width="30" height="24" rx="2" fill="#000" stroke="#27272a" />
      <text x="200" y="395" textAnchor="middle" fill="#71717a" fontSize="10" fontFamily="Outfit, sans-serif">
        FRC CONFINEMENT CHAMBER
      </text>
    </>
  );
}
