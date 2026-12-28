"use client";

import type { KeyboardEvent } from "react";

interface TransitJunctionSvgProps {
  hoveredStation: string | null;
  pinnedStation: string | null;
  onHover: (id: string | null) => void;
  onTogglePin: (id: string) => void;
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

export function TransitJunctionSvg({
  hoveredStation,
  pinnedStation,
  onHover,
  onTogglePin,
}: TransitJunctionSvgProps) {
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
      viewBox="0 0 1000 305"
      preserveAspectRatio="xMidYMax meet"
      className="h-full w-full overflow-visible"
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
        <path d="M 36 196 L 142 196 L 224 278 L 962 278" />
        <path d="M 36 278 L 142 278 L 212 208 L 580 208 L 624 164 L 624 34" />
        <path d="M 36 232 L 594 232 L 660 166 L 660 34" />
        <path d="M 252 186 L 346 186 L 414 254 L 962 254" />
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
          d="M 36 196 L 142 196 L 224 278 L 962 278"
          fill="none"
          stroke={ROUTES.green.stroke}
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 36 196 L 142 196 L 224 278 L 962 278"
          fill="none"
          stroke="transparent"
          strokeWidth="22"
        />
        {/* Left badge 01 */}
        <rect
          x="0"
          y="184"
          width="32"
          height="24"
          rx="4"
          fill={ROUTES.green.badgeFill}
          stroke={isPinned(ROUTES.green.id) ? "#f2f4f6" : "none"}
          strokeWidth={isPinned(ROUTES.green.id) ? "2" : "0"}
        />
        <text
          x="16"
          y="200.5"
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
          y="267"
          width="32"
          height="22"
          rx="4"
          fill={ROUTES.green.badgeFill}
          stroke={isPinned(ROUTES.green.id) ? "#f2f4f6" : "none"}
          strokeWidth={isPinned(ROUTES.green.id) ? "2" : "0"}
        />
        <text
          x="982"
          y="282.5"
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
          d="M 36 278 L 142 278 L 212 208 L 580 208 L 624 164 L 624 34"
          fill="none"
          stroke={ROUTES.cobalt.stroke}
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 36 278 L 142 278 L 212 208 L 580 208 L 624 164 L 624 34"
          fill="none"
          stroke="transparent"
          strokeWidth="22"
        />
        {/* Left badge 03 */}
        <rect
          x="0"
          y="266"
          width="32"
          height="24"
          rx="4"
          fill={ROUTES.cobalt.badgeFill}
          stroke={isPinned(ROUTES.cobalt.id) ? "#f2f4f6" : "none"}
          strokeWidth={isPinned(ROUTES.cobalt.id) ? "2" : "0"}
        />
        <text
          x="16"
          y="282.5"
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
          y="4"
          width="32"
          height="24"
          rx="4"
          fill={ROUTES.cobalt.badgeFill}
          stroke={isPinned(ROUTES.cobalt.id) ? "#f2f4f6" : "none"}
          strokeWidth={isPinned(ROUTES.cobalt.id) ? "2" : "0"}
        />
        <text
          x="624"
          y="20.5"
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
          d="M 36 232 L 594 232 L 660 166 L 660 34"
          fill="none"
          stroke={ROUTES.orange.stroke}
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Second continuing branch: dashed lead-in spur -> drop crossover -> east parallel to green */}
        <path
          d="M 190 186 L 200 186 M 210 186 L 220 186 M 230 186 L 240 186"
          fill="none"
          stroke={ROUTES.orange.stroke}
          strokeWidth="8"
          strokeLinecap="square"
        />
        <path
          d="M 252 186 L 346 186 L 414 254 L 962 254"
          fill="none"
          stroke={ROUTES.orange.stroke}
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Generous hit targets */}
        <path
          d="M 36 232 L 594 232 L 660 166 L 660 34"
          fill="none"
          stroke="transparent"
          strokeWidth="20"
        />
        <path
          d="M 186 186 L 346 186 L 414 254 L 962 254"
          fill="none"
          stroke="transparent"
          strokeWidth="20"
        />
        {/* Left badge 02 */}
        <rect
          x="0"
          y="220"
          width="32"
          height="24"
          rx="4"
          fill={ROUTES.orange.badgeFill}
          stroke={isPinned(ROUTES.orange.id) ? "#f2f4f6" : "none"}
          strokeWidth={isPinned(ROUTES.orange.id) ? "2" : "0"}
        />
        <text
          x="16"
          y="236.5"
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
          y="4"
          width="32"
          height="24"
          rx="4"
          fill={ROUTES.orange.badgeFill}
          stroke={isPinned(ROUTES.orange.id) ? "#f2f4f6" : "none"}
          strokeWidth={isPinned(ROUTES.orange.id) ? "2" : "0"}
        />
        <text
          x="660"
          y="20.5"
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
          y="243"
          width="32"
          height="22"
          rx="4"
          fill={ROUTES.orange.badgeFill}
          stroke={isPinned(ROUTES.orange.id) ? "#f2f4f6" : "none"}
          strokeWidth={isPinned(ROUTES.orange.id) ? "2" : "0"}
        />
        <text
          x="982"
          y="258.5"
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
        {/* Transfer 1 (x=142): Green 196, Orange 232, Blue 278 */}
        <rect x="139" y="196" width="6" height="82" rx="3" fill="#f2f4f6" stroke="#141b23" strokeWidth="1.5" />
        <circle cx="142" cy="196" r="5.5" fill="#f2f4f6" stroke="#141b23" strokeWidth="2" />
        <circle cx="142" cy="232" r="5.5" fill="#f2f4f6" stroke="#141b23" strokeWidth="2" />
        <circle cx="142" cy="278" r="5.5" fill="#f2f4f6" stroke="#141b23" strokeWidth="2" />

        {/* Transfer 2 (x=368): Blue/Orange2 crossing 208, Orange1 232, Green 278 */}
        <rect x="365" y="208" width="6" height="70" rx="3" fill="#f2f4f6" stroke="#141b23" strokeWidth="1.5" />
        <circle cx="368" cy="208" r="5.5" fill="#f2f4f6" stroke="#141b23" strokeWidth="2" />
        <circle cx="368" cy="232" r="5.5" fill="#f2f4f6" stroke="#141b23" strokeWidth="2" />
        <circle cx="368" cy="278" r="5.5" fill="#f2f4f6" stroke="#141b23" strokeWidth="2" />

        {/* Transfer 3 (x=552): Blue 208, Orange1 232, Orange2 254, Green 278 */}
        <rect x="549" y="208" width="6" height="70" rx="3" fill="#f2f4f6" stroke="#141b23" strokeWidth="1.5" />
        <circle cx="552" cy="208" r="5.5" fill="#f2f4f6" stroke="#141b23" strokeWidth="2" />
        <circle cx="552" cy="232" r="5.5" fill="#f2f4f6" stroke="#141b23" strokeWidth="2" />
        <circle cx="552" cy="254" r="5.5" fill="#f2f4f6" stroke="#141b23" strokeWidth="2" />
        <circle cx="552" cy="278" r="5.5" fill="#f2f4f6" stroke="#141b23" strokeWidth="2" />

        {/* Northbound Transfer 4 (y=100): Blue 624, Orange 660 */}
        <rect x="624" y="97" width="36" height="6" rx="3" fill="#f2f4f6" stroke="#141b23" strokeWidth="1.5" />
        <circle cx="624" cy="100" r="5.5" fill="#f2f4f6" stroke="#141b23" strokeWidth="2" />
        <circle cx="660" cy="100" r="5.5" fill="#f2f4f6" stroke="#141b23" strokeWidth="2" />
      </g>
    </svg>
  );
}
