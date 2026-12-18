import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import QueryProviders from "@/providers/QueryProvider";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { CartProvider } from "@/providers/CartProvider";
import { WishlistProvider } from "@/providers/WishlistProvider";
import { Toaster } from "@/components/ui/sonner";
import FloatingChatbot from "@/components/modules/Chatbot/FloatingChatbot";
import SmoothScroll from "@/components/shared/SmoothScroll";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

// Browser UI (mobile address bar) in the brand colours
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#013a71" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1626" },
  ],
};

export const metadata: Metadata = {
  // Lets relative canonical / image URLs below resolve to the live domain
  metadataBase: new URL(SITE_URL),
  title: "AB TRIMS - Your Reliable Partner For Garment Compliance, Testing Solutions & Services in Bangladesh.",
  description: "Your one-stop solution for all your Garment Compliance, Testing Solutions & Services needs in Bangladesh.",
  applicationName: SITE_NAME,
  icons: {
    icon: "/favicon.jpeg",
  },
  // Default link preview for Facebook / WhatsApp / LinkedIn; pages override it
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    title: "AB TRIMS - Garment Compliance, Testing Solutions & Services in Bangladesh",
    description: "Your one-stop solution for all your Garment Compliance, Testing Solutions & Services needs in Bangladesh.",
    images: ["/mainlogo.jpeg"],
  },
  twitter: {
    card: "summary_large_image",
  },
  // Google Search Console ownership check
  verification: {
    google: "yDATZn4R0xlH7nUQaY6HzQqSUfEOc2IDAH2lmjAYgto",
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
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <QueryProviders>
            <CartProvider>
              <WishlistProvider>
                <SmoothScroll>
                  {children}
                  <FloatingChatbot />
                  <Toaster richColors position="top-right" />
                </SmoothScroll>
              </WishlistProvider>
            </CartProvider>
          </QueryProviders>
        </ThemeProvider>
      </body>
    </html>
  );
}

