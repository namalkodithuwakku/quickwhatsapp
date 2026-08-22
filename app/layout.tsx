import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quick WhatsApp",
  description: "Open a WhatsApp chat without saving the phone number.",
  applicationName: "Quick WhatsApp",
  appleWebApp: { capable: true, title: "Quick WhatsApp", statusBarStyle: "default" },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
    shortcut: "/icon-192.png",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head><meta name="theme-color" content="#20b967" /></head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
