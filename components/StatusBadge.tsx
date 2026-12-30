import type { ProjectStatus } from "@/data/site";

interface StatusBadgeProps {
  status: ProjectStatus;
  tone?: "light" | "dark";
}

const LIGHT_STYLES: Record<ProjectStatus, string> = {
  Operational: "border-forest/40 bg-forest/10 text-forest",
  "Under construction": "border-sand-dark/40 bg-sand/25 text-charcoal",
  "Approved / in development": "border-charcoal/25 bg-cream-dark text-charcoal",
  "Proposed / planned": "border-stone-border bg-white text-muted",
  "Announced — status to be verified":
    "border-dashed border-sand-dark/60 bg-white text-sand-dark",
};

const DARK_STYLES: Record<ProjectStatus, string> = {
  Operational: "border-sand/70 bg-forest text-sand-light",
  "Under construction": "border-sand/50 bg-sand/15 text-sand-light",
  "Approved / in development": "border-cream/30 bg-white/10 text-cream",
  "Proposed / planned": "border-cream/25 bg-transparent text-cream/80",
  "Announced — status to be verified":
    "border-dashed border-sand/50 bg-transparent text-sand-light",
};

export function StatusBadge({ status, tone = "light" }: StatusBadgeProps) {
  const styles = tone === "dark" ? DARK_STYLES[status] : LIGHT_STYLES[status];

  return (
    <span
      className={`inline-flex items-center border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] ${styles}`}
    >
      {status}
    </span>
  );
}
