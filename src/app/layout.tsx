import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ANSHIKA OS // Deep-Space AI Command Center",
  description: "Immersive AI Space Station Command Cockpit and Professional Portfolio of Anshika Pandey - AI Developer & Full Stack Developer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
