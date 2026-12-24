import type { Metadata, Viewport } from "next";
import { Fanwood_Text } from "next/font/google";
import "./globals.css";
import { EnquiryProvider } from "./components/EnquiryContext";
import EnquiryDrawer from "./components/EnquiryDrawer";
import { LightboxProvider } from "./components/Lightbox";
import {
  PageTransitionProvider,
  PageTransitionShell,
} from "./components/PageTransition";
import SiteHeader from "./components/SiteHeader";
import { organizationJsonLd, seoConfig } from "./seo";

// Site font for all text, numbers and labels. Pelican can replace this later
// with next/font/local once the files are added to app/fonts.
const siteFont = Fanwood_Text({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const viewport: Viewport = {
  themeColor: seoConfig.themeColor,
};

export const metadata: Metadata = {
  metadataBase: new URL(seoConfig.canonicalBase),
  title: {
    default: seoConfig.defaultTitle,
    template: `%s | ${seoConfig.siteName}`,
  },
  description: seoConfig.defaultDescription,
  keywords: [...seoConfig.keywords],
  authors: [{ name: seoConfig.author }],
  creator: seoConfig.siteName,
  publisher: seoConfig.siteName,
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: seoConfig.locale,
    url: seoConfig.canonicalBase,
    siteName: seoConfig.siteName,
    title: seoConfig.defaultTitle,
    description: seoConfig.defaultDescription,
    images: [seoConfig.defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: seoConfig.defaultTitle,
    description: seoConfig.defaultDescription,
    images: [seoConfig.defaultOgImage.url],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-AU" className={`${siteFont.variable} h-full antialiased`}>
      <body className="min-h-full bg-paper text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd()),
          }}
        />
        <PageTransitionProvider>
          <EnquiryProvider>
            <LightboxProvider>
              <div className="pr-(--tab-width)">
                <SiteHeader />
                <PageTransitionShell>{children}</PageTransitionShell>
              </div>
              <EnquiryDrawer />
            </LightboxProvider>
          </EnquiryProvider>
        </PageTransitionProvider>
      </body>
    </html>
  );
}
