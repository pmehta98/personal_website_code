import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Pranav Mehta",
  description:
    "Analytics Professional and Data Analyst. Building scalable data pipelines and real-time KPI dashboards.",
  robots: "index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1",
  openGraph: {
    title: "Pranav Mehta",
    description:
      "Analytics Professional and Data Analyst. Building scalable data pipelines and real-time KPI dashboards.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${jetbrainsMono.variable} antialiased min-h-screen font-mono`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="max-w-4xl mx-auto px-4 py-8 min-h-screen">
            <Navbar />
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
