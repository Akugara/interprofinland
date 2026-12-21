import type { LucideIcon } from "lucide-react";
import { Network, HeartHandshake, GraduationCap } from "lucide-react";

export type ProgramOverview = {
  slug: string;
  icon: LucideIcon;
  title: string;
  summary: string;
};

// "Programs built around your journey" — homepage preview (ProgramsOverview).
export const programsOverview: ProgramOverview[] = [
  {
    slug: "online-networking-community",
    icon: Network,
    title: "Online Networking Community",
    summary:
      "Join our broad online network across social media platforms to stay connected with international professionals across Finland and hear about upcoming events.",
  },
  {
    slug: "connect-and-thrive",
    icon: HeartHandshake,
    title: "Connect & Thrive: Your Hyvä Polku in Finland",
    summary:
      "Local meet-ups, after-work hangouts, language buddy (Kielikaverit) support, and in-person career workshops — plus our yearly Satakunta International People's Fair.",
  },
  {
    slug: "qualifications-recognition-webinars",
    icon: GraduationCap,
    title: "Qualifications Recognition Webinars",
    summary:
      "Webinars hosted with the Finnish National Agency for Education (OPH) and the Finnish Supervisory Agency (LVV), answering your questions on regulated professions and recognition of qualifications.",
  },
];

export type PastProject = {
  slug: string;
  title: string;
  period: string;
  description: string[];
};

export const pastProjects: PastProject[] = [
  {
    slug: "stronger-communities",
    title: "Stronger Communities",
    period: "1.10.2024 – 28.2.2026",
    description: [
      "Building stronger, more inclusive communities across the Kankaanpää, Jämijärvi, Merikarvia, Karvia, Pomarkku, and Siikainen municipalities through community-building events, networking sessions, career information, CV workshops, entrepreneurship training, mentoring, and social integration activities.",
    ],
  },
  {
    slug: "interproaktiv",
    title: "InterProAKTIV",
    period: "December 2025 – December 2026",
    description: [
      "InterProAKTIV adapted Spain's VES model — which combines health and employability support — for Finland. Funded through the European Network of Innovation for Inclusion (ENII), the project ran activities that addressed immigrants' wellbeing and employability together, reflecting the close link between good health and finding work.",
    ],
  },
];
