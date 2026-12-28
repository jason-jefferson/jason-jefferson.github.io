"use client";

import type { KeyboardEvent } from "react";

interface TransitJunctionSvgProps {
  hoveredStation: string | null;
  pinnedStation: string | null;
  onHover: (id: string | null) => void;
  onTogglePin: (id: string) => void;
  variant?: "junction" | "band";
}

const ROUTES = {
  green: {
    id: "safety-champion-hub",
    num: "01",
    label: "Line 01 — Safety Champion Hub (continues east across concourse)",
    stroke: "#1f9d64",
    badgeFill: "#146b43",
  },
  orange: {
    id: "pixelpolish",
    num: "02",
    label: "Line 02 — PixelPolish (splits northbound and continues east)",
    stroke: "#ea6a1f",
    badgeFill: "#c44d10",
  },
  cobalt: {
    id: "youtube-ai-knowledge-hub",
    num: "03",
    label: "Line 03 — YouTube AI Knowledge Hub (splits northbound)",
    stroke: "#2d6df6",
    badgeFill: "#1d55c9",
  },
} as const;

const GEOMETRY = {
  junction: {
    viewBox: "-2 0 1004 305",
    preserveAspectRatio: "xMidYMax meet",
    className: "block h-full w-full overflow-hidden",
    greenPath: "M 36 196 L 142 196 L 224 278 L 962 278",
    greenLeftBadgeY: 184,
    greenLeftTextY: 200.5,
    greenRightBadgeY: 267,
    greenRightTextY: 282.5,
    cobaltPath: "M 36 278 L 142 278 L 212 208 L 580 208 L 624 164 L 624 34",
    cobaltLeftBadgeY: 266,
    cobaltLeftTextY: 282.5,
    topBadgeY: 4,
    topBadgeTextY: 20.5,
    orangeNorthPath: "M 36 232 L 594 232 L 660 166 L 660 34",
    orangeSpurPath: "M 190 186 L 200 186 M 210 186 L 220 186 M 230 186 L 240 186",
    orangeEastPath: "M 252 186 L 346 186 L 414 254 L 962 254",
    orangeEastHitPath: "M 186 186 L 346 186 L 414 254 L 962 254",
    orangeLeftBadgeY: 220,
    orangeLeftTextY: 236.5,
    orangeRightBadgeY: 243,
    orangeRightTextY: 258.5,
    t1Y: 196,
    t1H: 82,
    t1Circles: [196, 232, 278],
    t2Y: 208,
    t2H: 70,
    t2Circles: [208, 232, 278],
    t3Y: 208,
    t3H: 70,
    t3Circles: [208, 232, 254, 278],
    t4Y: 100,
  },
  band: {
    viewBox: "-2 0 1004 196",
    preserveAspectRatio: "xMidYMid meet",
    className: "block h-auto w-full overflow-hidden",
    greenPath: "M 36 92 L 142 92 L 224 174 L 962 174",
    greenLeftBadgeY: 80,
    greenLeftTextY: 96.5,
    greenRightBadgeY: 163,
    greenRightTextY: 178.5,
    cobaltPath: "M 36 174 L 142 174 L 212 104 L 580 104 L 624 60 L 624 30",
    cobaltLeftBadgeY: 162,
    cobaltLeftTextY: 178.5,
    topBadgeY: 2,
    topBadgeTextY: 18.5,
    orangeNorthPath: "M 36 128 L 594 128 L 660 62 L 660 30",
    orangeSpurPath: "M 190 82 L 200 82 M 210 82 L 220 82 M 230 82 L 240 82",
    orangeEastPath: "M 252 82 L 346 82 L 414 150 L 962 150",
    orangeEastHitPath: "M 186 82 L 346 82 L 414 150 L 962 150",
    orangeLeftBadgeY: 116,
    orangeLeftTextY: 132.5,
    orangeRightBadgeY: 139,
    orangeRightTextY: 154.5,
    t1Y: 92,
    t1H: 82,
    t1Circles: [92, 128, 174],
    t2Y: 104,
    t2H: 70,
    t2Circles: [104, 128, 174],
    t3Y: 104,
    t3H: 70,
    t3Circles: [104, 128, 150, 174],
    t4Y: 44,
  },
} as const;

