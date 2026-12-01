import Footer from "@/components/sections/footer";
import { Metadata } from "next";
import { applyPageOg } from "@/lib/site-metadata";
import { OpenCookieSettingsButton } from "@/components/consent/OpenCookieSettingsButton";

export const metadata: Metadata = applyPageOg("/cookie-policy", {
  title: "Cookie Policy | Softree Technology",
  description:
    "Learn how Softree Technology uses cookies and similar technologies, and how you can manage or withdraw your consent.",
  keywords: [
    "Cookie Policy",
    "Softree Technology Cookies",
    "cookie consent",
    "analytics cookies",
  ],
  alternates: {
    canonical: "https://www.softreetechnology.com/cookie-policy",
  },
}, "Softree Technology Cookie Policy");

export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen bg-[#F5F6FA] text-[#333333]">
      <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-10 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#E31E24]">
            Legal &amp; Privacy
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0A0F3C] sm:text-4xl">
            Cookie Policy
          </h1>
          <p className="mt-3 text-sm text-[#333333]/75">
            Policy Version 1.0
          </p>

          <div className="mt-8 space-y-8 text-sm sm:text-base leading-relaxed text-[#333333]">
            <section>
              <h2 className="text-xl font-semibold text-[#0A0F3C]">
                1. What Are Cookies?
              </h2>
              <p className="mt-2">
                Cookies and similar browser storage technologies (such as{" "}
                <code>localStorage</code>) are small pieces of data stored on your device
                when you visit a website. They help websites function reliably and remember
                your preferences.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0A0F3C]">
                2. Why Softree Technology Uses Cookies
              </h2>
              <p className="mt-2">
                We use browser storage and cookies to remember your cookie consent
                preferences and, where you have granted consent, to understand how visitors
                interact with our website so we can improve performance and content.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0A0F3C]">
                3. Categories of Cookies &amp; Storage We Use
              </h2>
              <div className="mt-4 space-y-4">
                <div className="rounded-xl border border-gray-200 bg-[#F5F6FA] p-4">
                  <h3 className="font-semibold text-[#0A0F3C]">
                    Strictly Necessary (Always Active)
                  </h3>
                  <p className="mt-1 text-sm text-[#333333]/85">
                    Essential for core website operation and for storing your cookie consent
                    choice (<code>softree_cookie_consent_v1</code> in{" "}
                    <code>localStorage</code> and <code>softree_cookie_consent</code>{" "}
                    cookie). These cannot be disabled.
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-4">
                  <h3 className="font-semibold text-[#0A0F3C]">
                    Analytics (Requires Your Consent)
                  </h3>
                  <p className="mt-1 text-sm text-[#333333]/85">
                    When you consent to Analytics, we use Google Analytics 4 and Google Tag
                    Manager to measure page views and navigation patterns. When rejected or
                    withdrawn, Google Consent Mode v2 sets{" "}
                    <code>analytics_storage</code> to <code>denied</code>.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#0A0F3C]">
                4. Managing or Withdrawing Your Consent
              </h2>
              <p className="mt-2">
                You can change or withdraw your cookie consent at any time using the
                &ldquo;Cookie Settings&rdquo; badge on the website or by clicking the
                button below:
              </p>
              <div className="mt-4">
                <OpenCookieSettingsButton />
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
