"use client";

import Link from "next/link";
import { useState } from "react";
import { Mail } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { SOCIALS } from "@/lib/constants";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";

/** Home-page anchor sections (spec §3). */
const NAV = [
  { label: "Início", href: "/#intro" },
  { label: "Experiência", href: "/#experience" },
  { label: "Stack", href: "/#stack" },
  { label: "Comunidade", href: "/#community" },
  { label: "Escrita", href: "/#writing" },
  { label: "Projetos", href: "/#projects" },
  { label: "Contato", href: "/#contact" },
];

const SOCIAL_ICONS: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  GitHub: GithubIcon,
  LinkedIn: LinkedinIcon,
  Email: Mail,
};

function SocialRow({ size = "sm" }: { size?: "sm" | "md" }) {
  const box = size === "md" ? "h-[38px] w-[38px] rounded-lg" : "h-9 w-9 rounded-md";
  const icon = size === "md" ? "h-[18px] w-[18px]" : "h-[17px] w-[17px]";
  return (
    <div className="flex items-center gap-1">
      {SOCIALS.map((social) => {
        const Icon = SOCIAL_ICONS[social.label] ?? Mail;
        return (
          <a
            key={social.label}
            href={social.href}
            aria-label={social.label}
            target={social.href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            className={`inline-flex items-center justify-center text-foreground/55 transition-colors hover:bg-foreground/[0.06] hover:text-foreground ${box}`}
          >
            <Icon className={icon} />
          </a>
        );
      })}
    </div>
  );
}

function Initials({ size = 38 }: { size?: number }) {
  return (
    <span
      className="brand-gradient-bg inline-flex shrink-0 items-center justify-center rounded-full border border-transparent text-[13px] font-semibold tracking-[0.02em] text-brand-ink"
      style={{ height: size, width: size }}
    >
      JM
    </span>
  );
}

/**
 * Desktop sidebar (>900px). Persistent nav + socials + location. Hidden below
 * the `nav` breakpoint, where MobileNav (inside <main>) takes over. Kept as a
 * flex sibling of <main> in the layout so it forms the left rail (spec §3).
 */
export function Sidebar() {
  return (
    <aside className="sticky top-0 z-20 hidden h-screen w-[264px] shrink-0 flex-col justify-between self-start border-r border-foreground/[0.08] px-[26px] py-[34px] nav:flex">
      <div>
        <Link href="/#intro" className="flex items-center gap-3">
          <Initials />
          <span className="text-[13.5px] font-medium leading-tight">
            Jaedson Barbosa
            <br />
            Macedo
          </span>
        </Link>
        <nav className="mt-[38px]">
          <ul className="flex flex-col gap-0.5">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-[7px] px-2.5 py-[7px] text-[13.5px] text-foreground/55 transition-colors hover:bg-foreground/5 hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div>
        <SocialRow />
        <p className="mt-4 font-mono text-[10.5px] uppercase tracking-[0.12em] text-foreground/30">
          Salvador · Bahia · BR
        </p>
      </div>
    </aside>
  );
}

/**
 * Mobile top bar + slide-down menu (≤900px). Rendered INSIDE <main> so it forms
 * a full-width sticky bar above the content (not a flex column beside it). Hidden
 * at the `nav` breakpoint where the desktop sidebar takes over (spec §3).
 */
export function MobileNav() {
  const [open, setOpen] = useState(false);

  // NOTE: header and panel are returned as siblings of <main>'s content — NOT
  // wrapped in a short div. `position: sticky` only sticks within its parent's
  // box, so a short wrapper (the panel is `fixed`/out-of-flow, adds no height)
  // would let the header scroll away after ~59px, leaving a gap above the fixed
  // panel. Anchoring the sticky header directly in the tall <main> fixes it.
  return (
    <>
      <header className="sticky top-0 z-50 flex items-center justify-between border-b border-foreground/[0.08] bg-background/90 px-[18px] py-3 backdrop-blur-md nav:hidden">
        <Link href="/#intro" className="flex items-center gap-2.5">
          <Initials size={34} />
          <span className="text-sm font-medium">Jaedson B. Macedo</span>
        </Link>
        <button
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex flex-col gap-1 p-2"
        >
          <span className="block h-[1.6px] w-5 bg-foreground" />
          <span className="block h-[1.6px] w-5 bg-foreground" />
          <span className="block h-[1.6px] w-5 bg-foreground" />
        </button>
      </header>

      {open && (
        <div className="fixed inset-x-0 top-[59px] z-40 border-b border-foreground/[0.08] bg-background px-[18px] pb-[18px] pt-3 nav:hidden">
          <ul className="flex flex-col gap-0.5">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-[11px] text-[15px] text-foreground/75 transition-colors hover:bg-foreground/5 hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center gap-1.5 border-t border-foreground/[0.08] pt-3">
            <SocialRow size="md" />
          </div>
        </div>
      )}
    </>
  );
}
