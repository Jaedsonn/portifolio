import type { Experience } from "@/lib/constants";

/**
 * Vertical experience timeline, newest first (spec §3 Section 1). Each entry:
 * role, org, period (mono), highlight bullets and a stack line. Static — reveal
 * is wired by the shared ScrollReveal island.
 */
export function ExperienceTimeline({ items }: { items: Experience[] }) {
  return (
    <ol className="m-0 list-none p-0">
      {items.map((item) => (
        <li
          key={`${item.company}-${item.role}`}
          data-reveal
          className="relative border-l border-foreground/[0.12] pb-[34px] pl-[26px] last:pb-0"
        >
          <span className="brand-gradient-bg absolute -left-[5px] top-[5px] h-2.5 w-2.5 rounded-full shadow-[0_0_0_4px_#0a0a0a,0_0_10px_rgba(53,200,138,0.5)]" />
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="m-0 text-base font-semibold">{item.role}</h3>
            <span className="font-mono text-xs text-foreground/45">
              {item.period}
            </span>
          </div>
          <p className="mt-1 text-[13.5px] text-foreground/60">
            {item.company}
          </p>
          <ul className="mt-3 list-disc pl-4 text-foreground/[0.68] marker:text-foreground/30">
            {item.highlights.map((h) => (
              <li key={h} className="mb-1 text-[13.5px] leading-[1.55]">
                {h}
              </li>
            ))}
          </ul>
          {item.stack && item.stack.length > 0 && (
            <p className="mt-3 font-mono text-[11.5px] text-foreground/40">
              {item.stack.join(" · ")}
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}
