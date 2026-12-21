export type MagazineIssue = {
  issueNumber: string;
  title: string;
  publishDate: string;
  cover: string;
  href: string;
};

// Self-hosted Heyzine flip-book exports (see public/magazine/issue-N/), so the
// issues keep working without a Heyzine subscription or third-party requests.
// Titles and dates are read directly off each issue's own cover art — the
// site itself doesn't label them, so nothing here is guessed.
export const magazineIssues: MagazineIssue[] = [
  {
    issueNumber: "Issue 1",
    title: "Welcome to Finland",
    publishDate: "July 2023",
    cover: "/images/magazine/issue-1-jul-2023.jpg",
    href: "/magazine/issue-1/index.html",
  },
  {
    issueNumber: "Issue 2",
    title: "Entrepreneurship: A Pathway for International Professionals in Finland",
    publishDate: "June 2024",
    cover: "/images/magazine/issue-2-jun-2024.jpg",
    href: "/magazine/issue-2/index.html",
  },
  {
    issueNumber: "Issue 3",
    title: "Immigrant Experiences, Cultural Adaptation, and the Nuanced Realities of Inclusion",
    publishDate: "March 2025",
    cover: "/images/magazine/issue-3-mar-2025.jpg",
    href: "/magazine/issue-3/index.html",
  },
];
