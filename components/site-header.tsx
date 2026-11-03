import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

/** Sticky, translucent top bar. Anchors use "/#…" so they work from the blog. */
export function SiteHeader() {
  return (
    <header className="nav">
      <div className="wrap">
        <Link className="brand" href="/#inicio">
          Jaedson Macedo
        </Link>
        <nav aria-label="Principal">
          <ul>
            <li className="hide-sm">
              <Link href="/#trabalho">Trabalho</Link>
            </li>
            <li className="hide-sm">
              <Link href="/#stack">Stack</Link>
            </li>
            <li className="hide-sm">
              <Link href="/blog">Escrita</Link>
            </li>
            <li>
              <Link href="/#contato">Contato</Link>
            </li>
            <li>
              <ThemeToggle />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
