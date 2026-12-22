import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { TeamAvatar } from "@/components/ui/TeamAvatar";
import { LinkedinIcon } from "@/components/icons/SocialIcons";
import { founder, team, chapterCoordinators } from "@/lib/data/team";

export function TeamPreview() {
  const people = [founder, ...team, ...chapterCoordinators];
  return (
    <section className="section-y bg-gray-50">
      <div className="container-page">
        <SectionHeading
          eyebrow="The People Behind It"
          title="Meet Our Team"
          description="InterProFinland is about people. Get to know the volunteers and professionals who make it happen."
        />
        <ul className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
          {people.map((person, i) => (
            <li key={person.name}>
              <RevealOnScroll delay={(i % 4) * 0.05} className="flex flex-col items-center text-center">
                <TeamAvatar member={person} className="h-28 w-28" sizes="112px" />
                <p className="mt-3 text-sm font-semibold text-ink">{person.name}</p>
                <p className="text-xs text-gray-600">{person.role}</p>
                {person.linkedin && (
                  <a
                    href={person.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${person.name} on LinkedIn`}
                    className="focus-ring mt-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-white"
                  >
                    <LinkedinIcon className="h-4 w-4" />
                  </a>
                )}
              </RevealOnScroll>
            </li>
          ))}
        </ul>
        <div className="mt-12 text-center">
          <Link
            href="/about"
            className="focus-ring inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:text-primary"
          >
            More about us <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
