import type { Metadata } from "next";
import { Archivo, Pacifico } from "next/font/google";
import "./globals.css";
import { AnalyticsScripts } from "@/components/analytics-scripts";
import { CookieConsentBanner } from "@/components/cookie-consent-banner";

// One family for everything; width axis gives headings and numbers their own voice.
const archivo = Archivo({
  variable: "--font-sans",
  axes: ["wdth"],
  subsets: ["latin"],
  display: "swap",
});

const pacifico = Pacifico({
  variable: "--font-logo",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Webthism — Websites & WhatsApp Automation for Coaching Institutes",
  description: "More admissions, fewer unpaid fees, less time on the phone. Webthism builds your coaching institute's website, answers admission enquiries on WhatsApp 24x7 and sends fee reminders to parents for you.",
  keywords: ["coaching institute website", "coaching centre website design", "tuition centre website India", "whatsapp automation for coaching", "fee reminder whatsapp", "coaching institute admissions", "parent portal for coaching"],
  authors: [{ name: "Webthism Team" }],
  openGraph: {
    title: "Webthism — Websites & WhatsApp Automation for Coaching Institutes",
    description: "Your institute's website, a 24x7 WhatsApp admission assistant and automatic fee reminders to parents — so you can focus on teaching.",
    url: "https://webthism.com",
    siteName: "Webthism",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Webthism — Websites for Coaching Institutes",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Webthism — Websites for Coaching Institutes",
    description: "Website + 24x7 WhatsApp admission assistant + automatic fee reminders for coaching institutes in India.",
    images: ["/og-image.png"],
    creator: "@webthism",
  },
  metadataBase: new URL("https://webthism.com"),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${pacifico.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          id="name-polyfill"
          dangerouslySetInnerHTML={{
            __html: `(function() {
              if (typeof window !== 'undefined' && !window.__name) {
                window.__name = (target, value) => {
                  try {
                    return Object.defineProperty(target, "name", { value, configurable: true });
                  } catch (e) {
                    return target;
                  }
                };
              }
            })();`
          }}
        />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.google-analytics.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        {children}
        {/* Loads GA/Apollo only after cookie consent is accepted */}
        <AnalyticsScripts />
        <CookieConsentBanner />
      </body>
    </html>
  );
}
