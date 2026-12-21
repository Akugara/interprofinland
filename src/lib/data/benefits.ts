export type MembershipBenefit = {
  title: string;
  description: string;
};

export type MembershipBenefitGroup = {
  category: string;
  benefits: MembershipBenefit[];
};

export const membershipBenefitGroups: MembershipBenefitGroup[] = [
  {
    category: "Professional Community and Networking Hub (Closed platform)",
    benefits: [
      {
        title: "Peer knowledge-sharing",
        description:
          "Exchange practical tips, industry trends, and firsthand insights on navigating professional life in Finland as an international.",
      },
      {
        title: "Real-time peer connection",
        description:
          "Unwind, share experiences, and build genuine professional and social relationships in a relaxed, member-driven space.",
      },
      {
        title: "Resource Library: Curated self-service tools",
        description:
          "Gain direct access to curated self-service tools, essential resources, Finnish language learning materials, job market toolkits, and other practical guides tailored to regulated professions.",
      },
    ],
  },
  {
    category: "Qualifications Recognition Support (Mentorship & Process Guidance)",
    benefits: [
      {
        title: "Degree Amplify Mentorship",
        description:
          "Be connected with an established international mentor who has already navigated the Finnish system and can guide you through your career journey.",
      },
      {
        title: "Practical recognition support",
        description:
          "Receive personalised information and step-by-step support as you work through the qualifications recognition process.",
      },
      {
        title: "Community peer-story live sessions",
        description:
          "Informal, board-facilitated live chats where community members share their real experiences navigating accreditation, what went smoothly, what challenges they faced, and what they wish they had known earlier.",
      },
    ],
  },
  {
    category: "Empowerment Group Training",
    benefits: [
      {
        title: "Purpose-Driven Career Building",
        description:
          "Participate in specialized, small-group training sessions organized exclusively for registered members on career building and the Finnish job market.",
      },
    ],
  },
  {
    category: "InterProfile Database",
    benefits: [
      {
        title: "Professional directory",
        description:
          "Full members and mentors can create professional profiles on our website highlighting their qualifications, expertise, or even freelancing services — increasing visibility and facilitating meaningful connections and collaborations with companies.",
      },
    ],
  },
];

// Flattened list, for pages that just need every benefit title/description
// without the category grouping (e.g. Get Involved).
export const membershipBenefits: MembershipBenefit[] =
  membershipBenefitGroups.flatMap((group) => group.benefits);
