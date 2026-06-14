import type { Metadata } from "next";
import "./globals.css";
import AuthProvider from "@/context/AuthProvider";
import { LanguageProvider } from "@/context/LanguageContext";
import { AccessibilityProvider } from "@/context/AccessibilityContext";
import { ThemeProvider } from "@/context/ThemeContext";
import AppShell from "@/components/AppShell";

export const metadata: Metadata = {
  title: "Roots to Routes | Interactive Seed-to-Plate Learning",
  description: "An AI-powered educational platform that teaches users the complete journey of food from seed to plate.",
  keywords: "agriculture, education, seed to plate, crops, fruits, vegetables, spices, pulses, farming simulator, interactive crop map",
  authors: [{ name: "Roots to Routes Team" }],
  openGraph: {
    title: "Roots to Routes | Interactive Seed-to-Plate Learning",
    description: "An AI-powered educational platform teaching the complete agricultural journey of food.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="min-h-full flex flex-col font-sans transition-colors duration-300">
        <ThemeProvider>
          <LanguageProvider>
            <AccessibilityProvider>
              <AuthProvider>
                <AppShell>{children}</AppShell>
              </AuthProvider>
            </AccessibilityProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
