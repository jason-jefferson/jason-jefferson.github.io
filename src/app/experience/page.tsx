import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, DownloadIcon, MailIcon } from "@/components/Icons";
import { CAREER_STOPS, EDUCATION, LINE_TOKENS, PROFILE, SKILL_GROUPS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Career timetable, technical skills, education, and downloadable resume for Jason Jefferson (Amazon, GoHenry, Boathouse Sports, Dossier Systems).",
};

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-[1360px] px-4 pt-8 pb-8 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-6 md:flex-row md:items-end">
        <div>
          <h1 className="font-display text-[clamp(2.8rem,5vw,4.1rem)] font-extrabold leading-[0.94] tracking-[-0.015em] text-[var(--ink-primary)] uppercase">
            Experience &amp; Resume
          </h1>
          <p className="mt-3 max-w-[64ch] text-[15px] leading-[1.58] text-[var(--ink-secondary)]">
            {PROFILE.summaryShort} {PROFILE.summaryFull}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={PROFILE.resumePdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="route-button inline-flex items-center gap-2 rounded-[5px] px-4 py-2.5 text-[13px] font-bold tracking-[0.04em] text-white uppercase"
            style={{ backgroundColor: "var(--header-cobalt)" }}
          >
            <DownloadIcon className="h-4 w-4" />
            Download Resume PDF
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="route-button inline-flex items-center gap-2 rounded-[5px] border border-[var(--border-strong)] px-4 py-2.5 text-[13px] font-bold tracking-[0.04em] text-[var(--ink-primary)] uppercase hover:bg-[var(--surface-elevated)]"
          >
            <MailIcon className="h-4 w-4" />
            Email Jason
          </a>
        </div>
      </div>

      {/* Full 4-Stop Career Timetable */}
      <section aria-labelledby="timeline-heading" className="mt-8">
        <h2
          id="timeline-heading"
          className="font-display text-[26px] font-bold tracking-[0.02em] text-[var(--ink-primary)] uppercase"
        >
          Career Timetable — 2014 to Present
        </h2>

        <ol className="relative mt-5 space-y-5">
          {CAREER_STOPS.map((stop, idx) => {
            const token = LINE_TOKENS[stop.lineColor];
            const anchorId = stop.company.toLowerCase().replace(/\s+/g, "-");
            const isLast = idx === CAREER_STOPS.length - 1;
            return (
              <li key={stop.company} id={anchorId} className="relative scroll-mt-24 pl-12 sm:pl-14">
                {/* Continuous vertical transit rail */}
                <span
                  className="absolute left-[15px] w-[4px] sm:left-[17px]"
                  style={{
                    backgroundColor: "var(--line-cobalt)",
                    top: idx === 0 ? "22px" : "-20px",
                    bottom: isLast ? "calc(100% - 26px)" : "-20px",
                  }}
                  aria-hidden="true"
                />
                {/* Station stop ring */}
                <span
                  className="absolute left-0 top-3 flex h-8 w-8 items-center justify-center rounded-full border-[3px] font-mono-tabular text-[12px] font-semibold text-[var(--ink-primary)] sm:h-9 sm:w-9"
                  style={{
                    backgroundColor: "var(--surface-panel)",
                    borderColor: token.ringBorder,
                  }}
                >
                  {stop.stopNumber}
                </span>

                <article className="station-panel">
                  <div
                    className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] px-5 py-3.5"
                    style={{ backgroundColor: "var(--surface-elevated)" }}
                  >
                    <div>
                      <h3 className="font-display text-[25px] font-bold leading-none tracking-[0.02em] text-[var(--ink-primary)] uppercase">
                        {stop.company}
                      </h3>
                      <p className="mt-1 text-[14px] font-semibold text-[var(--ink-secondary)]">
                        {stop.roleSummary} ·{" "}
                        <span className="font-normal text-[var(--ink-muted)]">
                          {stop.location}
                        </span>
                      </p>
                    </div>
                    <span className="font-mono-tabular text-[12.5px] font-semibold text-[var(--ink-primary)]">
                      {stop.tenureFull}
                    </span>
                  </div>

                  <div className="p-5">
                    {stop.subRoles && (
                      <div className="mb-4 flex flex-wrap gap-2">
                        {stop.subRoles.map((sr) => (
                          <span
                            key={sr.title}
                            className="inline-flex items-center gap-2 rounded-[4px] border border-[var(--border-hairline)] px-2.5 py-1 font-mono-tabular text-[11.5px] text-[var(--ink-secondary)]"
                            style={{ backgroundColor: "var(--surface-inset)" }}
                          >
                            <strong className="font-semibold text-[var(--ink-primary)]">
                              {sr.title}
                            </strong>
                            <span>· {sr.tenure}</span>
                          </span>
                        ))}
                      </div>
                    )}

                    <ul className="space-y-2.5 text-[14.5px] leading-[1.58] text-[var(--ink-secondary)]">
                      {stop.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span
                            className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: token.lineBg }}
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Skills & Education */}
      <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.85fr)]">
        <section aria-labelledby="full-skills-heading" className="station-panel">
          <div
            className="border-b border-[var(--border-hairline)] px-5 py-3.5"
            style={{ backgroundColor: "var(--surface-elevated)" }}
          >
            <h2
              id="full-skills-heading"
              className="font-display text-[24px] font-bold leading-none tracking-[0.02em] text-[var(--ink-primary)] uppercase"
            >
              Technical Skills Matrix
            </h2>
          </div>
          <div className="divide-y divide-[var(--border-hairline)]">
            {SKILL_GROUPS.map((group) => {
              const token = LINE_TOKENS[group.lineColor];
              return (
                <div
                  key={group.code}
                  className="grid gap-2 px-5 py-3.5 sm:grid-cols-[220px_1fr] sm:items-center sm:gap-4"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="inline-flex h-6 w-8 shrink-0 items-center justify-center rounded-[3px] font-mono-tabular text-[11.5px] font-semibold text-white"
                      style={{ backgroundColor: token.headerBg }}
                    >
                      {group.code}
                    </span>
                    <span className="text-[13.5px] font-bold text-[var(--ink-primary)]">
                      {group.category}
                    </span>
                  </div>
                  <p className="font-mono-tabular text-[12.5px] leading-[1.6] text-[var(--ink-secondary)]">
                    {group.items.join("  ·  ")}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section
          id="education"
          aria-labelledby="education-heading"
          className="station-panel flex scroll-mt-24 flex-col"
        >
          <div
            className="border-b border-[var(--border-hairline)] px-5 py-3.5"
            style={{ backgroundColor: "var(--surface-elevated)" }}
          >
            <h2
              id="education-heading"
              className="font-display text-[24px] font-bold leading-none tracking-[0.02em] text-[var(--ink-primary)] uppercase"
            >
              Education &amp; Honors
            </h2>
          </div>
          <div className="flex flex-1 flex-col justify-between gap-6 p-5">
            <div>
              <h3 className="text-[17px] font-bold text-[var(--ink-primary)]">
                {EDUCATION.school}
              </h3>
              <p className="mt-1 text-[14.5px] text-[var(--ink-secondary)]">
                {EDUCATION.credential}
              </p>
              <p className="mt-1 font-mono-tabular text-[12px] text-[var(--ink-muted)]">
                {EDUCATION.tenure} · {EDUCATION.location}
              </p>

              <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
                <span className="block font-mono-tabular text-[11px] font-semibold tracking-[0.06em] text-[var(--ink-muted)] uppercase">
                  Honors &amp; Awards
                </span>
                <p className="mt-1 text-[15px] font-bold text-[var(--ink-primary)]">
                  {EDUCATION.honors.join(", ")}
                </p>
              </div>
            </div>

            <div className="space-y-3 border-t border-[var(--border-hairline)] pt-4">
              <p className="text-[13.5px] text-[var(--ink-secondary)]">
                Public contact omits phone number for privacy. Download the
                phone-redacted PDF or reach out directly below.
              </p>
              <div className="flex flex-wrap gap-3 text-[13px] font-semibold">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transit-link inline-flex items-center gap-1 text-[#9bc0ff] hover:text-white"
                >
                  LinkedIn
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transit-link inline-flex items-center gap-1 text-[#9bc0ff] hover:text-white"
                >
                  GitHub
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="/projects"
                  className="transit-link ml-auto inline-flex items-center gap-1 text-[var(--ink-primary)] hover:text-[#9bc0ff]"
                >
                  Projects
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