export function TransitJunctionSvg({
  hoveredStation,
  pinnedStation,
  onHover,
  onTogglePin,
  variant = "junction",
}: TransitJunctionSvgProps) {
  const g = GEOMETRY[variant];
  const highlighted = hoveredStation ?? pinnedStation;

  const lineOpacity = (id: string) => {
    if (!highlighted) return 1;
    return highlighted === id ? 1 : 0.24;
  };

  const handleKeyDown = (e: KeyboardEvent<SVGGElement>, id: string) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onTogglePin(id);
    }
  };

  const isPinned = (id: string) => pinnedStation === id;

  return (
    <svg
      viewBox={g.viewBox}
      preserveAspectRatio={g.preserveAspectRatio}
      className={g.className}
      data-transit-svg={variant}
      aria-label="Interactive Philadelphia transit junction linking projects 01 Safety Champion Hub, 02 PixelPolish, and 03 YouTube AI Knowledge Hub"
    >
      {/* Subtle track casing layer for crisp crossing separation */}
      <g
        fill="none"
        stroke="#141b23"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d={g.greenPath} />
        <path d={g.cobaltPath} />
        <path d={g.orangeNorthPath} />
        <path d={g.orangeEastPath} />
      </g>

      {/* LINE 01 — EMERALD GREEN (continues horizontally beneath the status ledger) */}
      <g
        role="button"
        tabIndex={0}
        aria-label={ROUTES.green.label}
        aria-pressed={isPinned(ROUTES.green.id)}
        className="cursor-pointer transition-opacity duration-200 focus:outline-none"
        style={{ opacity: lineOpacity(ROUTES.green.id) }}
        onMouseEnter={() => onHover(ROUTES.green.id)}
        onMouseLeave={() => onHover(null)}
        onClick={() => onTogglePin(ROUTES.green.id)}
        onKeyDown={(e) => handleKeyDown(e, ROUTES.green.id)}
      >
        <path
          d={g.greenPath}
          fill="none"
          stroke={ROUTES.green.stroke}
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={g.greenPath}
          fill="none"
          stroke="transparent"
          strokeWidth="22"
        />
        {/* Left badge 01 */}
        <rect
          x="0"
          y={g.greenLeftBadgeY}
          width="32"
          height="24"
          rx="4"
          fill={ROUTES.green.badgeFill}
          stroke={isPinned(ROUTES.green.id) ? "#f2f4f6" : "none"}
          strokeWidth={isPinned(ROUTES.green.id) ? "2" : "0"}
        />
        <text
          x="16"
          y={g.greenLeftTextY}
          textAnchor="middle"
          fill="#ffffff"
          fontSize="12.5"
          fontWeight="700"
          fontFamily="JetBrains Mono, ui-monospace, monospace"
        >
          01
        </text>
        {/* Right badge 01 */}
        <rect
          x="966"
          y={g.greenRightBadgeY}
          width="32"
          height="22"
          rx="4"
          fill={ROUTES.green.badgeFill}
          stroke={isPinned(ROUTES.green.id) ? "#f2f4f6" : "none"}
          strokeWidth={isPinned(ROUTES.green.id) ? "2" : "0"}
        />
        <text
          x="982"
          y={g.greenRightTextY}
          textAnchor="middle"
          fill="#ffffff"
          fontSize="12"
          fontWeight="700"
          fontFamily="JetBrains Mono, ui-monospace, monospace"
        >
          01
        </text>
      </g>

      {/* LINE 03 — COBALT BLUE (crosses upward, then splits northbound) */}
      <g
        role="button"
        tabIndex={0}
        aria-label={ROUTES.cobalt.label}
        aria-pressed={isPinned(ROUTES.cobalt.id)}
        className="cursor-pointer transition-opacity duration-200 focus:outline-none"
        style={{ opacity: lineOpacity(ROUTES.cobalt.id) }}
        onMouseEnter={() => onHover(ROUTES.cobalt.id)}
        onMouseLeave={() => onHover(null)}
        onClick={() => onTogglePin(ROUTES.cobalt.id)}
        onKeyDown={(e) => handleKeyDown(e, ROUTES.cobalt.id)}
      >
        <path
          d={g.cobaltPath}
          fill="none"
          stroke={ROUTES.cobalt.stroke}
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={g.cobaltPath}
          fill="none"
          stroke="transparent"
          strokeWidth="22"
        />
        {/* Left badge 03 */}
        <rect
          x="0"
          y={g.cobaltLeftBadgeY}
          width="32"
          height="24"
          rx="4"
          fill={ROUTES.cobalt.badgeFill}
          stroke={isPinned(ROUTES.cobalt.id) ? "#f2f4f6" : "none"}
          strokeWidth={isPinned(ROUTES.cobalt.id) ? "2" : "0"}
        />
        <text
          x="16"
          y={g.cobaltLeftTextY}
          textAnchor="middle"
          fill="#ffffff"
          fontSize="12.5"
          fontWeight="700"
          fontFamily="JetBrains Mono, ui-monospace, monospace"
        >
          03
        </text>
        {/* Top northbound badge 03 */}
        <rect
          x="608"
          y={g.topBadgeY}
          width="32"
          height="24"
          rx="4"
          fill={ROUTES.cobalt.badgeFill}
          stroke={isPinned(ROUTES.cobalt.id) ? "#f2f4f6" : "none"}
          strokeWidth={isPinned(ROUTES.cobalt.id) ? "2" : "0"}
        />
        <text
          x="624"
          y={g.topBadgeTextY}
          textAnchor="middle"
          fill="#ffffff"
          fontSize="12.5"
          fontWeight="700"
          fontFamily="JetBrains Mono, ui-monospace, monospace"
        >
          03
        </text>
      </g>

      {/* LINE 02 — SIGNAL ORANGE (northbound branch + second dashed-to-east continuing branch) */}
      <g
        role="button"
        tabIndex={0}
        aria-label={ROUTES.orange.label}
        aria-pressed={isPinned(ROUTES.orange.id)}
        className="cursor-pointer transition-opacity duration-200 focus:outline-none"
        style={{ opacity: lineOpacity(ROUTES.orange.id) }}
        onMouseEnter={() => onHover(ROUTES.orange.id)}
        onMouseLeave={() => onHover(null)}
        onClick={() => onTogglePin(ROUTES.orange.id)}
        onKeyDown={(e) => handleKeyDown(e, ROUTES.orange.id)}
      >
        {/* Primary northbound branch */}
        <path
          d={g.orangeNorthPath}
          fill="none"
          stroke={ROUTES.orange.stroke}
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Second continuing branch: dashed lead-in spur -> drop crossover -> east parallel to green */}
        <path
          d={g.orangeSpurPath}
          fill="none"
          stroke={ROUTES.orange.stroke}
          strokeWidth="8"
          strokeLinecap="square"
        />
        <path
          d={g.orangeEastPath}
          fill="none"
          stroke={ROUTES.orange.stroke}
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Generous hit targets */}
        <path
          d={g.orangeNorthPath}
          fill="none"
          stroke="transparent"
          strokeWidth="20"
        />
        <path
          d={g.orangeEastHitPath}
          fill="none"
          stroke="transparent"
          strokeWidth="20"
        />
        {/* Left badge 02 */}
        <rect
          x="0"
          y={g.orangeLeftBadgeY}
          width="32"
          height="24"
          rx="4"
          fill={ROUTES.orange.badgeFill}
          stroke={isPinned(ROUTES.orange.id) ? "#f2f4f6" : "none"}
          strokeWidth={isPinned(ROUTES.orange.id) ? "2" : "0"}
        />
        <text
          x="16"
          y={g.orangeLeftTextY}
          textAnchor="middle"
          fill="#ffffff"
          fontSize="12.5"
          fontWeight="700"
          fontFamily="JetBrains Mono, ui-monospace, monospace"
        >
          02
        </text>
        {/* Top northbound badge 02 */}
        <rect
          x="644"
          y={g.topBadgeY}
          width="32"
          height="24"
          rx="4"
          fill={ROUTES.orange.badgeFill}
          stroke={isPinned(ROUTES.orange.id) ? "#f2f4f6" : "none"}
          strokeWidth={isPinned(ROUTES.orange.id) ? "2" : "0"}
        />
        <text
          x="660"
          y={g.topBadgeTextY}
          textAnchor="middle"
          fill="#ffffff"
          fontSize="12.5"
          fontWeight="700"
          fontFamily="JetBrains Mono, ui-monospace, monospace"
        >
          02
        </text>
        {/* Right continuing badge 02 */}
        <rect
          x="966"
          y={g.orangeRightBadgeY}
          width="32"
          height="22"
          rx="4"
          fill={ROUTES.orange.badgeFill}
          stroke={isPinned(ROUTES.orange.id) ? "#f2f4f6" : "none"}
          strokeWidth={isPinned(ROUTES.orange.id) ? "2" : "0"}
        />
        <text
          x="982"
          y={g.orangeRightTextY}
          textAnchor="middle"
          fill="#ffffff"
          fontSize="12"
          fontWeight="700"
          fontFamily="JetBrains Mono, ui-monospace, monospace"
        >
          02
        </text>
      </g>

      {/* Four crisp white transfer connectors (rendered on top, non-interactive) */}
      <g pointerEvents="none" aria-hidden="true">
        {/* Transfer 1 (x=142) */}
        <rect x="139" y={g.t1Y} width="6" height={g.t1H} rx="3" fill="#f2f4f6" stroke="#141b23" strokeWidth="1.5" />
        {g.t1Circles.map((cy) => (
          <circle key={`t1-${cy}`} cx="142" cy={cy} r="5.5" fill="#f2f4f6" stroke="#141b23" strokeWidth="2" />
        ))}

        {/* Transfer 2 (x=368) */}
        <rect x="365" y={g.t2Y} width="6" height={g.t2H} rx="3" fill="#f2f4f6" stroke="#141b23" strokeWidth="1.5" />
        {g.t2Circles.map((cy) => (
          <circle key={`t2-${cy}`} cx="368" cy={cy} r="5.5" fill="#f2f4f6" stroke="#141b23" strokeWidth="2" />
        ))}

        {/* Transfer 3 (x=552) */}
        <rect x="549" y={g.t3Y} width="6" height={g.t3H} rx="3" fill="#f2f4f6" stroke="#141b23" strokeWidth="1.5" />
        {g.t3Circles.map((cy) => (
          <circle key={`t3-${cy}`} cx="552" cy={cy} r="5.5" fill="#f2f4f6" stroke="#141b23" strokeWidth="2" />
        ))}

        {/* Northbound Transfer 4 */}
        <rect x="624" y={g.t4Y - 3} width="36" height="6" rx="3" fill="#f2f4f6" stroke="#141b23" strokeWidth="1.5" />
        <circle cx="624" cy={g.t4Y} r="5.5" fill="#f2f4f6" stroke="#141b23" strokeWidth="2" />
        <circle cx="660" cy={g.t4Y} r="5.5" fill="#f2f4f6" stroke="#141b23" strokeWidth="2" />
      </g>
    </svg>
  );
}
