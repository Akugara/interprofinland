import type { LucideIcon } from "lucide-react";
import { Network, HeartHandshake, GraduationCap } from "lucide-react";

export type ProgramOverview = {
  slug: string;
  icon: LucideIcon;
  title: string;
  highlights: string[];
};

// "Programs built around your journey" — homepage preview (ProgramsOverview).
// Highlights are each offer's own bullets from the client's brief, kept verbatim
// (not re-summarized) so nothing gets lost in paraphrasing.
export const programsOverview: ProgramOverview[] = [
  {
    slug: "online-networking-community",
    icon: Network,
    title: "Online Networking Community",
    highlights: [
      "Stay connected with international professionals across Finland, join general discussions, connect with other professionals, and learn how to become an official member.",
      "Join our broad online network across our social media platforms to stay connected with international professionals across Finland and hear about upcoming events.",
    ],
  },
  {
    slug: "connect-and-thrive",
    icon: HeartHandshake,
    title: "Connect & Thrive: Your Hyvä Polku in Finland",
    highlights: [
      "Join our local meet-ups, peer activities, after-work hangouts, and social participation, designed to promote connection, overall wellness, and togetherness. Easily find a friend, a career buddy, or perfect your Finnish skills through our language buddy (Kielikaverit) peer support, and most importantly, expand your network.",
      "Interactive, in-person value-based workshops focused on professional development, Finnish job market insights, CV fine-tuning, and practical skills geared toward building a meaningful career path in Finland.",
      "Our yearly event Satakunta International People's Fair (SIPF) brings internationals and locals together to celebrate community, inclusion, and employment. Join us for inspiring workshops, networking, cultural performances, and awards recognizing individuals and companies making a positive impact in the region. Come along!",
    ],
  },
  {
    slug: "qualifications-recognition-webinars",
    icon: GraduationCap,
    title: "Qualifications Recognition Webinars",
    highlights: [
      "Welcome to our Qualifications Recognition webinars, hosted in collaboration with key recognition authorities such as the Finnish National Agency for Education (Opetushallitus, OPH) and the Finnish Supervisory Agency (Lupa- ja valvontavirasto, LVV) — get answers to your burning questions about regulated professions and recognition of previous qualifications.",
    ],
  },
];

export type PastProject = {
  slug: string;
  title: string;
  period?: string;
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
    slug: "mentoring-buddy-project",
    title: "Mentoring Buddy Project",
    description: [
      "This joint project with Turku University of Applied Sciences and International Working Women of Finland provided individual support and guidance to international people in Finland who are interested in furthering their education or getting extra credit to complete their degree recognition process in Finland.",
    ],
  },
  {
    slug: "degree-recognition-network",
    title: "Degree Recognition Network",
    description: [
      "Our Degree Recognition Network, in cooperation with Psychological Practitioners Finland ry, International Working Women of Finland, and Think Africa, enhanced understanding of the qualifications recognition process through collaborative effort, targeted surveys, and informative sessions facilitated by Finnish regulatory authorities. Through round table discussions with stakeholders, we aimed to optimize the effectiveness and accessibility of the qualifications recognition process, without undermining its integrity.",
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
  {
    slug: "satatalents-project",
    title: "Satatalents Project",
    description: [
      "Many international talents come to the Satakunta region for its excellent education, or for family or other related reasons. However, a good number of them struggle to find their place here, or even find employment in the career field they have been trained in, and end up leaving the region, taking their skills with them. In partnership with Talent Hub Robotics, coordinated by Prizztech Oy, this initiative piloted to promote the employment of the region's international experts in the region's companies — developing their working-life knowledge and job-search skills, promoting networking, and improving the internationality and productivity of companies by increasing diversity. The project had three focus areas: upskilling competence, improving employability, and ensuring the retention of talents in the region.",
    ],
  },
  {
    slug: "inclusive-workplaces-podcast",
    title: "Inclusive Workplaces Podcast Series",
    description: [
      "Our podcast series, in cooperation with and supported by Think Africa, International Working Women of Finland, Moniheli, the Väinö Tanner Foundation, and Jaksomedia, delved into the unfiltered journeys of employed immigrants in Finland and how they open doors for other immigrants towards more inclusive workplaces.",
    ],
  },
  {
    slug: "kokemuksia-kotoutumisesta-podcast",
    title: "Kokemuksia kotoutumisesta Podcast Series",
    description: [
      "In cooperation with and funded by KEHA-Keskus, this podcast series highlighted lived experiences, professional journeys, employment, language barriers, and perspectives that promote inclusion and diversity in Finland's workforce.",
    ],
  },
];
