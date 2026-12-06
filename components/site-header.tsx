import Link from "next/link";
import { Magnetic } from "@/components/motion/magnetic";
import { ThemeToggle } from "@/components/theme-toggle";
import { NAV } from "@/lib/content";

/**
 * Top bar that scrolls away with the page (not sticky). Once it's gone the
 * floating round button in SiteMenu takes over, so nothing sits on top of the
 * content while reading.
 */
export function SiteHeader() {
  return (
    <header className="masthead">
      <div className="wrap masthead-row">
        <Link className="wordmark" href="/#inicio" aria-label="Jaedson Macedo, início">
          <span className="wordmark-mark" aria-hidden="true">
            ©
          </span>
          <span className="wordmark-roll" aria-hidden="true">
            <span>Jaedson Macedo</span>
            <span>Backend · Salvador</span>
          </span>
        </Link>
        <nav aria-label="Principal" className="nav-row">
          <ul>
            {NAV.slice(1).map((l) => (
              <li key={l.href}>
                <Magnetic strength={0.4}>
                  <Link className="top-link" href={l.href}>
                    {l.label}
                  </Link>
                </Magnetic>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
