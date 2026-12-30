import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import { getAgents, getAreas, getSiteSettings } from "@/lib/queries";

export const metadata: Metadata = {
  title: {
    default: "Pancha Tatva | Luxury Real Estate Mauritius",
    template: "%s | Pancha Tatva",
  },
  description:
    "Pancha Tatva — Mauritius real estate. Beachfront villas, apartments, land and investment opportunities across Mauritius. Dummy demo clone.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [settings, agents, areas] = await Promise.all([getSiteSettings(), getAgents(), getAreas()]);

  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/png" href="/img/logo.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        {children}
        <Footer settings={settings} areas={areas} />
        <WhatsAppWidget settings={settings} agents={agents} />
      </body>
    </html>
  );
}
