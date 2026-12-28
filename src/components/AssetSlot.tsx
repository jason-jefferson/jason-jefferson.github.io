import { LINE_TOKENS, type ProjectItem } from "@/data/portfolio";

interface HeadshotSlotProps {
  src: string | null;
  alt: string;
  compact?: boolean;
}

export function HeadshotSlot({ src, alt, compact = false }: HeadshotSlotProps) {
  if (compact) {
    return (
      <div
        className="flex flex-col overflow-hidden rounded-[7px] border border-[var(--border-strong)] p-1.5"
        style={{ backgroundColor: "var(--surface-panel)" }}
        data-portrait-slot="compact"
      >
        <div
          className="relative aspect-square w-full overflow-hidden rounded-[4px] border border-[var(--border-hairline)]"
          style={{ backgroundColor: "var(--surface-inset)" }}
        >
          {src ? (
            <img
              src={src}
              alt={alt}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <div className="relative flex h-12 w-12 items-center justify-center sm:h-14 sm:w-14 md:h-16 md:w-16">
                <span
                  className="absolute inset-0 rounded-full border border-dashed border-[var(--border-strong)]"
                  aria-hidden="true"
                />
                <span
                  className="absolute inset-1.5 rounded-full border-[2px]"
                  style={{
                    borderColor: "var(--line-orange)",
                    backgroundColor: "rgba(29, 85, 201, 0.22)",
                  }}
                  aria-hidden="true"
                />
                <span className="font-display text-2xl font-extrabold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
                  JJ
                </span>
              </div>
            </div>
          )}
        </div>
        <div
          className="mt-1.5 rounded-[3px] px-1.5 py-0.5 text-center font-mono-tabular text-[9.5px] font-medium tracking-[0.06em] text-[var(--ink-secondary)] uppercase"
          style={{ backgroundColor: "var(--surface-elevated)" }}
        >
          PHL · JJ
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex flex-col overflow-hidden rounded-[8px] border border-[var(--border-strong)] p-2"
      style={{ backgroundColor: "var(--surface-panel)" }}
      data-portrait-slot="full"
    >
      <div
        className="relative aspect-[4/4.2] w-full overflow-hidden rounded-[4px] border border-[var(--border-hairline)]"
        style={{ backgroundColor: "var(--surface-inset)" }}
      >
        {src ? (
          <img
            src={src}
            alt={alt}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center px-4 text-center">
            {/* Transit alignment crosshairs */}
            <div className="relative flex h-24 w-24 items-center justify-center">
              <span
                className="absolute inset-0 rounded-full border border-dashed border-[var(--border-strong)]"
                aria-hidden="true"
              />
              <span
                className="absolute inset-2 rounded-full border-[2.5px]"
                style={{
                  borderColor: "var(--line-orange)",
                  backgroundColor: "rgba(29, 85, 201, 0.22)",
                }}
                aria-hidden="true"
              />
              <span className="font-display text-4xl font-extrabold tracking-tight text-[var(--ink-primary)]">
                JJ
              </span>
            </div>
            <p className="font-mono-tabular mt-4 text-[11px] font-medium tracking-[0.1em] text-[var(--ink-muted)] uppercase">
              Portrait slot
            </p>
            <p className="mt-1 font-mono-tabular text-[11px] text-[var(--ink-muted)]">
              /images/headshot.jpg
            </p>
          </div>
        )}
      </div>
      <div
        className="mt-2 rounded-[3px] px-2.5 py-1 text-center font-mono-tabular text-[11px] font-medium tracking-[0.06em] text-[var(--ink-secondary)] uppercase"
        style={{ backgroundColor: "var(--surface-elevated)" }}
      >
        PHL · Jason Jefferson
      </div>
    </div>
  );
}

interface ProjectMediaSlotProps {
  project: ProjectItem;
  compact?: boolean;
}

export function ProjectMediaSlot({ project, compact = false }: ProjectMediaSlotProps) {
  const token = LINE_TOKENS[project.lineColor];

  return (
    <div
      className="overflow-hidden rounded-[5px] border border-[var(--border-hairline)]"
      style={{ backgroundColor: "var(--surface-inset)" }}
    >
      {project.screenshotSrc ? (
        <div className={compact ? "aspect-[16/9] w-full" : "aspect-[16/10] w-full"}>
          <img
            src={project.screenshotSrc}
            alt={project.screenshotAlt}
            className="h-full w-full object-cover object-top"
          />
        </div>
      ) : (
        <div className={compact ? "p-3" : "p-4 sm:p-5"}>
          {/* Quiet architectural schematic bar */}
          <div className="mb-2.5 flex min-w-0 items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-2">
            <span className="min-w-0 truncate font-mono-tabular text-[11px] font-semibold tracking-[0.06em] text-[var(--ink-secondary)] uppercase">
              {project.stationNumber} · {project.shortTitle}
            </span>
            <span
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-mono-tabular text-[11px] font-medium text-[var(--ink-muted)]"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: token.lineBg }}
                aria-hidden="true"
              />
              {project.statusLabel}
            </span>
          </div>

          {/* Verified module schematic grid */}
          <div
            className={`grid gap-2 ${
              project.schematicModules.length === 6
                ? "grid-cols-2 sm:grid-cols-3"
                : "grid-cols-2"
            }`}
          >
            {project.schematicModules.map((mod) => (
              <div
                key={mod.code}
                className="rounded-[4px] border border-[var(--border-hairline)] px-2.5 py-2"
                style={{ backgroundColor: "var(--surface-panel)" }}
              >
                <div className="font-mono-tabular text-[11px] font-semibold text-[var(--ink-muted)]">
                  {mod.code}
                </div>
                <div className="mt-0.5 text-[12.5px] font-semibold leading-tight text-[var(--ink-primary)]">
                  {mod.name}
                </div>
                <div className="mt-0.5 text-[11px] leading-snug text-[var(--ink-muted)]">
                  {mod.detail}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-2">
            <span className="font-mono-tabular text-[10.5px] tracking-[0.04em] text-[var(--ink-muted)]">
              {compact ? "SCHEMATIC · 6 MODULES · FIRESTORE · PNG/CSV" : project.schematicFooter}
            </span>
            {!compact && (
              <span className="font-mono-tabular text-[11px] text-[var(--ink-secondary)]">
                Swap screenshot in /public/images/
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
