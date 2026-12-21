import type { Metadata } from "next";
import Link from "next/link";
import { CookieSettingsButton } from "@/components/shared/CookieConsent";
import { PageHero } from "@/components/layout/PageHero";
import { CONTACT, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `Cookie Policy for ${SITE.fullName}.`,
};

export default function CookiePolicyPage() {
  return (
    <>
      <PageHero title="Cookie Policy" />
      <section className="section-y bg-white">
        <div className="container-page max-w-3xl">
          <p className="text-body text-gray-600">
            Last updated: September 2026
          </p>

          <div className="mt-8 space-y-8">
            <div>
              <h2 className="text-h3-lg font-semibold text-ink">
                1. What Are Cookies
              </h2>
              <p className="mt-3 text-body-lg text-gray-600">
                Cookies and similar technologies (such as your browser&apos;s
                local storage) are small pieces of data stored on your device
                that help websites remember information about your visit.
              </p>
            </div>

            <div>
              <h2 className="text-h3-lg font-semibold text-ink">
                2. What We Use
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-body-lg text-gray-600">
                <li>
                  <strong className="text-ink">Strictly necessary</strong> —
                  we store your cookie choice (key{" "}
                  <code>ipf-cookie-consent</code>, in your browser&apos;s local
                  storage) so we don&apos;t ask you again. This needs no
                  consent and is never sent to us.
                </li>
                <li>
                  <strong className="text-ink">Analytics</strong> — off by
                  default and only ever loaded if you choose &ldquo;Accept
                  all&rdquo; or enable it under Customize. We do not
                  currently run any analytics tools.
                </li>
              </ul>
              <p className="mt-3 text-body-lg text-gray-600">
                The magazine issues and videos on this site are hosted by us,
                so viewing them does not set third-party cookies.
              </p>
            </div>

            <div>
              <h2 className="text-h3-lg font-semibold text-ink">
                3. Managing Your Choice
              </h2>
              <p className="mt-3 text-body-lg text-gray-600">
                You can accept, reject or customize non-essential cookies in
                the banner shown on your first visit. To review or withdraw
                your choice at any time, use{" "}
                <CookieSettingsButton className="focus-ring text-secondary underline underline-offset-2" />
                . You can also delete cookies and site data through your
                browser settings.
              </p>
            </div>

            <div>
              <h2 className="text-h3-lg font-semibold text-ink">
                4. Contact
              </h2>
              <p className="mt-3 text-body-lg text-gray-600">
                Questions about this policy can be directed to{" "}
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="focus-ring text-secondary underline underline-offset-2"
                >
                  {CONTACT.email}
                </a>
                . See also our{" "}
                <Link
                  href="/privacy-policy"
                  className="focus-ring text-secondary underline underline-offset-2"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
