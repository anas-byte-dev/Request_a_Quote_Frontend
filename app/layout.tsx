import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GetMyServ – Request a Quote",
  description:
    "Browse local service requests across the UAE and post a new quote request with your budget in AED.",
  icons: {
    icon: "/getmyserv-logo.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
