import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ovidio Romero | Desarrollador Full Stack",
  description:
    "Portafolio profesional de Ovidio Romero, Ingeniero Electrónico y Desarrollador Full Stack especializado en .NET Core, Angular, React y arquitecturas modernas.",
  keywords: [
    "Desarrollador Full Stack",
    ".NET Core",
    "Angular",
    "React",
    "TypeScript",
    "Ingeniero Electrónico",
    "Colombia",
  ],
  authors: [{ name: "Ovidio Romero", url: "https://ovidioromero.dev" }],
  creator: "Ovidio Romero",
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: "https://ovidioromero.dev",
    title: "Ovidio Romero | Desarrollador Full Stack",
    description:
      "Portafolio profesional de Ovidio Romero, Ingeniero Electrónico y Desarrollador Full Stack",
    siteName: "Ovidio Romero Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ovidio Romero | Desarrollador Full Stack",
    description:
      "Portafolio profesional de Ovidio Romero, Ingeniero Electrónico y Desarrollador Full Stack",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
