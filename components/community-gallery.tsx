import Image from "next/image";
import type { CommunityEntry } from "@/lib/constants";

/**
 * Photo-first community mosaic (spec §3 Section 3): a 6-column grid on desktop,
 * single column below 900px. LugoBots is the full-width highlight (badge +
 * visible context); the rest show only title + date over the image. All photos
 * are grayscale with a bottom gradient for legibility, brightening on hover.
 */
export function CommunityGallery({ entries }: { entries: CommunityEntry[] }) {
  return (
    <div className="grid grid-cols-1 gap-3.5 nav:grid-cols-6">
      {entries.map((entry) => {
        const Wrapper = entry.link ? "a" : "div";
        return (
          <Wrapper
            key={entry.title}
            data-reveal
            {...(entry.link
              ? { href: entry.link, target: "_blank", rel: "noreferrer" }
              : {})}
            style={{ aspectRatio: entry.ratio }}
            className={`group relative block overflow-hidden rounded-2xl border border-foreground/[0.09] ${
              entry.span === 6 ? "nav:col-span-6" : "nav:col-span-3"
            }`}
          >
            <Image
              src={entry.image}
              alt={entry.title}
              fill
              sizes={
                entry.span === 6
                  ? "(max-width: 900px) 100vw, 1040px"
                  : "(max-width: 900px) 100vw, 520px"
              }
              className="object-cover [filter:grayscale(1)_contrast(1.04)_brightness(0.82)] transition-[filter,transform] duration-500 group-hover:scale-[1.03] group-hover:[filter:grayscale(1)_contrast(1.04)_brightness(1)]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,10,10,0.9)_4%,rgba(10,10,10,0.15)_55%,rgba(10,10,10,0.4))]" />

            {entry.highlight && (
              <span className="absolute left-3.5 top-3.5 rounded-full bg-foreground px-[11px] py-1 font-mono text-[11px] font-semibold tracking-[0.04em] text-background">
                ★ Destaque
              </span>
            )}

            <div className="absolute inset-x-4 bottom-[15px]">
              <div className="flex items-baseline justify-between gap-2.5">
                <h3 className="m-0 text-[14.5px] font-semibold leading-[1.25] text-white">
                  {entry.title}
                </h3>
                <span className="shrink-0 font-mono text-[11px] text-white/60">
                  {entry.date}
                </span>
              </div>
              {entry.highlight && entry.context && (
                <p className="mt-2 max-w-[520px] text-[13px] leading-[1.5] text-foreground/[0.72]">
                  {entry.context}
                </p>
              )}
            </div>
          </Wrapper>
        );
      })}
    </div>
  );
}
