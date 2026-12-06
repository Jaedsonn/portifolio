"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { Magnetic, MagneticLayer } from "@/components/motion/magnetic";
import { ThemeToggle } from "@/components/theme-toggle";
import { IDENTITY, NAV, SOCIALS } from "@/lib/content";
import { useMediaQuery } from "@/lib/use-media-query";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const EASE_DRAWER = [0.32, 0.72, 0, 1] as const;
const OPEN = { duration: 0.5, ease: EASE_DRAWER };
const CLOSE = { duration: 0.35, ease: EASE_DRAWER };

/**
 * Floating round menu button + side drawer.
 *
 * Wide screens: the button pops in only after the header scrolls away (the
 * header already holds the links). Phones: always there.
 *
 * The drawer slides in on the iOS drawer curve while a bulge on its leading
 * edge flattens (a scaled ellipse: transform only). Links arrive one after
 * another; on close everything leaves together and faster, because a closing
 * menu is the user moving on.
 */
export function SiteMenu() {
  const reduce = useReducedMotion();
  const phone = useMediaQuery("(max-width: 760px)");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);

  const { scrollY } = useScroll();
  // Only crosses the threshold re-render; every other scroll event is a no-op.
  useMotionValueEvent(scrollY, "change", (y) => {
    const past = y > 140;
    setScrolled((was) => (was === past ? was : past));
  });

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const btn = button.current;
    root.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab" || !panel.current || !btn) return;
      // Cycle focus between the panel's controls and the close button.
      const items = [btn, ...panel.current.querySelectorAll<HTMLElement>("a, button")];
      const i = items.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? (i <= 0 ? items.length - 1 : i - 1) : (i + 1) % items.length;
      e.preventDefault();
      items[next].focus();
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      root.style.overflow = "";
      btn?.focus({ preventScroll: true });
    };
  }, [open]);

  const shown = open || scrolled || phone;
  const off = reduce ? { opacity: 0 } : { x: "100%" };
  const on = reduce ? { opacity: 1 } : { x: 0 };

  return (
    <>
      <div className="fab" data-shown={shown || undefined} inert={!shown}>
        <Magnetic strength={0.45} reach={18}>
          <button
            ref={button}
            type="button"
            className={`pill pill-solid pill-round${open ? " is-open" : ""}`}
            aria-expanded={open}
            aria-controls="drawer"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="pill-fill" aria-hidden="true" />
            <MagneticLayer className="burger" depth={0.3}>
              <span />
              <span />
            </MagneticLayer>
          </button>
        </Magnetic>
      </div>

      <AnimatePresence>
        {open && (
          <div className="drawer-layer">
            <motion.div
              className="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: OPEN }}
              exit={{ opacity: 0, transition: CLOSE }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              ref={panel}
              id="drawer"
              className="drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={off}
              animate={{ ...on, transition: OPEN }}
              exit={{ ...off, transition: CLOSE }}
            >
              {!reduce && (
                <motion.span
                  className="drawer-curve"
                  aria-hidden="true"
                  initial={{ scaleX: 1 }}
                  animate={{ scaleX: 0, transition: OPEN }}
                  exit={{ scaleX: 1, transition: CLOSE }}
                />
              )}

              <nav aria-label="Menu principal">
                <p className="eyebrow drawer-eyebrow">Navegação</p>
                <ul className="drawer-links">
                  {NAV.map((link, i) => (
                    <motion.li
                      key={link.href}
                      initial={reduce ? { opacity: 0 } : { opacity: 0, x: 48 }}
                      animate={{ opacity: 1, x: 0, transition: { duration: 0.45, ease: EASE_OUT, delay: 0.08 + i * 0.04 } }}
                      exit={{ opacity: 0, transition: { duration: 0.15 } }}
                    >
                      <Magnetic strength={0.15}>
                        <a href={link.href} onClick={() => setOpen(false)}>
                          <span className="drawer-dot" aria-hidden="true" />
                          {link.label}
                        </a>
                      </Magnetic>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <motion.div
                className="drawer-foot"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.3, delay: 0.2 } }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
              >
                <div>
                  <p className="eyebrow drawer-eyebrow">Redes</p>
                  <ul className="drawer-socials">
                    {SOCIALS.map((s) => (
                      <li key={s.label}>
                        <Magnetic strength={0.3}>
                          <a href={s.href} target="_blank" rel="noreferrer">
                            {s.label}
                          </a>
                        </Magnetic>
                      </li>
                    ))}
                    <li>
                      <Magnetic strength={0.3}>
                        <a href={`mailto:${IDENTITY.email}`}>Email</a>
                      </Magnetic>
                    </li>
                  </ul>
                </div>
                <ThemeToggle />
              </motion.div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
