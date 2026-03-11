import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ladroye Immobilier | Trouvez votre bien idéal",
  description:
    "Ladroye Immobilier vous accompagne dans la recherche de votre bien immobilier. Achat, vente, location — des experts à votre service.",
  keywords: ["immobilier", "achat", "vente", "location", "maison", "appartement", "Ladroye"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
