export type TeamMember = {
  name: string;
  role: string;
  bio?: string;
  photo?: string;
  linkedin?: string;
};

export const founder: TeamMember = {
  name: "Olivia Kumpula",
  role: "Founder & Chair",
  photo: "/images/team/olivia-kumpula.jpg",
  linkedin: "https://www.linkedin.com/in/oliviakumpula/",
};

// Elected board members, alongside the founder.
export const team: TeamMember[] = [
  {
    name: "Cristiana Levinthal",
    role: "Vice-chair",
    photo: "/images/team/cristiana-levinthal.jpg",
    linkedin: "https://www.linkedin.com/in/cristianalevinthal",
  },
  {
    name: "Henriika Ilkko",
    role: "Board Secretary",
    photo: "/images/team/henriika-ilkko.jpg",
    linkedin: "https://www.linkedin.com/in/henriika-i-272b301",
  },
  {
    name: "Temitope Popoola",
    role: "Finance & Sponsorships",
    photo: "/images/team/temitope-popoola.jpg",
    linkedin: "https://www.linkedin.com/in/popoola-temitope/",
  },
  {
    name: "Matthew Bowen",
    role: "Community & Engagement",
    photo: "/images/team/matthew-bowen.jpg",
    linkedin: "https://www.linkedin.com/in/matthew-j-bowen/",
  },
  {
    name: "Deeana Lehtinen",
    role: "Honorary Board Member, Career & Empowerment",
    photo: "/images/team/deeana-lehtinen.jpg",
    linkedin: "https://www.linkedin.com/in/deeanalehtinen-lifedesign/",
  },
];

// Regional chapter coordinators — not board members.
export const chapterCoordinators: TeamMember[] = [
  {
    name: "Chathuprabha Kasthuriarachchige",
    role: "Media Manager & Turku Chapter Coordinator",
    photo: "/images/team/chathuprabha-kasthuriarachchige.jpg",
    linkedin:
      "https://www.linkedin.com/in/chathuprabha-kasthuriarachchige-609277214",
  },
  {
    name: "Antony Jordan",
    role: "Tampere Chapter Coordinator",
    photo: "/images/team/antony-jordan.jpg",
    linkedin: "https://www.linkedin.com/in/antonyjordan/",
  },
];
