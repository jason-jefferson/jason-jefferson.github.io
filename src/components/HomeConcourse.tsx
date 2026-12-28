"use client";

import Link from "next/link";
import { useState } from "react";
import {
  CAREER_STOPS,
  LINE_TOKENS,
  PROFILE,
  PROJECTS,
  STATUS_LEDGER,
  type LineColor,
} from "@/data/portfolio";
import { HeadshotSlot, ProjectMediaSlot } from "./AssetSlot";
import { ArrowRightIcon, ArrowUpRightIcon, ClockIcon, DownloadIcon } from "./Icons";

const LINE_ORDER: { id: string; num: "01" | "02" | "03"; color: LineColor; label: string }[] = [
  { id: "safety-champion-hub", num: "01", color: "emerald", label: "Safety Champion Hub" },
  { id: "pixelpolish", num: "02", color: "orange", label: "PixelPolish" },
  { id: "youtube-ai-knowledge-hub", num: "03", color: "cobalt", label: "YouTube AI Knowledge Hub" },
];

export function HomeConcourse() {
  const [pinnedStation, setPinnedStation] = useState<string | null>(null);
  const [hoveredStation, setHoveredStation] = useState<string | null>(null);
  const activeStation = hoveredStation ?? pinnedStation;

  const leadProject = PROJECTS[0];
  const secondaryProjects = [PROJECTS[1], PROJECTS[2]];

  const togglePin = (id: string) => {
    setPinnedStation((prev) => (prev === id ? null : id));
  };

  const stationOpacity = (id: string) => {
    if (!activeStation) return 1;
    return activeStation === id ? 1 : 0.36;
  };

  const lineOpacity = (id: string) => {
    if (!activeStation) return 1;
    return activeStation === id ? 1 : 0.28;
  };

  const panelActiveClass = (id: string) =>
    activeStation === id ? "station-panel-active" : "";

  return (
    <>
      {/* Hero + Interlocking Dark Junction Region */}
      <section className="mx-auto max-w-[1360px] px-4 pt-5 sm:px-6 lg:px-8">
        <div className="concourse-enter grid items-stretch gap-5 xl:grid-cols-[minmax(0,1fr)_224px]">
          {/* Left Unified Borderless Concourse Canvas (Nameplate + Status Ledger + Interlocking Junction SVG) */}
          <div className="relative flex min-w-0 w-full flex-col gap-5 md:grid md:grid-cols-[minmax(0,1fr)_320px] md:items-center xl:block xl:aspect-[1040/310]">
            {/* Upper-left: Wayfinding nameplate & concise thesis */}
            <div className="relative z-20 xl:w-[53%] xl:pt-1">
              <h1 className="font-display text-[clamp(3rem,5.2vw,4.7rem)] font-extrabold leading-[0.89] tracking-[-0.015em] text-[var(--ink-primary)] uppercase">
                {PROFILE.name}
              </h1>
              <p className="mt-2.5 max-w-[50ch] text-[14.5px] leading-[1.46] text-[var(--ink-secondary)]">
                <strong className="font-semibold text-[var(--ink-primary)]">
                  Frontend Engineer
                </strong>{" "}
                · 8.5+ years across React, TypeScript, Angular, Next.js, WCAG AA,
                and technical SEO.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12.5px] font-semibold">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="route-button inline-flex items-center gap-1.5 rounded-[5px] px-3.5 py-2 text-[12px] font-bold tracking-[0.04em] text-white uppercase sm:hidden"
                  style={{ backgroundColor: "var(--header-cobalt)" }}
                >
                  Email Jason
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="/projects"
                  className="transit-link inline-flex items-center gap-1 text-[var(--ink-primary)] hover:text-[#9bc0ff]"
                >
                  Explore 3 projects
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transit-link inline-flex items-center gap-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                >
                  LinkedIn
                  <ArrowUpRightIcon className="h-3 w-3" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transit-link inline-flex items-center gap-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                >
                  GitHub
                  <ArrowUpRightIcon className="h-3 w-3" />
                </a>
                <a
                  href={PROFILE.resumePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transit-link inline-flex items-center gap-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                >
                  <DownloadIcon className="h-3 w-3" />
                  Resume PDF
                </a>
              </div>
            </div>

            {/* Upper-right: Fixed 5-row tabular status ledger (east of northbound split, above eastbound lines) */}
            <dl
              className="station-panel relative z-20 flex flex-col divide-y divide-[var(--border-hairline)] xl:absolute xl:top-1.5 xl:right-0 xl:w-[35.5%]"
              aria-label="Engineering status and verified summary"
            >
              {STATUS_LEDGER.map((row) => (
                <div
                  key={row.value}
                  className="flex items-baseline justify-between gap-3 px-3.5 py-[6px] 2xl:py-[7.5px]"
                >
                  <dt className="font-mono-tabular whitespace-nowrap text-[11.5px] font-semibold tracking-[0.04em] text-[var(--ink-primary)] uppercase">
                    {row.value}
                  </dt>
                  <dd className="text-right text-[11.5px] font-medium text-[var(--ink-muted)]">
                    {row.label}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Desktop Interlocking Dark Junction Diagram — borderless straight on the riveted concourse */}
            <div
              className="hidden xl:pointer-events-none xl:absolute xl:inset-0 xl:z-10 xl:block"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 1040 310"
                className="h-full w-full overflow-visible"
                preserveAspectRatio="xMidYMax meet"
                fill="none"
              >
                {/* Emerald Line (01 west -> X-cross -> eastbound 03) */}
                <g
                  className="transition-opacity duration-200"
                  style={{ opacity: lineOpacity("safety-champion-hub") }}
                >
                  <path
                    d="M 32 204 L 144 204 L 228 288 L 1002 288"
                    stroke="#1f9d64"
                    strokeWidth="9"
                    strokeLinejoin="round"
                    strokeLinecap="butt"
                  />
                  {/* Westbound 01 badge */}
                  <rect x="0" y="191" width="32" height="26" rx="3" fill="#146b43" />
                  <text
                    x="16"
                    y="209"
                    textAnchor="middle"
                    fill="#f2f4f6"
                    fontSize="13"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    01
                  </text>
                  {/* Eastbound 03 badge */}
                  <rect x="1002" y="275" width="34" height="26" rx="3" fill="#146b43" />
                  <text
                    x="1019"
                    y="293"
                    textAnchor="middle"
                    fill="#f2f4f6"
                    fontSize="13"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    03
                  </text>
                </g>

                {/* Cobalt Blue Line (03 west -> X-cross -> northbound 01) */}
                <g
                  className="transition-opacity duration-200"
                  style={{ opacity: lineOpacity("youtube-ai-knowledge-hub") }}
                >
                  <path
                    d="M 32 288 L 144 288 L 228 204 L 516 204 L 588 132 L 588 42"
                    stroke="#3b78f7"
                    strokeWidth="9"
                    strokeLinejoin="round"
                    strokeLinecap="butt"
                  />
                  {/* Westbound 03 badge */}
                  <rect x="0" y="275" width="32" height="26" rx="3" fill="#1d55c9" />
                  <text
                    x="16"
                    y="293"
                    textAnchor="middle"
                    fill="#f2f4f6"
                    fontSize="13"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    03
                  </text>
                  {/* Northbound 01 badge */}
                  <rect x="572" y="14" width="32" height="27" rx="3" fill="#1d55c9" />
                  <text
                    x="588"
                    y="32.5"
                    textAnchor="middle"
                    fill="#f2f4f6"
                    fontSize="13"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    01
                  </text>
                </g>

                {/* Signal Orange Line (02 west -> northbound 02, plus dashed express spur -> eastbound 02) */}
                <g
                  className="transition-opacity duration-200"
                  style={{ opacity: lineOpacity("pixelpolish") }}
                >
                  {/* Primary track turning northbound parallel to Cobalt */}
                  <path
                    d="M 32 234 L 544 234 L 622 156 L 622 42"
                    stroke="#ea6a1f"
                    strokeWidth="9"
                    strokeLinejoin="round"
                    strokeLinecap="butt"
                  />
                  {/* Secondary dashed express spur continuing eastbound below Status Ledger */}
                  <line x1="196" y1="186" x2="208" y2="186" stroke="#ea6a1f" strokeWidth="8.5" />
                  <line x1="215" y1="186" x2="227" y2="186" stroke="#ea6a1f" strokeWidth="8.5" />
                  <line x1="234" y1="186" x2="246" y2="186" stroke="#ea6a1f" strokeWidth="8.5" />
                  <path
                    d="M 254 186 L 320 186 L 392 258 L 1002 258"
                    stroke="#ea6a1f"
                    strokeWidth="8.5"
                    strokeLinejoin="round"
                    strokeLinecap="butt"
                  />
                  {/* Westbound 02 badge */}
                  <rect x="0" y="221" width="32" height="26" rx="3" fill="#b8440a" />
                  <text
                    x="16"
                    y="239"
                    textAnchor="middle"
                    fill="#f2f4f6"
                    fontSize="13"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    02
                  </text>
                  {/* Northbound 02 badge */}
                  <rect x="606" y="14" width="32" height="27" rx="3" fill="#b8440a" />
                  <text
                    x="622"
                    y="32.5"
                    textAnchor="middle"
                    fill="#f2f4f6"
                    fontSize="13"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    02
                  </text>
                  {/* Eastbound 02 badge */}
                  <rect x="1002" y="245" width="34" height="26" rx="3" fill="#b8440a" />
                  <text
                    x="1019"
                    y="263"
                    textAnchor="middle"
                    fill="#f2f4f6"
                    fontSize="13"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    02
                  </text>
                </g>

                {/* Crisp Vignelli White Transfer Capsules & Station Dots */}
                {/* Transfer 1 (vertical @ x=144) */}
                <g>
                  <line x1="144" y1="204" x2="144" y2="288" stroke="#141b23" strokeWidth="14" strokeLinecap="round" />
                  <line x1="144" y1="204" x2="144" y2="288" stroke="#f2f4f6" strokeWidth="7" strokeLinecap="round" />
                  <circle cx="144" cy="204" r="7" fill="#f2f4f6" stroke="#141b23" strokeWidth="3" />
                  <circle cx="144" cy="234" r="7" fill="#f2f4f6" stroke="#141b23" strokeWidth="3" />
                  <circle cx="144" cy="288" r="7" fill="#f2f4f6" stroke="#141b23" strokeWidth="3" />
                </g>

                {/* Transfer 2 (vertical @ x=398, spanning all 4 horizontal rails) */}
                <g>
                  <line x1="398" y1="204" x2="398" y2="288" stroke="#141b23" strokeWidth="14" strokeLinecap="round" />
                  <line x1="398" y1="204" x2="398" y2="288" stroke="#f2f4f6" strokeWidth="7" strokeLinecap="round" />
                  <circle cx="398" cy="204" r="7" fill="#f2f4f6" stroke="#141b23" strokeWidth="3" />
                  <circle cx="398" cy="234" r="6.5" fill="#f2f4f6" stroke="#141b23" strokeWidth="3" />
                  <circle cx="398" cy="258" r="6.5" fill="#f2f4f6" stroke="#141b23" strokeWidth="3" />
                  <circle cx="398" cy="288" r="7" fill="#f2f4f6" stroke="#141b23" strokeWidth="3" />
                </g>

                {/* Transfer 3 (vertical @ x=504, just west of northbound split) */}
                <g>
                  <line x1="504" y1="204" x2="504" y2="288" stroke="#141b23" strokeWidth="14" strokeLinecap="round" />
                  <line x1="504" y1="204" x2="504" y2="288" stroke="#f2f4f6" strokeWidth="7" strokeLinecap="round" />
                  <circle cx="504" cy="204" r="7" fill="#f2f4f6" stroke="#141b23" strokeWidth="3" />
                  <circle cx="504" cy="234" r="6.5" fill="#f2f4f6" stroke="#141b23" strokeWidth="3" />
                  <circle cx="504" cy="258" r="6.5" fill="#f2f4f6" stroke="#141b23" strokeWidth="3" />
                  <circle cx="504" cy="288" r="7" fill="#f2f4f6" stroke="#141b23" strokeWidth="3" />
                </g>

                {/* Northbound Transfer (horizontal @ y=104, linking Cobalt & Orange) */}
                <g>
                  <line x1="588" y1="104" x2="622" y2="104" stroke="#141b23" strokeWidth="14" strokeLinecap="round" />
                  <line x1="588" y1="104" x2="622" y2="104" stroke="#f2f4f6" strokeWidth="7" strokeLinecap="round" />
                  <circle cx="588" cy="104" r="7" fill="#f2f4f6" stroke="#141b23" strokeWidth="3" />
                  <circle cx="622" cy="104" r="7" fill="#f2f4f6" stroke="#141b23" strokeWidth="3" />
                </g>
              </svg>
            </div>
          </div>

          {/* Right Column: Full-height Framed Portrait Station Slot */}
          <div className="mx-auto w-full max-w-[232px] xl:mx-0 xl:max-w-none">
            <HeadshotSlot src={PROFILE.headshotSrc} alt={PROFILE.headshotAlt} />
          </div>
        </div>

        {/* Accessible interactive route selector strip (pins/highlights lines cleanly on keyboard & mobile) */}
        <div
          className="mt-4 mb-5 flex flex-wrap items-center gap-2 lg:mt-3 lg:mb-4"
          role="group"
          aria-label="Highlight project route"
        >
          {LINE_ORDER.map((line) => {
            const token = LINE_TOKENS[line.color];
            const isPinned = pinnedStation === line.id;
            const isHighlighted = activeStation === line.id;
            return (
              <button
                key={line.id}
                type="button"
                onClick={() => togglePin(line.id)}
                onMouseEnter={() => setHoveredStation(line.id)}
                onMouseLeave={() => setHoveredStation(null)}
                aria-pressed={isPinned}
                className="inline-flex items-center gap-2 rounded-[4px] border px-2.5 py-1 font-mono-tabular text-[11.5px] font-semibold text-[var(--ink-primary)] transition-colors"
                style={{
                  backgroundColor: isPinned
                    ? token.headerBg
                    : isHighlighted
                      ? "var(--surface-elevated)"
                      : "var(--surface-panel)",
                  borderColor: isHighlighted ? token.lineBg : "var(--border-hairline)",
                }}
              >
                <span
                  className="inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: isPinned ? "#f2f4f6" : token.lineBg }}
                  aria-hidden="true"
                />
                <span>{line.num}</span>
                <span>{line.label}</span>
              </button>
            );
          })}
          {pinnedStation && (
            <button
              type="button"
              onClick={() => setPinnedStation(null)}
              className="transit-link ml-1 font-mono-tabular text-[11px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
            >
              Show all lines
            </button>
          )}
        </div>

        {/* Three-Column Lower Concourse Grid */}
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.98fr)_minmax(0,0.94fr)]">
          {/* Column 1: Station 01 — Safety Champion Hub */}
          <article
            id="station-01"
            onMouseEnter={() => setHoveredStation(leadProject.id)}
            onMouseLeave={() => setHoveredStation(null)}
            className={`station-panel flex flex-col transition-opacity ${panelActiveClass(leadProject.id)}`}
            style={{ opacity: stationOpacity(leadProject.id) }}
          >
            <div
              className="flex items-center justify-between gap-3 px-4 py-3 text-white"
              style={{ backgroundColor: LINE_TOKENS[leadProject.lineColor].headerBg }}
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono-tabular text-[18px] font-semibold leading-none">
                  {leadProject.stationNumber}
                </span>
                <h2 className="font-display text-[23px] font-bold leading-none tracking-[0.02em] uppercase">
                  {leadProject.title}
                </h2>
              </div>
              <span
                className="shrink-0 rounded-[3px] px-2 py-0.5 font-mono-tabular text-[11px] font-semibold tracking-[0.04em] uppercase"
                style={{
                  backgroundColor: LINE_TOKENS[leadProject.lineColor].badgeBg,
                  color: LINE_TOKENS[leadProject.lineColor].badgeText,
                }}
              >
                {leadProject.statusLabel}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-4">
              <ProjectMediaSlot project={leadProject} compact />

              <p className="mt-3.5 text-[13.5px] leading-[1.52] text-[var(--ink-secondary)]">
                {leadProject.summary}
              </p>

              <p className="mt-3 font-mono-tabular text-[11.5px] text-[var(--ink-muted)]">
                {leadProject.stack.join(" · ")}
              </p>

              <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--border-hairline)] pt-3.5 text-[13px] font-semibold">
                {leadProject.liveUrl && (
                  <a
                    href={leadProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transit-link inline-flex items-center gap-1 text-[#8ce0b7] hover:text-white"
                  >
                    Live Demo
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </a>
                )}
                {leadProject.repoUrl && (
                  <a
                    href={leadProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transit-link inline-flex items-center gap-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  >
                    GitHub
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </a>
                )}
                <Link
                  href={`/projects#${leadProject.id}`}
                  className="transit-link ml-auto inline-flex items-center gap-1 text-[var(--ink-primary)] hover:text-[#8ce0b7]"
                >
                  Case study
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </article>

          {/* Column 2: Stacked Station 02 (PixelPolish) & Station 03 (YouTube AI Knowledge Hub) */}
          <div className="flex flex-col gap-5">
            {secondaryProjects.map((project) => {
              const token = LINE_TOKENS[project.lineColor];
              const linkTint = project.lineColor === "orange" ? "#ffbe96" : "#9bc0ff";
              return (
                <article
                  key={project.id}
                  id={`station-${project.stationNumber}`}
                  onMouseEnter={() => setHoveredStation(project.id)}
                  onMouseLeave={() => setHoveredStation(null)}
                  className={`station-panel flex flex-1 flex-col transition-opacity ${panelActiveClass(project.id)}`}
                  style={{ opacity: stationOpacity(project.id) }}
                >
                  <div
                    className="flex items-center justify-between gap-3 px-4 py-2.5 text-white"
                    style={{ backgroundColor: token.headerBg }}
                  >
                    <div className="flex min-w-0 items-baseline gap-2">
                      <span className="shrink-0 font-mono-tabular text-[16px] font-semibold leading-none">
                        {project.stationNumber}
                      </span>
                      <h2 className="truncate font-display text-[19.5px] font-bold leading-none tracking-[0.015em] uppercase">
                        {project.shortTitle}
                      </h2>
                    </div>
                    <span
                      className="shrink-0 rounded-[3px] px-2 py-0.5 font-mono-tabular text-[11px] font-semibold tracking-[0.04em] uppercase"
                      style={{ backgroundColor: token.badgeBg, color: token.badgeText }}
                    >
                      {project.statusLabel}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-[13.5px] leading-[1.52] text-[var(--ink-secondary)]">
                      {project.summary}
                    </p>
                    <p className="mt-2.5 font-mono-tabular text-[11.5px] text-[var(--ink-muted)]">
                      {project.stack.join(" · ")}
                    </p>

                    <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--border-hairline)] pt-3 text-[13px] font-semibold">
                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transit-link inline-flex items-center gap-1 hover:text-white"
                          style={{ color: linkTint }}
                        >
                          GitHub Repo
                          <ArrowUpRightIcon className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span className="font-mono-tabular text-[11.5px] text-[var(--ink-muted)]">
                          Source private · details on /projects
                        </span>
                      )}
                      <Link
                        href={`/projects#${project.id}`}
                        className="transit-link ml-auto inline-flex items-center gap-1 text-[var(--ink-primary)] hover:text-white"
                      >
                        Details
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Column 3: Career Timetable — 4 Stops */}
          <aside className="station-panel flex flex-col" aria-label="Career timetable">
            <div
              className="flex items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] px-4 py-3"
              style={{ backgroundColor: "var(--surface-elevated)" }}
            >
              <h2 className="font-display text-[22px] font-bold leading-none tracking-[0.02em] text-[var(--ink-primary)] uppercase">
                Career Timetable — 4 Stops
              </h2>
              <span className="font-mono-tabular text-[11.5px] font-medium text-[var(--ink-muted)]">
                2014–PRES.
              </span>
            </div>

            <div className="grid grid-cols-[38px_1fr_auto] items-center border-b border-[var(--border-hairline)] px-4 py-2 font-mono-tabular text-[11px] font-medium tracking-[0.06em] text-[var(--ink-muted)] uppercase">
              <span>Stop</span>
              <span>Station</span>
              <span>Years</span>
            </div>

            <ol className="relative flex flex-1 flex-col divide-y divide-[var(--border-hairline)]">
              {CAREER_STOPS.map((stop, idx) => {
                const token = LINE_TOKENS[stop.lineColor];
                const isLast = idx === CAREER_STOPS.length - 1;
                return (
                  <li key={stop.company} className="relative flex-1">
                    <Link
                      href={`/experience#${stop.company.toLowerCase().replace(/\s+/g, "-")}`}
                      className="group relative flex h-full items-center gap-3 px-4 py-3 transition-colors hover:bg-[var(--surface-elevated)]"
                    >
                      {/* Vertical stop rail + station ring */}
                      <span className="relative flex h-full w-6 shrink-0 items-center justify-center self-stretch">
                        <span
                          className="absolute left-1/2 z-10 w-[3px] -translate-x-1/2"
                          style={{
                            backgroundColor: "var(--line-cobalt)",
                            top: idx === 0 ? "50%" : "-13px",
                            bottom: isLast ? "50%" : "-13px",
                          }}
                          aria-hidden="true"
                        />
                        <span
                          className="relative z-20 flex h-5 w-5 items-center justify-center rounded-full border-[2px] font-mono-tabular text-[10px] font-semibold text-[var(--ink-primary)]"
                          style={{
                            backgroundColor: "var(--surface-panel)",
                            borderColor: token.ringBorder,
                          }}
                        >
                          {stop.stopNumber.slice(1)}
                        </span>
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-[19px] font-bold leading-tight tracking-[0.015em] text-[var(--ink-primary)] uppercase group-hover:text-[#9bc0ff]">
                          {stop.company} — {stop.roleSummary.split(" · ")[0]}
                        </span>
                        <span className="mt-0.5 block text-[12px] leading-snug text-[var(--ink-muted)]">
                          {stop.shortTrack}
                        </span>
                      </span>

                      <span className="flex shrink-0 items-center gap-1 font-mono-tabular text-[11px] font-medium text-[var(--ink-secondary)]">
                        <ClockIcon className="h-3 w-3 text-[var(--ink-muted)]" />
                        {stop.tenureShort}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>

            <div className="border-t border-[var(--border-hairline)] px-4 py-3 text-[13px] font-semibold">
              <Link
                href="/experience"
                className="transit-link flex items-center justify-between text-[var(--ink-primary)] hover:text-[#9bc0ff]"
              >
                <span>Full career history &amp; skills</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
