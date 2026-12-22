export type ChallengeArea = {
  aim: string;
  challenges: { label: string; description: string }[];
};

export const challengeAreas: ChallengeArea[] = [
  {
    aim: "Access information and get support about the recognition of their foreign degrees",
    challenges: [
      {
        label: "Lack of centralized guidance",
        description:
          "There is no single, clear source explaining how to get regulated professions recognized in Finland.",
      },
      {
        label: "Limited English-language support",
        description:
          "Essential instructions and personalized guidance are often unavailable in English.",
      },
      {
        label: "Information overload",
        description:
          "Guidance is scattered across multiple agencies, making it hard for newcomers to filter what applies to their specific situation.",
      },
      {
        label: "Newcomer overwhelm",
        description:
          "Navigating unfamiliar requirements upon arriving in Finland leaves many professionals feeling stressed and unsure where to start.",
      },
    ],
  },
  {
    aim: "Develop their professional networks",
    challenges: [
      {
        label: "Lack of field-specific platforms",
        description:
          "Few spaces offer focused networking and mentorship with professionals already established in the same regulated field.",
      },
      {
        label: "Missing lived-experience mentorship",
        description:
          "Newcomers lack one-on-one access to peers who have gone through the exact same recognition process, successfully integrated, and built their own career paths in Finland.",
      },
      {
        label: "Overreliance on Finnish-only pairing",
        description:
          "Traditional mentorship programs mainly pair newcomers with native Finns. While valuable, Finnish mentors rarely have firsthand experience of what the relocation and credential recognition processes actually feel like, or require in practice, from a migrant's perspective.",
      },
    ],
  },
  {
    aim: "Build careers matching their expertise in Finland",
    challenges: [
      {
        label: "Widespread underemployment",
        description:
          "Many skilled migrants in Finland remain unemployed, underemployed, or working completely outside their areas of expertise.",
      },
      {
        label: "Bureaucratic bottlenecks",
        description:
          "Complex, slow procedures around recognizing foreign studies frequently leave qualified professionals stalled in their careers.",
      },
      {
        label: "Distrust of foreign qualifications",
        description:
          "Employers often view degrees and experience earned outside Finland as lower quality or less relevant.",
      },
      {
        label: "Invisible work history",
        description:
          "Because Finnish employers lack connections to international workplaces and cannot easily verify past roles abroad, a newcomer's prior experience is often overlooked or erased, forcing them to start from scratch.",
      },
    ],
  },
];

export const howWeHelp = [
  {
    title: "Access to information and process mastery",
    description:
      "Supporting professionals in finding the necessary information for foreign degree recognition, understanding official requirements, and confidently managing the recognition and application processes.",
    access: "Free for everyone",
    services: [
      "Access to information",
      "Process mastery",
      "Online Networking Community",
      "Connect & Thrive: Your Hyvä Polku in Finland",
      "Qualifications Recognition Webinars",
    ],
  },
  {
    title: "Focused peer support and career guidance",
    description:
      "Providing targeted networking, peer mentorship, and support to help professionals build careers that match their expertise in Finland.",
    access: "Registered members",
    services: [
      "Peer knowledge-sharing",
      "Real-time peer connection",
      "Resource Library",
      "Degree Amplify Mentorship",
      "Practical recognition support",
      "Community peer-story live sessions",
      "Purpose-Driven Career Building",
      "Professional directory",
    ],
  },
];

export const whatWeDoNotDo = [
  {
    title: "Not a recruitment firm",
    description:
      "Our focus is equipping you with the network, visibility, and local insights to pursue opportunities matching your expertise — think career enablement, not recruitment or job placement.",
  },
  {
    title: "No official credential decisions",
    description:
      "We do not grant degree recognition or replace official Finnish authorities (such as OPH or LVV); we help you understand and navigate their processes.",
  },
  {
    title: "Politically independent",
    description:
      "We are not affiliated with any political party or movement. While we stand firmly for equal opportunity and inclusion in working life, we are strictly non-political and do not engage in political campaigning or party lobbying. We focus our energy on practical career support, mentorship, and constructive collaboration.",
  },
  {
    title: "Religiously independent",
    description:
      "We are a non-religious organization that respects and welcomes members of all faiths and worldviews equally.",
  },
];
