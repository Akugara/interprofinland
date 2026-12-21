import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { CONTACT, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE.fullName}.`,
};

const LAST_UPDATED = "September 2026";

const sections: {
  title: string;
  paragraphs?: string[];
  items?: string[];
}[] = [
  {
    title: "1. Data Controller",
    paragraphs: [
      `${SITE.fullName} ("InterProFinland", "we", "us") is a registered association (ry) in Finland (business ID / Y-tunnus: ${CONTACT.businessId}) and the controller of personal data processed through this website. Postal address: ${CONTACT.address}. Contact: ${CONTACT.email}.`,
    ],
  },
  {
    title: "2. Data We Collect and Why",
    items: [
      "Contact form: your name, email address and message — to reply to your enquiry (legal basis: your consent, GDPR Art. 6(1)(a)). We keep it for as long as needed to handle the enquiry, normally no longer than 12 months.",
      "Newsletter: your email address — to send you our newsletter (legal basis: your consent). We keep it until you unsubscribe or withdraw consent.",
      "Membership and mentor applications: the details you submit through our application forms — to process your application and administer membership or mentoring (legal basis: contract / steps prior to entering a membership, and our legitimate interest in running the association). Membership records are kept while you are a member and for a limited period afterwards as required by law.",
      "Cookie choice: a record of your cookie preference stored in your browser (strictly necessary; no personal data is sent to us).",
    ],
  },
  {
    title: "3. Cookies and Similar Technologies",
    paragraphs: [
      "This website uses only strictly necessary browser storage unless you opt in to more via the cookie banner. You can change your choice at any time using \"Cookie Settings\" in the footer. See our Cookie Policy for details.",
    ],
  },
  {
    title: "4. Recipients and Processors",
    paragraphs: [
      "We do not sell your personal data. We share it only with service providers that process it on our behalf: Web3Forms (delivery of contact form and newsletter sign-up messages to our inbox), JotForm (membership and mentor application forms), and our website hosting provider. These providers may process data outside the EU/EEA; where they do, they rely on safeguards such as the EU Standard Contractual Clauses. Please review their own privacy policies for details.",
    ],
  },
  {
    title: "5. Your Rights",
    paragraphs: [
      `Under the GDPR you have the right to access your data, have it corrected or erased, restrict or object to its processing, receive it in a portable format, and withdraw consent at any time (withdrawal does not affect processing done before). To exercise these rights, email ${CONTACT.email}. You also have the right to lodge a complaint with the Finnish Data Protection Ombudsman (tietosuoja.fi).`,
    ],
  },
  {
    title: "6. Security",
    paragraphs: [
      "We take reasonable technical and organisational measures to protect personal data against unauthorised access, loss or misuse, and limit access to the volunteers and staff who need it.",
    ],
  },
  {
    title: "7. Changes to This Policy",
    paragraphs: [
      "We may update this policy from time to time. The date of the latest revision is shown at the top of this page.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" />
      <section className="section-y bg-white">
        <div className="container-page max-w-3xl">
          <p className="mt-2 text-body text-gray-600">
            Last updated: {LAST_UPDATED}
          </p>

          <div className="mt-8 space-y-8">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="text-h3-lg font-semibold text-ink">
                  {section.title}
                </h2>
                {section.paragraphs?.map((text) => (
                  <p key={text} className="mt-3 text-body-lg text-gray-600">
                    {text}
                  </p>
                ))}
                {section.items && (
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-body-lg text-gray-600">
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
