"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { ArrowUpRightIcon, CloseIcon, DownloadIcon, MenuIcon } from "./Icons";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  return (
    <header
      className="sticky top-0 z-50 border-b"
      style={{
        backgroundColor: "var(--surface-header)",
        borderColor: "var(--border-hairline)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* JJ Roundel + Identity */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3 rounded-sm focus-visible:outline-offset-4"
        >
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full border-[2.5px] font-display text-lg font-extrabold tracking-tight text-white"
            style={{
              backgroundColor: "var(--header-cobalt)",
              borderColor: "var(--line-orange)",
            }}
            aria-hidden="true"
          >
            JJ
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[21px] font-bold tracking-[0.04em] text-[var(--ink-primary)] uppercase">
              {PROFILE.name}
            </span>
            <span className="mt-0.5 hidden text-[11px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase sm:block">
              Frontend Engineer · Philadelphia / Remote
            </span>
          </span>
        </Link>

        {/* Desktop route navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          <ul className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`transit-link flex items-center gap-2 text-[13.5px] font-semibold tracking-[0.01em] ${
                      active
                        ? "text-[var(--ink-primary)]"
                        : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    <span
                      className="inline-block h-2 w-2 rounded-full border"
                      style={{
                        backgroundColor: active ? "var(--ink-primary)" : "transparent",
                        borderColor: active ? "var(--ink-primary)" : "var(--ink-muted)",
                      }}
                      aria-hidden="true"
                    />
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <a
                href={PROFILE.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transit-link flex items-center gap-1.5 whitespace-nowrap text-[13.5px] font-semibold tracking-[0.01em] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              >
                <DownloadIcon className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                Resume PDF
              </a>
            </li>
          </ul>

          <span
            className="h-6 w-px bg-[var(--border-hairline)]"
            aria-hidden="true"
          />

          <a
            href={`mailto:${PROFILE.email}`}
            className="route-button inline-flex items-center gap-2 whitespace-nowrap rounded-[5px] px-4 py-2 text-[13px] font-bold tracking-[0.05em] text-white uppercase"
            style={{ backgroundColor: "var(--header-cobalt)" }}
          >
            Email Jason
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </a>
        </nav>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1 rounded-[5px] px-3 py-1.5 text-[12px] font-bold tracking-[0.04em] text-white uppercase"
            style={{ backgroundColor: "var(--header-cobalt)" }}
          >
            Email
            <ArrowUpRightIcon className="h-3 w-3" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[5px] border border-[var(--border-hairline)] text-[var(--ink-primary)]"
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-[var(--border-hairline)] px-4 py-3 lg:hidden"
          style={{ backgroundColor: "var(--surface-panel)" }}
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-2.5 rounded px-3 py-2.5 text-sm font-semibold ${
                      active
                        ? "bg-[var(--surface-elevated)] text-[var(--ink-primary)]"
                        : "text-[var(--ink-secondary)]"
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full border"
                      style={{
                        backgroundColor: active ? "var(--line-cobalt)" : "transparent",
                        borderColor: active ? "var(--line-cobalt)" : "var(--ink-muted)",
                      }}
                      aria-hidden="true"
                    />
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <a
                href={PROFILE.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 rounded px-3 py-2.5 text-sm font-semibold text-[var(--ink-secondary)]"
              >
                <DownloadIcon className="h-3.5 w-3.5" />
                Resume PDF (no phone)
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
