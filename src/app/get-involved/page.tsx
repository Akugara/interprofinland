import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { EXTERNAL_LINKS } from "@/lib/constants";
import { pathways } from "@/lib/data/get-involved";
import { membershipBenefits } from "@/lib/data/benefits";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "Become a member, mentor, volunteer, or partner with InterProFinland — or join our 1,000+ member community.",
};

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        title="Get Involved"
        subtitle="There are many ways to be part of the InterProFinland community."
      />

      <section className="bg-white pt-16 md:pt-20">
        <div className="container-page mx-auto max-w-3xl">
          <RevealOnScroll className="overflow-hidden rounded-card">
            <Image
              src="/images/get-involved/cv-workshop.jpg"
              alt="InterProFinland members at a CV and job search workshop"
              width={1600}
              height={900}
              className="aspect-[16/9] w-full object-cover"
              sizes="(min-width: 768px) 768px, 100vw"
            />
          </RevealOnScroll>
          <p className="mt-3 text-center text-sm text-gray-500">
            One of our career workshops, helping members with job search and CVs.
          </p>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-page space-y-8">
          {pathways.map((pathway, i) => {
            const Icon = pathway.icon;
            return (
              <RevealOnScroll key={pathway.title} delay={i * 0.05}>
                <Card
                  hover={false}
                  className="flex flex-col gap-6 md:flex-row md:items-center"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-7 w-7" strokeWidth={1.75} />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-h3-lg font-semibold text-ink">
                      {pathway.title}
                    </h2>
                    <p className="mt-2 text-body-lg text-gray-600">
                      {pathway.description}
                    </p>
                    {pathway.benefits && (
                      <p className="mt-3 text-sm font-medium text-secondary">
                        <a href="#membership-benefits" className="focus-ring hover:text-primary">
                          See all {pathway.benefits.length} member benefits ↓
                        </a>
                      </p>
                    )}
                  </div>
                  <div className="shrink-0">
                    <Button
                      href={pathway.cta.href}
                      external={pathway.cta.external}
                    >
                      {pathway.cta.label}
                    </Button>
                  </div>
                </Card>
              </RevealOnScroll>
            );
          })}
        </div>
      </section>

      <section id="membership-benefits" className="section-y scroll-mt-24 bg-gray-50">
        <div className="container-page">
          <SectionHeading
            eyebrow="Membership"
            title="InterProFinland Membership Benefits"
          />
          <ul className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-x-10 gap-y-2 md:grid-cols-2">
            {membershipBenefits.map((benefit, i) => (
              <li key={benefit.title}>
                <RevealOnScroll delay={(i % 2) * 0.05} className="flex gap-3 border-b border-ink/10 py-6">
                  <Check
                    className="mt-1 h-5 w-5 shrink-0 text-secondary"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-h3 font-semibold text-ink">
                      {benefit.title}
                    </h3>
                    <p className="mt-1 text-body text-gray-600">
                      {benefit.description}
                    </p>
                  </div>
                </RevealOnScroll>
              </li>
            ))}
          </ul>
          <div className="mt-12 text-center">
            <Button href={EXTERNAL_LINKS.membershipApplication} external size="lg">
              Apply for Membership
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
