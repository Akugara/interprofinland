import type { Metadata } from "next";
import { Target, Eye, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { values } from "@/lib/data/values";
import { team, founder, chapterCoordinators } from "@/lib/data/team";
import { TeamAvatar } from "@/components/ui/TeamAvatar";
import { LinkedinIcon } from "@/components/icons/SocialIcons";
import { regulatedProfessions } from "@/lib/data/regulated-professions";
import { challengeAreas, howWeHelp, whatWeDoNotDo } from "@/lib/data/challenges";
import { HelpCircle, ShieldOff } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the team behind InterProFinland and learn about our mission, vision, values, and founding story.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Us" />

      {/* Our Story */}
      <section className="section-y bg-white">
        <div className="container-page mx-auto max-w-3xl text-center">
          <RevealOnScroll>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-secondary">
              Changing the Narrative
            </p>
            <h2 className="text-h2 md:text-h2-lg font-bold tracking-tight text-ink">
              Our Story
            </h2>
            <p className="mt-5 text-left text-body-lg text-gray-600">
              When our founder, Olivia Kumpula, moved to Finland, she spent
              the first few years trying to find her place in her new home
              country. Through her expat blog and YouTube channel, &lsquo;My
              Finland Story&rsquo;, she documented her life and experiences
              in Finland and shared tips for integrating into Finland&apos;s
              society and culture. She also started an interactive club on
              Clubhouse called &lsquo;The Finns and Foreigners Club&rsquo;.
            </p>
            <p className="mt-4 text-left text-body-lg text-gray-600">
              Through connections made in the club, she realized that almost
              all international professionals encounter similar challenges
              which hinder them from utilizing their skills and transitioning
              into the Finnish workforce. Although a number of resources are
              available, many internationals still have trouble locating
              these resources and applying them to their personal situations.
              In 2021, Olivia assembled a team of professionals and
              International Professionals Finland ry was established.
            </p>
            <a
              href="https://www.oliviakumpula.com"
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:text-primary"
            >
              Read more at oliviakumpula.com <ArrowUpRight className="h-4 w-4" />
            </a>
          </RevealOnScroll>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="section-y bg-white">
        <div className="container-page mx-auto max-w-3xl text-center">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="Our Community"
              title="Who Is InterProFinland For?"
            />
            <p className="mt-5 text-left text-body-lg text-gray-600">
              InterProFinland is for all international professionals living
              in Finland, especially those whose professions are regulated
              in Finland. The professionals aim to:
            </p>
            <ol className="mt-4 list-decimal space-y-1 pl-5 text-left text-body-lg text-gray-600">
              <li>access information and get support about the recognition of their foreign degrees,</li>
              <li>develop their professional networks, and</li>
              <li>build careers matching their expertise in Finland.</li>
            </ol>
          </RevealOnScroll>

          <RevealOnScroll delay={0.1} className="mt-12 text-left">
            <h3 className="text-h3 font-semibold text-ink">
              Main regulated professions in Finland
            </h3>
            <div className="mt-6 overflow-x-auto rounded-card border border-gray-100">
              <table className="w-full min-w-[480px] text-left text-body text-gray-600">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50">
                    <th className="px-5 py-3 font-semibold text-ink">
                      Sector
                    </th>
                    <th className="px-5 py-3 font-semibold text-ink">
                      Examples
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {regulatedProfessions.map((row) => (
                    <tr key={row.sector} className="border-b border-gray-100 last:border-0">
                      <td className="px-5 py-3 font-medium text-ink">
                        {row.sector}
                      </td>
                      <td className="px-5 py-3">{row.examples}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-gray-500">
              For a full list of the regulated professions in Finland and
              their competent authorities, visit the website of the{" "}
              <a
                href="https://www.oph.fi/en"
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring font-medium text-secondary underline underline-offset-2 hover:text-primary"
              >
                Finnish National Agency for Education (OPH)
              </a>
              .
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-y bg-gray-50">
        <div className="container-page grid grid-cols-1 gap-6 md:grid-cols-2">
          <RevealOnScroll>
            <Card className="h-full">
              <div className="flex h-12 w-12 items-center justify-center rounded-btn bg-primary/10 text-primary">
                <Target className="h-6 w-6" strokeWidth={1.75} />
              </div>
              <h2 className="mt-5 text-h3-lg font-semibold text-ink">
                Our Mission
              </h2>
              <p className="mt-3 text-body-lg text-gray-600">
                Providing a support network and tailored guidance to help
                international professionals in Finland overcome barriers,
                utilize their skills, and build meaningful careers.
              </p>
            </Card>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <Card className="h-full">
              <div className="flex h-12 w-12 items-center justify-center rounded-btn bg-secondary/10 text-secondary">
                <Eye className="h-6 w-6" strokeWidth={1.75} />
              </div>
              <h2 className="mt-5 text-h3-lg font-semibold text-ink">
                Our Vision
              </h2>
              <p className="mt-3 text-body-lg text-gray-600">
                An inclusive Finland with a balanced workforce that thrives
                on both local and international expertise.
              </p>
            </Card>
          </RevealOnScroll>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-y bg-white">
        <div className="container-page">
          <SectionHeading eyebrow="What We Stand For" title="Our Values" />
          <div className="mt-14 flex snap-x gap-6 overflow-x-auto pb-4 lg:grid lg:grid-cols-5 lg:overflow-visible">
            {values.map((value, i) => (
              <RevealOnScroll key={value.title} delay={i * 0.06} className="w-64 shrink-0 snap-start lg:w-auto">
                <Card hover={false} className="h-full">
                  <p className="text-sm font-semibold text-secondary">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 text-h3 font-semibold text-ink">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-body text-gray-600">
                    {value.description}
                  </p>
                </Card>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="section-y bg-gray-50">
        <div className="container-page mx-auto max-w-3xl text-center">
          <RevealOnScroll>
            <SectionHeading title="What We Do" />
            <p className="mt-5 text-body-lg text-gray-600">
              We support international professionals in Finland, particularly
              those in regulated professions, in overcoming the practical
              barriers to working in their field. Through curated resources,
              workshops, networking, and one-to-one peer mentorship, we help
              newcomers navigate qualifications recognition and build careers
              that match their expertise.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={0.1} className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-secondary">
                In English
              </p>
              <div className="overflow-hidden rounded-card">
                <video
                  controls
                  preload="none"
                  playsInline
                  className="aspect-video w-full bg-primary"
                  aria-label="About InterProFinland in 60 seconds, English"
                >
                  <source src="/assets/videos/about-us-en.mp4" type="video/mp4" />
                  Your browser does not support embedded video.
                </video>
              </div>
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-secondary">
                In Finnish
              </p>
              <div className="overflow-hidden rounded-card">
                <video
                  controls
                  preload="none"
                  playsInline
                  className="aspect-video w-full bg-primary"
                  aria-label="About InterProFinland in 60 seconds, Finnish subtitles"
                >
                  <source src="/assets/videos/about-us-fi.mp4" type="video/mp4" />
                  Your browser does not support embedded video.
                </video>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Challenges & How We Help */}
      <section className="section-y bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="The Barriers We See"
            title="Challenges International Professionals Face"
          />
          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {challengeAreas.map((area, i) => (
              <RevealOnScroll key={area.aim} delay={i * 0.08}>
                <Card hover={false} className="h-full">
                  <p className="text-sm font-semibold text-secondary">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 text-h3 font-semibold text-ink">
                    {area.aim}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {area.challenges.map((c) => (
                      <li key={c.label}>
                        <p className="text-sm font-semibold text-ink">
                          {c.label}
                        </p>
                        <p className="mt-0.5 text-sm text-gray-600">
                          {c.description}
                        </p>
                      </li>
                    ))}
                  </ul>
                </Card>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* How We Help */}
      <section className="section-y bg-gray-50">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our Approach"
            title="How InterProFinland Helps"
            description="To address these challenges, we focus on two main priorities:"
          />
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {howWeHelp.map((item, i) => (
              <RevealOnScroll key={item.title} delay={i * 0.1}>
                <Card className="h-full">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-btn bg-primary/10 text-primary">
                      <HelpCircle className="h-6 w-6" strokeWidth={1.75} />
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
                        item.access === "Free for everyone"
                          ? "bg-accent-green/10 text-accent-green"
                          : "bg-primary/10 text-primary"
                      }`}
                    >
                      {item.access}
                    </span>
                  </div>
                  <h3 className="mt-5 text-h3-lg font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-body-lg text-gray-600">
                    {item.description}
                  </p>
                  <p className="mt-4 text-sm text-gray-500">
                    {item.services.join(", ")}
                  </p>
                </Card>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* What We Deliberately Do Not Do */}
      <section className="section-y bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="Just As Important"
            title="What We Deliberately Do Not Do"
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {whatWeDoNotDo.map((item, i) => (
              <RevealOnScroll key={item.title} delay={i * 0.06}>
                <Card hover={false} className="h-full">
                  <div className="flex h-12 w-12 items-center justify-center rounded-btn bg-accent-red/10 text-accent-red">
                    <ShieldOff className="h-6 w-6" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-5 text-h3 font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-body text-gray-600">
                    {item.description}
                  </p>
                </Card>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="section-y bg-gray-50">
        <div className="container-page">
          <SectionHeading
            eyebrow="The People Behind It"
            title="Meet Our Team"
            description="We are made up of an amazing team of staff, interns and volunteers, working either backstage or upfront to help bring the association's vision to light. You are welcome to join the team."
          />
          <p className="mx-auto mt-14 max-w-3xl text-sm font-semibold uppercase tracking-widest text-secondary">
            Board Members
          </p>
          <RevealOnScroll delay={0.05} className="mx-auto mt-4 max-w-3xl">
            <Card className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
              <TeamAvatar member={founder} className="h-28 w-28" sizes="112px" />
              <div className="flex-1">
                <h3 className="text-h3-lg font-semibold text-ink">
                  {founder.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-secondary">
                  {founder.role}
                </p>
              </div>
              {founder.linkedin && (
                <a
                  href={founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${founder.name} on LinkedIn`}
                  className="focus-ring flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-white"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
              )}
            </Card>
          </RevealOnScroll>

          <div className="mx-auto mt-6 grid max-w-3xl grid-cols-1 gap-6 lg:grid-cols-2">
            {team.map((member, i) => (
              <RevealOnScroll key={member.name} delay={0.1 + i * 0.05}>
                <Card className="flex h-full flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
                  <TeamAvatar member={member} className="h-24 w-24" sizes="96px" />
                  <div className="flex-1">
                    <h3 className="text-h3 font-semibold text-ink">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-secondary">
                      {member.role}
                    </p>
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on LinkedIn`}
                        className="focus-ring mt-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-white"
                      >
                        <LinkedinIcon className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </Card>
              </RevealOnScroll>
            ))}
          </div>

          <p className="mx-auto mt-14 max-w-3xl text-sm font-semibold uppercase tracking-widest text-secondary">
            Chapter Coordinators
          </p>
          <div className="mx-auto mt-4 grid max-w-3xl grid-cols-1 gap-6 lg:grid-cols-2">
            {chapterCoordinators.map((member, i) => (
              <RevealOnScroll key={member.name} delay={0.1 + i * 0.05}>
                <Card className="flex h-full flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
                  <TeamAvatar member={member} className="h-24 w-24" sizes="96px" />
                  <div className="flex-1">
                    <h3 className="text-h3 font-semibold text-ink">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-secondary">
                      {member.role}
                    </p>
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on LinkedIn`}
                        className="focus-ring mt-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-white"
                      >
                        <LinkedinIcon className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </Card>
              </RevealOnScroll>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Button href="/get-involved" size="lg">
              Join the Team
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
