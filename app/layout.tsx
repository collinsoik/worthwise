import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WorthWise — Know your worth before accepting theirs.",
  description:
    "AI-powered career and financial confidence intelligence for the next generation of women. Analyze offers, decode jargon, and negotiate with conviction.",
  openGraph: {
    title: "WorthWise",
    description:
      "Know your worth before accepting theirs. AI-powered financial confidence.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
