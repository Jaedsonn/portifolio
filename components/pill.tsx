import type { ReactNode } from "react";
import { Magnetic, MagneticLayer } from "@/components/motion/magnetic";

type PillProps = {
  href: string;
  children: ReactNode;
  /** `solid`: ink pill, the primary action. `ghost`: hairline ring. */
  variant?: "solid" | "ghost";
  external?: boolean;
};

/**
 * Pill link. On hover a pastel-orange disc rises from below and fills it while
 * the label flips to ink (pure CSS, see `.pill` in globals.css); the whole
 * thing sits in a magnetic pull. Server component: only Magnetic ships JS.
 */
export function Pill({ href, children, variant = "solid", external }: PillProps) {
  return (
    <Magnetic strength={0.3}>
      <a className={`pill pill-${variant}`} href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
        <span className="pill-fill" aria-hidden="true" />
        <MagneticLayer className="pill-label" depth={0.35}>
          {children}
        </MagneticLayer>
      </a>
    </Magnetic>
  );
}
