import type { Metadata } from "next";
import { BookOpen, Check, Download } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { membershipBenefitGroups } from "@/lib/data/benefits";
import { pastProjects } from "@/lib/data/programs";
import { EXTERNAL_LINKS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Membership Benefits",
  description:
    "Everything included in an InterProFinland membership: community, qualifications recognition support, career training, and the InterProfile directory.",
};

const handbookHighlights = [
  "Comprehensive overview of Finland's qualification recognition system.",
  "Clear, structured, step-by-step process for getting previous qualifications recognized in Finland.",
  "Essential information explained clearly: key terminologies, competent authorities & regulated professions in Finland, and general requirements for recognition.",
  "In-depth guidance on the recognition processes in key labour sectors: Teaching & Early Childhood Education and Care, and Healthcare and Social Welfare Professions.",
  "Expert tips for a successful application.",
];

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        title="Membership Benefits"
        subtitle="Everything included when you join the InterProFinland community."
      />

      <section className="section-y bg-white">
        <div className="container-page space-y-14">
          {membershipBenefitGroups.map((group, gi) => (
            <RevealOnScroll key={group.category} delay={gi * 0.05}>
              <h2 className="text-h3-lg font-semibold text-ink">
                {group.category}
              </h2>
              <ul className="mt-6 grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2">
                {group.benefits.map((benefit) => (
                  <li key={benefit.title} className="flex gap-3">
                    <Check
                      className="mt-1 h-5 w-5 shrink-0 text-secondary"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-semibold text-ink">
                        {benefit.title}
                      </h3>
                      <p className="mt-1 text-body text-gray-600">
                        {benefit.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </RevealOnScroll>
          ))}
          <div className="text-center">
            <Button href={EXTERNAL_LINKS.membershipApplication} external size="lg">
              Apply for Membership
            </Button>
          </div>
        </div>
      </section>

      {/* Past Projects */}
      <section className="section-y border-t border-gray-100 bg-gray-50">
        <div className="container-page">
          <SectionHeading eyebrow="Our Track Record" title="Past Projects" />
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {pastProjects.map((project, i) => (
              <RevealOnScroll key={project.slug} delay={i * 0.08}>
                <Card hover={false} className="h-full">
                  {project.period && (
                    <p className="text-xs font-semibold uppercase tracking-widest text-secondary">
                      {project.period}
                    </p>
                  )}
                  <h3 className="mt-2 text-h3 font-semibold text-ink">
                    {project.title}
                  </h3>
                  {project.description.map((paragraph) => (
                    <p key={paragraph} className="mt-3 text-body text-gray-600">
                      {paragraph}
                    </p>
                  ))}
                </Card>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Handbook CTA */}
      <section className="relative overflow-hidden border-t border-gray-100 bg-white py-16 md:py-24">
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/[0.06] blur-3xl"
          aria-hidden="true"
        />
        <div className="container-page relative">
          <RevealOnScroll className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              <BookOpen className="h-7 w-7" strokeWidth={1.75} />
            </div>
            <h2 className="text-h2 font-bold tracking-tight text-ink">
              The Qualifications Recognition in Finland Handbook
            </h2>
            <p className="text-body-lg text-gray-600">
              Turn your previous qualifications into career opportunities in
              Finland! Finland&apos;s qualification recognition process can
              be overwhelming, but international professionals in Finland
              don&apos;t have to do it alone. InterProFinland&apos;s
              Qualifications Recognition in Finland Handbook is an essential
              guide to understanding the system, requirements, and
              step-by-step processes for getting previous qualifications
              recognized in Finland — free for every international
              professional, member or not. Don&apos;t let bureaucracy slow
              you down — get the knowledge you need to fast-track your
              career as an international professional in Finland!
            </p>
            <ul className="w-full max-w-xl space-y-3 text-left">
              {handbookHighlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check
                    className="mt-0.5 h-5 w-5 shrink-0 text-secondary"
                    strokeWidth={2.5}
                  />
                  <span className="text-body text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
            <Button
              href="/documents/qualifications-recognition-handbook.pdf"
              external
              size="lg"
            >
              <Download className="h-4 w-4" />
              Download the Handbook
            </Button>
          </RevealOnScroll>
        </div>
      </section>
    </>
  );
}
