import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://tracepointhq.com"),
  title: {
    default: "TracePoint | Operational Management. Verified Readiness.",
    template: "%s | TracePoint",
  },
  description:
    "Operational management and readiness software for law enforcement agencies. Connect people, training, equipment, armory, range, and fleet workflows.",
  applicationName: "TracePoint",
  keywords: [
    "law enforcement operations software",
    "police operational readiness",
    "law enforcement equipment accountability",
    "police fleet readiness",
    "firearms and range management",
    "law enforcement training records",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    title: "TracePoint | Operational Management. Verified Readiness.",
    description:
      "A connected operational management platform built for law enforcement.",
    siteName: "TracePoint",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TracePoint | Operational Management. Verified Readiness.",
    description:
      "Operational management and readiness software for law enforcement agencies.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
