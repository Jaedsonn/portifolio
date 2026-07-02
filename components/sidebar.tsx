"use client";

import Link from "next/link";
import { useState } from "react";
import { Mail, Menu, X } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { IDENTITY, SOCIALS } from "@/lib/constants";
import { ThemeToggle } from "@/components/theme-toggle";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";

/** Home-page anchor sections (spec §3.1). */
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

function SocialRow() {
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-foreground/60 transition-colors hover:bg-foreground/5 hover:text-foreground"
          >
            <Icon className="h-4 w-4" />
          </a>
        );
      })}
    </div>
  );
}

function Initials() {
  return (
    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-foreground/10 text-sm font-medium">
      JM
    </span>
  );
}

export function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile: sticky top bar with hamburger (spec §2 — collapses on mobile). */}
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-foreground/10 bg-background/90 px-4 py-3 backdrop-blur md:hidden">
        <Link href="/#intro" className="flex items-center gap-2">
          <Initials />
          <span className="text-sm font-medium">{IDENTITY.name}</span>
        </Link>
        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md text-foreground/60 hover:bg-foreground/5 hover:text-foreground"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {open && (
        <nav className="border-b border-foreground/10 px-4 py-3 md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-2 py-2 text-sm text-foreground/70 hover:bg-foreground/5 hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center justify-between border-t border-foreground/10 pt-3">
            <SocialRow />
            <ThemeToggle />
          </div>
        </nav>
      )}

      {/* Desktop: persistent sidebar. */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col justify-between border-r border-foreground/10 px-6 py-8 md:flex">
        <div>
          <Link href="/#intro" className="flex items-center gap-3">
            <Initials />
            <span className="text-sm font-medium leading-tight">
              {IDENTITY.name}
            </span>
          </Link>
          <nav className="mt-8">
            <ul className="flex flex-col gap-0.5">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-md px-2 py-1.5 text-sm text-foreground/60 transition-colors hover:bg-foreground/5 hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex items-center justify-between">
          <SocialRow />
          <ThemeToggle />
        </div>
      </aside>
    </>
  );
}
