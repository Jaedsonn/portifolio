import Image from "next/image";
import { IDENTITY } from "@/lib/constants";
import { Saturn } from "@/components/saturn";

/**
 * Hero (spec §3 Section 0): eyebrow + large name + tagline + two CTAs, above a
 * two-column band — full-color portrait on the left, draggable 3D Saturn on the
 * right. The surname, eyebrow marker and primary CTA carry the brand gradient
 * (v3). Below 900px the band stacks; below 520px the CTAs go full-width.
 */
export function Hero() {
  return (
    <section
      id="intro"
      className="mx-auto max-w-[1040px] scroll-mt-6 px-[22px] pb-10 pt-[34px] nav:px-12 nav:pb-10 nav:pt-16"
    >
      <div
        data-reveal
        className="mb-[26px] flex items-center gap-3"
      >
        <span className="brand-gradient-bg inline-block h-1.5 w-1.5 rounded-full shadow-[0_0_8px_rgba(53,200,138,0.6)]" />
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/50">
          {IDENTITY.eyebrow}
        </span>
      </div>

      <h1
        data-reveal
        className="m-0 text-[clamp(34px,10vw,58px)] font-semibold leading-[0.98] tracking-[-0.03em] nav:text-[clamp(40px,6.4vw,74px)]"
      >
        {IDENTITY.firstName}
        <br />
        <span className="brand-gradient-text">{IDENTITY.lastName}</span>
      </h1>

      <p
        data-reveal
        className="mt-[26px] max-w-[540px] text-[17px] leading-[1.55] text-foreground/70"
      >
        {IDENTITY.tagline}
      </p>

      <div
        data-reveal
        className="mt-[30px] flex flex-col items-stretch gap-3 cta:flex-row cta:flex-wrap cta:items-center"
      >
        <a
          href="#projects"
          className="brand-gradient-bg inline-flex items-center justify-center gap-2 rounded-full px-5 py-[11px] text-[13.5px] font-semibold text-brand-ink shadow-[0_6px_20px_-8px_rgba(53,200,138,0.55)] transition-[transform,box-shadow] duration-200 hover:-translate-y-px hover:shadow-[0_10px_26px_-8px_rgba(53,200,138,0.7)]"
        >
          Ver projetos →
        </a>
        <a
          href="mailto:jaedsonnm@gmail.com"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-foreground/[0.16] px-5 py-[11px] text-[13.5px] font-medium text-foreground transition-colors duration-200 hover:border-foreground/30 hover:bg-foreground/5"
        >
          Entrar em contato
        </a>
      </div>

      {/* photo + Saturn band */}
      <div
        data-reveal
        className="mt-14 grid grid-cols-1 items-stretch gap-4 nav:grid-cols-[0.95fr_1.05fr] nav:gap-7"
      >
        {/* portrait */}
        <div className="group relative min-h-[300px] overflow-hidden rounded-2xl border border-foreground/10 bg-[#111] nav:min-h-[440px]">
          <Image
            src={IDENTITY.portrait}
            alt={IDENTITY.name}
            fill
            priority
            sizes="(max-width: 900px) 100vw, 45vw"
            className="object-cover object-[50%_28%] [filter:contrast(1.04)_brightness(0.98)_saturate(1.02)] transition-[filter,scale] duration-500 group-hover:scale-[1.04] group-hover:[filter:contrast(1.02)_brightness(1)_saturate(1.05)]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,10,10,0.78),rgba(10,10,10,0)_46%)]" />
          <div className="absolute inset-x-[18px] bottom-4 flex items-end justify-between">
            <div>
              <p className="m-0 text-[13px] font-semibold text-foreground">
                {IDENTITY.photoCaption.name}
              </p>
              <p className="mt-0.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-foreground/55">
                {IDENTITY.photoCaption.role}
              </p>
            </div>
            <span className="font-mono text-[10.5px] text-brand-to">
              {IDENTITY.photoCaption.quote}
            </span>
          </div>
        </div>

        {/* Saturn */}
        <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-2xl border border-foreground/[0.08] bg-[radial-gradient(120%_120%_at_70%_20%,#141414_0%,#0a0a0a_62%)] nav:min-h-[440px]">
          <Saturn />
          <span className="pointer-events-none absolute bottom-4 left-[18px] z-[2] font-mono text-[10.5px] uppercase tracking-[0.12em] text-foreground/[0.34]">
            / arraste para girar
          </span>
        </div>
      </div>
    </section>
  );
}
