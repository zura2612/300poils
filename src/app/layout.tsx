// fichier src/app/layout.tsx
import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { Providers } from "@/components/providers";
//import { ThemeProvider } from "@/components/ui/theme-provider";
//import { WorkOSWrapper } from '@/components/WorkOSWrapper';
import { LanguageProvider } from '@/contexts/LanguageContext';
import Header from "@/components/header";
import Footer from "@/components/footer";
import JsonLd from "@/components/seo/json-ld";

import { withAuth } from "@workos-inc/authkit-nextjs";
import { AuthProvider } from "@/contexts/AuthContext";

//const inter = { className: 'font-sans' }; // Utilise la fonte définie dans globals.css?

export const metadata: Metadata = {
  metadataBase: new URL("https://300poils-fvsoft-1963.vercel.app"),
  title: {
    default: "300 Poils | Toiletteur canin Lot-et-Garonne",
    template: "%s | 300poils",
  },
  description:
    "Entreprise de toilettage canin dans le 47",
  authors: [{ name: "François Vauchot", url: "https://300poils-fvsoft-1963.vercel.app" }],
  creator: "François Vauchot",
  publisher: "François Vauchot",
  icons: { icon: "/favicon.ico" },
  alternates: { canonical: "https://300poils-fvsoft-1963.vercel.app/" },
  openGraph: {
    title: "300poils | Toiletteur canin Lot-et-Garonne",
    description: "Entreprise de toilettage canin dans le 47",
    url: "https://300poils-fvsoft-1963.vercel.app/",
    siteName: "300poils",
    locale: "fr_FR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Ajout du mot-clé "async" à la fonction RootLayout pour pouvoir utiliser "await withAuth()"
export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { user, accessToken } = await withAuth();
  const statsApiUrl = process.env.NEXT_PUBLIC_STATS_API_URL || "https://stats.fvsoft1963.com";
  return (
    <html lang="fr" data-scroll-behavior="smooth" suppressHydrationWarning>
      {/* 100% de la hauteur de l'écran flexbox verticale utiliser bg-background et text-foreground définis dans globals.css*/}
    <body className={`font-sans min-h-screen flex flex-col bg-white dark:bg-black text-base text-black dark:text-white`} suppressHydrationWarning>
      <Providers>
      <AuthProvider user={user} accessToken={accessToken}>

        <Header />
        <main className="flex-1 py-2 sm:py-4">{children}</main>            
        <Footer />
        <Script src={`${statsApiUrl.replace(/\/$/, "")}/count.js`} data-site="300poils" strategy="afterInteractive" />

      </AuthProvider>
      </Providers>
      <JsonLd />  
    </body>
    </html>
  );
}