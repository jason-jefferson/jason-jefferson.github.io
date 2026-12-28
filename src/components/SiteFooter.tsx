import Link from "next/link";
import { PROFILE } from "@/data/portfolio";
import { ArrowUpRightIcon, DownloadIcon, MailIcon } from "./Icons";

export function SiteFooter() {
  return (
    <footer
      className="mt-14 border-t"
      style={{
        backgroundColor: "var(--surface-header)",
        borderColor: "var(--border-hairline)",
      }}
    >
      <div className="mx-auto flex max-w-[1360px] flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 font-display text-xs font-extrabold text-white"
              style={{
                backgroundColor: "var(--header-cobalt)",
                borderColor: "var(--line-orange)",
              }}
              aria-hidden="true"
            >
              JJ
            </span>
            <p className="font-display text-lg font-bold tracking-[0.04em] text-[var(--ink-primary)] uppercase">
              {PROFILE.name} · {PROFILE.role}
            </p>
          </div>
          <p className="mt-2 max-w-[60ch] text-[13px] text-[var(--ink-muted)]">
            {PROFILE.locationFull} · Open to Remote or Greater Philadelphia roles.
            No relocation or sponsorship needed. Static export built with Next.js 15.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[13px] font-semibold">
          <Link
            href="/projects"
            className="transit-link text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
          >
            Projects
          </Link>
          <Link
            href="/experience"
            className="transit-link text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
          >
            Experience
          </Link>
          <a
            href={PROFILE.resumePdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transit-link inline-flex items-center gap-1.5 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
          >
            <DownloadIcon className="h-3.5 w-3.5" />
            Resume PDF
          </a>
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
            href={`mailto:${PROFILE.email}`}
            className="transit-link inline-flex items-center gap-1.5 text-[#9bc0ff] hover:text-white"
          >
            <MailIcon className="h-3.5 w-3.5" />
            {PROFILE.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
