import type { Metadata, Viewport } from "next";
import { Inter_Tight } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteMenu } from "@/components/site-menu";
import "./globals.css";

/** One family for everything; hierarchy comes from size, weight and tracking. */
const sans = Inter_Tight({ variable: "--font-sans", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Jaedson Macedo, desenvolvedor backend",
  description:
    "Desenvolvedor backend em Salvador. APIs, processamento assíncrono e consistência de dados com Python, Ruby e TypeScript.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8f5" },
    { media: "(prefers-color-scheme: dark)", color: "#161412" },
  ],
};

/**
 * Runs before first paint: the saved choice wins, otherwise the system's.
 * Setting the attribute here (not in React) is what prevents the flash.
 */
const THEME_SCRIPT = `try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={sans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <a className="skip" href="#projetos">
          Pular para os projetos
        </a>
        <SiteHeader />
        <SiteMenu />
        {children}
      </body>
    </html>
  );
}
