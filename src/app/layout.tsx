import type { Metadata } from "next";
import { SilkBackground } from "@/components/silk-background";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rodrigo Tabaldi — Desenvolvedor & Engenheiro de Software",
  description: "Portfólio de Rodrigo Tabaldi: projetos, experiências e desenvolvimento de software.",
  openGraph: { title: "Rodrigo Tabaldi — Desenvolvedor de Software", description: "Projetos, experiências e ideias em software.", locale: "pt_BR", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body><div className="site-background" aria-hidden="true"><SilkBackground /></div>{children}</body></html>;
}
