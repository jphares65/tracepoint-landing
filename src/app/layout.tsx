import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://tracepointhq.com"),
  title: {
    default: "TracePoint | Operational Management. Verified Readiness.",
    template: "%s | TracePoint",
  },
  description: "The unified operational management platform for law enforcement.",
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
    description: "The unified operational management platform for law enforcement.",
    siteName: "TracePoint",
    type: "website",
    images: ["/brand/TracePoint_Logo_Final_Larger_Descriptor.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "TracePoint | Operational Management. Verified Readiness.",
    description: "The unified operational management platform for law enforcement.",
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
