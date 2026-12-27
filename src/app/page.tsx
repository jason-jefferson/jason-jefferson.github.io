import Link from "next/link";
import { HomeConcourse } from "@/components/HomeConcourse";
import { ArrowRightIcon, ArrowUpRightIcon, DownloadIcon, MailIcon } from "@/components/Icons";
import { EDUCATION, LINE_TOKENS, PROFILE, SKILL_GROUPS } from "@/data/portfolio";

export default function HomePage() {
  return (
    <div className="pb-4">
      <HomeConcourse />

      {/* Below-the-fold: Technical Skills Schedule */}
      <section
        aria-labelledby="skills-heading"
        className="mx-auto mt-12 max-w-[1360px] px-4 sm:px-6 lg:px-8"
      >
        <div className="station-panel">
          <div
            className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[var(--border-hairline)] px-5 py-3.5"
            style={{ backgroundColor: "var(--surface-elevated)" }}
          >
            <h2
              id="skills-heading"
              className="font-display text-[26px] font-bold leading-none tracking-[0.02em] text-[var(--ink-primary)] uppercase"
            >
              Core Stack &amp; Engineering Schedule
            </h2>
            <span className="font-mono-tabular text-[12px] text-[var(--ink-muted)]">
              6 capability lanes · verified production &amp; project stack
            </span>
          </div>

          <div className="divide-y divide-[var(--border-hairline)]">
            {SKILL_GROUPS.map((group) => {
              const token = LINE_TOKENS[group.lineColor];
              return (
                <div
                  key={group.code}
                  className="grid gap-3 px-5 py-3.5 md:grid-cols-[240px_1fr] md:items-center md:gap-6"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="inline-flex h-6 w-8 shrink-0 items-center justify-center rounded-[3px] font-mono-tabular text-[11.5px] font-semibold text-white"
                      style={{ backgroundColor: token.headerBg }}
                    >
                      {group.code}
                    </span>
                    <span className="text-[14px] font-bold text-[var(--ink-primary)]">
                      {group.category}
                    </span>
                  </div>
                  <p className="font-mono-tabular text-[12.5px] leading-[1.65] text-[var(--ink-secondary)]">
                    {group.items.join("  ·  ")}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Education, Honors & Availability Terminus */}
      <section
        aria-labelledby="connect-heading"
        className="mx-auto mt-8 max-w-[1360px] px-4 sm:px-6 lg:px-8"
      >
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
          <div className="station-panel flex flex-col">
            <div
              className="border-b border-[var(--border-hairline)] px-5 py-3"
              style={{ backgroundColor: "var(--surface-elevated)" }}
            >
              <h2 className="font-display text-[22px] font-bold leading-none tracking-[0.02em] text-[var(--ink-primary)] uppercase">
                Education &amp; Honors
              </h2>
            </div>
            <div className="flex flex-1 flex-col justify-between gap-4 p-5">
              <div>
                <p className="text-[16px] font-bold text-[var(--ink-primary)]">
                  {EDUCATION.credential}
                </p>
                <p className="mt-1 text-[14px] text-[var(--ink-secondary)]">
                  {EDUCATION.school} · {EDUCATION.location}
                </p>
                <p className="mt-1 font-mono-tabular text-[12px] text-[var(--ink-muted)]">
                  {EDUCATION.tenure}
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-3">
                <span className="text-[13px] font-semibold text-[var(--ink-secondary)]">
                  Honor: <strong className="text-[var(--ink-primary)]">{EDUCATION.honors.join(", ")}</strong>
                </span>
                <Link
                  href="/experience#education"
                  className="transit-link inline-flex items-center gap-1 text-[13px] font-semibold text-[#9bc0ff] hover:text-white"
                >
                  Details
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <div className="station-panel flex flex-col">
            <div
              className="border-b border-[var(--border-hairline)] px-5 py-3 text-white"
              style={{ backgroundColor: "var(--header-cobalt)" }}
            >
              <h2
                id="connect-heading"
                className="font-display text-[22px] font-bold leading-none tracking-[0.02em] uppercase"
              >
                Available for Frontend Engineering Roles
              </h2>
            </div>
            <div className="flex flex-1 flex-col justify-between gap-5 p-5">
              <p className="max-w-[60ch] text-[14.5px] leading-[1.6] text-[var(--ink-secondary)]">
                {PROFILE.availability} Reach out directly by email or review the
                phone-redacted resume PDF and full career timetable.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="route-button inline-flex items-center gap-2 rounded-[5px] px-4 py-2.5 text-[13px] font-bold tracking-[0.04em] text-white uppercase"
                  style={{ backgroundColor: "var(--header-cobalt)" }}
                >
                  <MailIcon className="h-4 w-4" />
                  Email {PROFILE.email}
                </a>
                <a
                  href={PROFILE.resumePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="route-button inline-flex items-center gap-2 rounded-[5px] border border-[var(--border-strong)] px-4 py-2.5 text-[13px] font-bold tracking-[0.04em] text-[var(--ink-primary)] uppercase hover:bg-[var(--surface-elevated)]"
                >
                  <DownloadIcon className="h-4 w-4" />
                  Resume PDF
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transit-link inline-flex items-center gap-1 px-2 text-[13px] font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                >
                  LinkedIn
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transit-link inline-flex items-center gap-1 px-2 text-[13px] font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                >
                  GitHub
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
