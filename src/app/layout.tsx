import type { Metadata } from "next";
import { Fredoka, Quicksand } from "next/font/google";
import "./globals.css";
import StarsBackground from "@/components/StarsBackground";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Magic Mind Reader - Tu Profesor Psíquico",
  description: "Trucos de magia matemáticos y mentales interactivos para sorprender a estudiantes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${fredoka.variable} ${quicksand.variable} antialiased`}
        style={{ fontFamily: 'var(--font-quicksand)' }}
      >
        <StarsBackground />
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}
