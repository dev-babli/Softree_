import type { CSSProperties } from "react";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ErrorReporter from "@/components/ErrorReporter";
import NavigationProgressBar from "@/components/NavigationProgressBar";
import Script from "next/script";
import { PostHogProvider } from "@/components/PostHogProvider";
import { PostHogPageView } from "@/components/PostHogPageView";
import GoogleAnalytics from "@/components/sections/google-analytics";
import { ConsentProvider } from "@/components/consent/ConsentContext";
import { CookieConsentBanner } from "@/components/consent/CookieConsentBanner";
import CalendlyBookingManager from "@/components/calendly/CalendlyBookingManager";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";
import { DisableDraftMode } from "@/components/sanity/DisableDraftMode";
import { SanityLiveServer } from "@/components/sanity/SanityLiveServer";
import { fetchDesignTokens } from "@/lib/fetch-design-tokens";
import { resolveDesignTokenCssVars } from "@/lib/design-tokens";
import {
  DEFAULT_OG_IMAGE,
  ogImages,
  SITE_URL,
  twitterImages,
} from "@/lib/site-metadata";
import ChatbotWidget from "@/components/chatbot/ChatbotWidget";

// Self-hosted via next/font — removes the render-blocking Google Fonts @import that
// previously cost ~900ms FCP/LCP on every route. Exposes --font-inter for globals.css.
const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Softree Technology | AI, Power Platform & Web Development",
    template: "%s | Softree Technology",
  },
  description:
    "Softree Technology delivers enterprise AI, Power Platform, SharePoint, and modern web development solutions. Trusted by companies across the US, UK, and India.",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Softree Technology",
    images: ogImages(DEFAULT_OG_IMAGE),
  },
  twitter: {
    card: "summary_large_image",
    site: "@softreetech",
    images: twitterImages(DEFAULT_OG_IMAGE),
  },
  verification: {
    google: "CQu6WuCUmQXjNOdwvXN7jlimfC8ztWgq9WTTLMNNLQ0",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isEnabled: isDraftMode } = await draftMode();
  // Skip Sanity round-trips in local dev unless draft/presentation mode is on.
  const designTokens =
    process.env.NODE_ENV === "development" && !isDraftMode
      ? null
      : await fetchDesignTokens();
  const designTokenVars = resolveDesignTokenCssVars(designTokens) as CSSProperties;

  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth" className={inter.variable} style={designTokenVars}>
      <head>
        {/* Resource Hints for Third-Party CDNs & Trackers */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://us.i.posthog.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://us.i.posthog.com" />
        <link rel="preconnect" href="https://cdn.sanity.io" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://cdn.sanity.io" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />

        <meta
          name="google-site-verification"
          content="CQu6WuCUmQXjNOdwvXN7jlimfC8ztWgq9WTTLMNNLQ0"
        />
        {/* ✅ Structured Data — Organization + WebSite */}
        <Script
          id="ld-json"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://www.softreetechnology.com/#organization",
                  name: "Softree Technology",
                  legalName: "Softree Technology Pvt. Ltd.",
                  alternateName: ["Softree"],
                  url: "https://www.softreetechnology.com",
                  logo: {
                    "@type": "ImageObject",
                    url: "https://www.softreetechnology.com/logo/Softree-Technology-Final-Logo.png",
                  },
                  description:
                    "Softree Technology is an enterprise software development company specializing in AI, Power Platform, SharePoint, and modern web development.",
                  foundingDate: "2018",
                  sameAs: [
                    "https://www.linkedin.com/company/softree-technology-pvt-ltd/",
                    "https://x.com/softreetechnology",
                    "https://www.facebook.com/softreetechnology",
                    "https://www.instagram.com/softreetechnology/",
                  ],
                  contactPoint: {
                    "@type": "ContactPoint",
                    contactType: "customer service",
                    email: "hello@softreetechnology.com",
                    availableLanguage: "English",
                  },
                },
                {
                  "@type": "WebSite",
                  "@id": "https://www.softreetechnology.com/#website",
                  url: "https://www.softreetechnology.com",
                  name: "Softree Technology",
                  alternateName: ["Softree"],
                  publisher: { "@id": "https://www.softreetechnology.com/#organization" }
                },
              ],
            }),
          }}
        />
      </head>

      <body className="antialiased bg-[#141414] text-white">
        {/* ✅ Google Consent Mode v2 Defaults (must run before GTM & GA4) */}
        <Script
          id="google-consent-default"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){window.dataLayer.push(arguments);}
              window.gtag = window.gtag || gtag;
              gtag('consent', 'default', {
                analytics_storage: 'denied',
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied',
                wait_for_update: 500
              });
              try {
                var saved = window.localStorage.getItem('softree_cookie_consent_v1');
                if (saved) {
                  var parsed = JSON.parse(saved);
                  if (parsed) {
                    var marketingGranted = parsed.marketing === true ? 'granted' : 'denied';
                    gtag('consent', 'update', {
                      analytics_storage: parsed.analytics === true ? 'granted' : 'denied',
                      ad_storage: marketingGranted,
                      ad_user_data: marketingGranted,
                      ad_personalization: marketingGranted
                    });
                  }
                }
              } catch (e) {}
            `,
          }}
        />
        {/* ✅ Google Tag Manager - lazyOnload prevents blocking hydration & FCP */}
        <Script
          id="gtm"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];
              w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
              var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
              j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;
              f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-KDMTPWS8');
            `,
          }}
        />
        {/* ✅ GTM NoScript (Immediate child of <body>) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KDMTPWS8"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        <GoogleAnalytics />

        <ConsentProvider>
          <PostHogProvider>
            <PostHogPageView />

            {/* Optional dev-only browser loggers (enabled strictly when requested) */}
            {process.env.NODE_ENV !== "production" && process.env.NEXT_PUBLIC_ENABLE_DEV_LOGS === "true" ? (
              <>
                {/* Browser log script */}
                <Script
                  id="orchids-browser-logs"
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts/orchids-browser-logs.js"
                  strategy="lazyOnload"
                  data-orchids-project-id="f9231059-3647-4f7a-ab8a-965fcb6abfb0"
                />

                {/* Route messenger */}
                <Script
                  id="route-messenger"
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts/route-messenger.js"
                  strategy="lazyOnload"
                  data-target-origin="https://www.softreetechnology.com"
                  data-message-type="ROUTE_CHANGE"
                  data-include-search-params="false"
                  data-only-in-iframe="true"
                  data-debug="false"
                  data-custom-data='{"appName":"Softree","version":"1.0.0"}'
                />
              </>
            ) : null}

            {/* Global navigation progress bar */}
            {/* <NavigationProgressBar /> */}

            {/* Global error reporter */}
            <ErrorReporter />

            {children}

            <CookieConsentBanner />
            <CalendlyBookingManager />

            {/* Softree AI Chatbot Widget */}
            {/* <ChatbotWidget /> */}

            {/* Vercel Speed Insights – Core Web Vitals RUM */}
            <SpeedInsights />

            {/* Sanity Visual Editing bridge (required for Presentation tool) */}
            {isDraftMode ? <VisualEditing /> : null}
            {isDraftMode ? <DisableDraftMode /> : null}
            {/* Live SSE is expensive in local dev; only enable with draft mode. */}
            {process.env.NODE_ENV === "production" || isDraftMode ? (
              <SanityLiveServer />
            ) : null}
          </PostHogProvider>
        </ConsentProvider>
      </body>
    </html>
  );
}
