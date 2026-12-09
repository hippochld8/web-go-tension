import type { Metadata, Viewport } from "next";
import { AppShell } from "@/components/AppShell";
import "./globals.css";

export const metadata: Metadata = {
  title: "Go!Tension | Pendamping Digital Board Game Anti-Hipertensi",
  description:
    "Pendamping digital board game Go!Tension buat anak SMA. Bikin room bareng teman sekelompok, kocok kartu misi, koleksi Tensi-Pedia, dan cek natrium jajanan kantin.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFFDF9",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Commissioner:wght@300;400;500;600&family=Fredoka:wght@400;500;600&display=swap"
        />
      </head>
      <body className="min-h-full bg-canvas text-ink selection:bg-sun/55 selection:text-ink">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
