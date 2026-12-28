"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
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
import { TransitJunctionSvg } from "./TransitJunctionSvg";

const LINE_ORDER: { id: string; num: "01" | "02" | "03"; color: LineColor; label: string }[] = [
  { id: "safety-champion-hub", num: "01", color: "emerald", label: "Safety Champion Hub" },
  { id: "pixelpolish", num: "02", color: "orange", label: "PixelPolish" },
  { id: "youtube-ai-knowledge-hub", num: "03", color: "cobalt", label: "YouTube AI Knowledge Hub" },
];

export function HomeConcourse() {
  const [pinnedStation, setPinnedStation] = useState<string | null>(null);
  const [hoveredStation, setHoveredStation] = useState<string | null>(null);

  const highlightedStation = hoveredStation ?? pinnedStation;
  const pinnedMeta = LINE_ORDER.find((line) => line.id === pinnedStation) ?? null;

  const leadProject = PROJECTS[0];
  const secondaryProjects = [PROJECTS[1], PROJECTS[2]];

  useEffect(() => {
    if (!pinnedStation) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPinnedStation(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pinnedStation]);

  const togglePin = (id: string) => {
    setPinnedStation((prev) => (prev === id ? null : id));
  };

  const stationOpacity = (id: string) => {
    if (!highlightedStation) return 1;
    return highlightedStation === id ? 1 : 0.38;
  };

  const panelActiveClass = (id: string) =>
    highlightedStation === id ? "station-panel-active" : "";

  return (
    <>
      {/* Unified Hero + Braided Dark Junction Region */}
      <section className="mx-auto max-w-[1360px] px-4 pt-5 sm:px-6 sm:pt-6 lg:px-8">
        <div className="concourse-enter grid items-stretch gap-5 xl:grid-cols-[minmax(0,1fr)_224px]">
          {/* Left + Center Unified Concourse Canvas (transparent ground — no box around tracks) */}
          <div className="relative flex min-w-0 flex-col justify-between xl:aspect-[1000/305] xl:overflow-hidden">
            {/* Integrated Braided Subway Junction (wide desktop xl+) */}
            <div className="hidden xl:pointer-events-auto xl:absolute xl:inset-0 xl:block">
              <TransitJunctionSvg
                variant="junction"
                hoveredStation={hoveredStation}
                pinnedStation={pinnedStation}
                onHover={setHoveredStation}
                onTogglePin={togglePin}
              />
            </div>

            {/* Foreground Identity + Open Northbound Track Corridor + Status Ledger */}
            <div className="pointer-events-none relative z-10 grid items-start gap-4 md:grid-cols-[minmax(0,1fr)_252px] md:items-center md:gap-5 lg:grid-cols-[minmax(0,1fr)_292px] xl:grid-cols-[minmax(0,58.5%)_10.5%_minmax(0,31%)] xl:items-start xl:gap-0 xl:pt-2">
              {/* Column 1: Wayfinding nameplate & concise factual thesis */}
              <div className="pointer-events-auto min-w-0 xl:pr-4">
                <div className="flex items-center gap-3.5 sm:gap-4 lg:gap-5 xl:block">
                  {/* Compact portrait placed left of name on mobile, tablet, and narrow desktop (< xl) */}
                  <div className="w-[84px] shrink-0 sm:w-[96px] md:w-[108px] lg:w-[116px] xl:hidden">
                    <HeadshotSlot
                      src={PROFILE.headshotSrc}
                      alt={PROFILE.headshotAlt}
                      compact
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h1 className="font-display text-[clamp(2.45rem,5.25vw,4.75rem)] font-extrabold leading-[0.88] tracking-[-0.015em] text-[var(--ink-primary)] uppercase">
                      {PROFILE.name}
                    </h1>
                    <p className="mt-2 max-w-[50ch] text-[13.5px] leading-[1.45] text-[var(--ink-secondary)] sm:mt-2.5 sm:text-[14px] xl:text-[14.5px]">
                      <strong className="font-semibold text-[var(--ink-primary)]">
                        Frontend Engineer
                      </strong>{" "}
                      · 8.5+ years across React, TypeScript, Angular, Next.js,
                      WCAG AA, and technical SEO.
                    </p>
                    <div className="mt-3 hidden flex-wrap items-center gap-x-4 gap-y-2 text-[12.5px] font-semibold md:flex">
                      <Link
                        href="/projects"
                        className="transit-link inline-flex items-center gap-1.5 text-[var(--ink-primary)] hover:text-[#9bc0ff]"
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
                        className="transit-link inline-flex items-center gap-1.5 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                      >
                        <DownloadIcon className="h-3.5 w-3.5" />
                        Resume PDF
                      </a>
                    </div>
                  </div>
                </div>

                {/* Mobile quick links row (< md) */}
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12.5px] font-semibold md:hidden">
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
                    className="transit-link inline-flex items-center gap-1.5 text-[var(--ink-primary)] hover:text-[#9bc0ff]"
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
                    className="transit-link inline-flex items-center gap-1.5 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  >
                    <DownloadIcon className="h-3.5 w-3.5" />
                    Resume PDF
                  </a>
                </div>
              </div>

              {/* Column 2: Open vertical corridor for northbound Cobalt 03 & Orange 02 tracks */}
              <div className="hidden xl:block" aria-hidden="true" />

              {/* Column 3: Compact 5-row tabular status ledger (sits cleanly above continuing Eastbound 02 & 01 lines on xl+) */}
              <dl
                className="station-panel pointer-events-auto divide-y divide-[var(--border-hairline)] xl:mt-1"
                aria-label="Engineering status and verified summary"
              >
                {STATUS_LEDGER.map((row) => (
                  <div
                    key={row.value}
                    className="flex items-center justify-between gap-2 px-3.5 py-1.5 xl:py-[7px]"
                  >
                    <dt className="whitespace-nowrap font-mono-tabular text-[11px] font-semibold tracking-[0.03em] text-[var(--ink-primary)] uppercase xl:text-[11.5px]">
                      {row.value}
                    </dt>
                    <dd className="block text-right text-[11px] font-medium text-[var(--ink-muted)] md:hidden lg:block">
                      {row.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Full-width Braided Routes Band (mobile, tablet, and narrow desktop < xl) */}
            <div className="mt-3 w-full overflow-hidden sm:mt-4 xl:hidden">
              <TransitJunctionSvg
                variant="band"
                hoveredStation={hoveredStation}
                pinnedStation={pinnedStation}
                onHover={setHoveredStation}
                onTogglePin={togglePin}
              />
            </div>

            {/* Touch-friendly interactive route selector on mobile (< md) */}
            <div
              className="mt-3 flex flex-wrap items-center gap-2 md:hidden"
              aria-label="Featured project routes"
            >
              {LINE_ORDER.map((line) => {
                const token = LINE_TOKENS[line.color];
                const isPinned = pinnedStation === line.id;
                const isHighlighted = highlightedStation === line.id;
                return (
                  <button
                    key={line.id}
                    type="button"
                    onClick={() => togglePin(line.id)}
                    onMouseEnter={() => setHoveredStation(line.id)}
                    onMouseLeave={() => setHoveredStation(null)}
                    aria-pressed={isPinned}
                    className="inline-flex items-center gap-2 rounded-[4px] border px-2.5 py-1.5 font-mono-tabular text-[11.5px] font-semibold text-[var(--ink-primary)] transition-colors"
                    style={{
                      backgroundColor: isPinned
                        ? token.headerBg
                        : isHighlighted
                          ? "var(--surface-elevated)"
                          : "var(--surface-panel)",
                      borderColor: isPinned ? "#f2f4f6" : token.lineBg,
                    }}
                  >
                    <span>{line.num}</span>
                    <span>{line.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Far Right: Framed Portrait Station Slot (wide desktop xl+) */}
          <div className="hidden xl:flex xl:flex-col xl:justify-center">
            <HeadshotSlot src={PROFILE.headshotSrc} alt={PROFILE.headshotAlt} />
          </div>
        </div>

        {/* Route Filter / Pin Indicator Strip */}
        <div className="mt-3 mb-4 flex min-h-[26px] flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-[11.5px] font-medium text-[var(--ink-muted)]">
            <span className="hidden md:inline">
              Hover a track or station to preview · Click to pin a route
            </span>
            {pinnedMeta && (
              <span
                className="inline-flex items-center gap-2 rounded-[4px] border border-[var(--border-strong)] px-2.5 py-0.5 font-mono-tabular text-[11px] font-semibold text-[var(--ink-primary)]"
                style={{ backgroundColor: "var(--surface-elevated)" }}
                role="status"
                aria-live="polite"
              >
                <span
                  className="inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: LINE_TOKENS[pinnedMeta.color].lineBg }}
                  aria-hidden="true"
                />
                Pinned: {pinnedMeta.num} {pinnedMeta.label}
                <button
                  type="button"
                  onClick={() => setPinnedStation(null)}
                  className="ml-1 underline decoration-[var(--ink-muted)] underline-offset-2 hover:text-white"
                >
                  Clear
                </button>
              </span>
            )}
          </div>

          <div className="hidden items-center gap-1.5 md:flex">
            {LINE_ORDER.map((line) => {
              const token = LINE_TOKENS[line.color];
              const isPinned = pinnedStation === line.id;
              return (
                <button
                  key={line.id}
                  type="button"
                  onClick={() => togglePin(line.id)}
                  onMouseEnter={() => setHoveredStation(line.id)}
                  onMouseLeave={() => setHoveredStation(null)}
                  aria-pressed={isPinned}
                  className="inline-flex items-center gap-1.5 rounded-[3px] border px-2 py-0.5 font-mono-tabular text-[11px] font-semibold transition-colors"
                  style={{
                    backgroundColor: isPinned ? token.headerBg : "var(--surface-panel)",
                    borderColor: isPinned ? "#f2f4f6" : "var(--border-hairline)",
                    color: isPinned ? "#ffffff" : "var(--ink-secondary)",
                  }}
                >
                  <span
                    className="inline-block h-2 w-2 rounded-full"
                    style={{ backgroundColor: token.lineBg }}
                    aria-hidden="true"
                  />
                  {line.num}
                </button>
              );
            })}
          </div>
        </div>

        {/* Three-Column Lower Concourse Grid */}
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.98fr)_minmax(0,0.94fr)]">
          {/* Column 1: Station 01 — Safety Champion Hub */}
          <article
            id="station-01"
            onMouseEnter={() => setHoveredStation(leadProject.id)}
            onMouseLeave={() => setHoveredStation(null)}
            className={`station-panel flex flex-col transition-opacity duration-200 ${panelActiveClass(leadProject.id)}`}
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
                  className={`station-panel flex flex-1 flex-col transition-opacity duration-200 ${panelActiveClass(project.id)}`}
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
