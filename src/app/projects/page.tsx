import type { Metadata } from "next";
import Link from "next/link";
import { ProjectMediaSlot } from "@/components/AssetSlot";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/Icons";
import { LINE_TOKENS, PROFILE, PROJECTS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Featured frontend and full-stack case studies by Jason Jefferson: Safety Champion Hub, PixelPolish, and YouTube AI Knowledge Hub.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-[1360px] px-4 pt-8 pb-8 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-6 md:flex-row md:items-end">
        <div>
          <h1 className="font-display text-[clamp(2.8rem,5vw,4.1rem)] font-extrabold leading-[0.94] tracking-[-0.015em] text-[var(--ink-primary)] uppercase">
            Selected Projects
          </h1>
          <p className="mt-3 max-w-[62ch] text-[15px] leading-[1.58] text-[var(--ink-secondary)]">
            Three shipped applications spanning mobile-first operations tooling,
            security-hardened consulting CRM &amp; SEO auditing, and local-first
            video knowledge workflows.
          </p>
        </div>

        {/* Route selector pills */}
        <nav aria-label="Jump to project" className="flex flex-wrap gap-2">
          {PROJECTS.map((project) => {
            const token = LINE_TOKENS[project.lineColor];
            return (
              <a
                key={project.id}
                href={`#${project.id}`}
                className="route-button inline-flex items-center gap-2 rounded-[4px] border border-[var(--border-hairline)] bg-[var(--surface-panel)] px-3 py-1.5 font-mono-tabular text-[12px] font-semibold text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
              >
                <span
                  className="inline-flex h-5 w-6 items-center justify-center rounded-[2px] text-[11px] font-semibold text-white"
                  style={{ backgroundColor: token.headerBg }}
                >
                  {project.stationNumber}
                </span>
                <span>{project.shortTitle}</span>
              </a>
            );
          })}
        </nav>
      </div>

      {/* Full-width Station Case Studies */}
      <div className="mt-8 flex flex-col gap-10">
        {PROJECTS.map((project) => {
          const token = LINE_TOKENS[project.lineColor];
          return (
            <article
              key={project.id}
              id={project.id}
              className="station-panel scroll-mt-24"
            >
              {/* Color-coded enamel station header */}
              <div
                className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-white"
                style={{ backgroundColor: token.headerBg }}
              >
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-mono-tabular text-[20px] font-semibold leading-none">
                    {project.stationNumber}
                  </span>
                  <h2 className="font-display text-[28px] font-bold leading-none tracking-[0.02em] uppercase">
                    {project.title}
                  </h2>
                  <span className="text-[13.5px] font-medium text-white/90">
                    {project.tagline}
                  </span>
                </div>
                <span
                  className="rounded-[3px] px-2.5 py-1 font-mono-tabular text-[11.5px] font-semibold tracking-[0.05em] uppercase"
                  style={{ backgroundColor: token.badgeBg, color: token.badgeText }}
                >
                  {project.statusLabel}
                </span>
              </div>

              <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
                {/* Left: Screenshot / architectural schematic plate + spec ledger */}
                <div className="flex min-w-0 flex-col gap-4">
                  <ProjectMediaSlot project={project} />

                  <dl className="grid grid-cols-2 divide-x divide-y divide-[var(--border-hairline)] overflow-hidden rounded-[5px] border border-[var(--border-hairline)] sm:grid-cols-4 sm:divide-y-0">
                    {project.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="px-3 py-2.5"
                        style={{ backgroundColor: "var(--surface-inset)" }}
                      >
                        <dt className="font-mono-tabular text-[11px] font-medium tracking-[0.04em] text-[var(--ink-muted)] uppercase">
                          {spec.label}
                        </dt>
                        <dd className="mt-0.5 text-[13px] font-bold text-[var(--ink-primary)]">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Right: Architecture summary, verified highlights, stack & links */}
                <div className="flex min-w-0 flex-col justify-between gap-5">
                  <div>
                    <h3 className="font-display text-[20px] font-bold tracking-[0.02em] text-[var(--ink-primary)] uppercase">
                      Architecture &amp; Delivery
                    </h3>
                    <p className="mt-2 max-w-[65ch] text-[14.5px] leading-[1.6] text-[var(--ink-secondary)]">
                      {project.architectureSummary}
                    </p>

                    <h3 className="mt-5 font-display text-[19px] font-bold tracking-[0.02em] text-[var(--ink-primary)] uppercase">
                      Verified Features
                    </h3>
                    <ul className="mt-2 space-y-2 text-[14px] leading-[1.52] text-[var(--ink-secondary)]">
                      {project.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span
                            className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: token.lineBg }}
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
                      <span className="block font-mono-tabular text-[11px] font-semibold tracking-[0.06em] text-[var(--ink-muted)] uppercase">
                        Stack
                      </span>
                      <p className="mt-1.5 font-mono-tabular text-[12.5px] text-[var(--ink-primary)]">
                        {project.stack.join("  ·  ")}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-4">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="route-button inline-flex items-center gap-1.5 rounded-[5px] px-4 py-2 text-[13px] font-bold tracking-[0.04em] text-white uppercase"
                        style={{ backgroundColor: token.headerBg }}
                      >
                        Open Live Demo
                        <ArrowUpRightIcon className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="route-button inline-flex items-center gap-1.5 rounded-[5px] border border-[var(--border-strong)] px-4 py-2 text-[13px] font-bold tracking-[0.04em] text-[var(--ink-primary)] uppercase hover:bg-[var(--surface-elevated)]"
                      >
                        View Public Repo
                        <ArrowUpRightIcon className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {!project.liveUrl && !project.repoUrl && (
                      <a
                        href={`mailto:${PROFILE.email}?subject=PixelPolish%20Architecture%20Walkthrough`}
                        className="route-button inline-flex items-center gap-1.5 rounded-[5px] px-4 py-2 text-[13px] font-bold tracking-[0.04em] text-white uppercase"
                        style={{ backgroundColor: token.headerBg }}
                      >
                        Request Private Walkthrough
                        <ArrowUpRightIcon className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Next stop navigation */}
      <div className="station-panel mt-10 flex flex-wrap items-center justify-between gap-4 px-5 py-4">
        <p className="text-[14.5px] text-[var(--ink-secondary)]">
          Looking for production roles, team collaboration, and the full 4-stop
          career timeline?
        </p>
        <Link
          href="/experience"
          className="transit-link inline-flex items-center gap-1.5 text-[14px] font-bold text-[#9bc0ff] hover:text-white"
        >
          View Career Timetable &amp; Resume
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
