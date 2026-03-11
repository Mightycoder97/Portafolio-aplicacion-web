import type { Metadata } from "next";
import localFont from "next/font/local";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "IO Group | Gestión Integral de Residuos",
  description: "Especialistas en la gestión responsable del manejo de los residuos sólidos peligrosos en Lima y todo el Perú. Recojo, transporte, y disposición final.",
  keywords: "residuos sólidos, manejo de residuos, residuos peligrosos, IO Group, gestión ambiental, Lima, Perú",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth" data-scroll-behavior="smooth">
      <body
        className={`${inter.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
