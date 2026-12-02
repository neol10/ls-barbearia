import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LS BARBEARIA | Limeira-SP — Aqui, cada detalhe importa.",
  description:
    "LS Barbearia em Limeira-SP. Precisão, técnica e identidade em cada atendimento. Aqui, cada detalhe importa.",
  openGraph: {
    title: "LS BARBEARIA — Limeira-SP",
    description: "Aqui, cada detalhe importa. Agende seu horário na LS Barbearia.",
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${jakarta.variable}`}
    >
      <body className="bg-[#080808] text-[#F3EEE5] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
