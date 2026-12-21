export type Partner = {
  name: string;
  logo?: string;
};

// Real partner network & logos pulled from interprofinland.fi.
export const partners: Partner[] = [
  { name: "SAMK", logo: "/logos/partners/samk.png" },
  { name: "JCI Pori", logo: "/logos/partners/jci-pori.jpg" },
  { name: "Satarekry", logo: "/logos/partners/satarekry.png" },
  { name: "PoriES", logo: "/logos/partners/pories.png" },
  { name: "Seasons", logo: "/logos/partners/seasons.png" },
  {
    name: "International House Pori",
    logo: "/logos/partners/international-house-pori.png",
  },
  { name: "AMA — Arktiset Maahanmuuttajat", logo: "/logos/partners/ama.png" },
  { name: "Prizztech", logo: "/logos/partners/prizztech.png" },
  { name: "Jeslor Oy", logo: "/logos/partners/jeslor.png" },
];

// Networks & accreditation bodies InterProFinland is a member of.
// width/height are each logo's native pixel size, so a shared display
// height (set in PartnersMarquee) scales every logo to the same visual size
// instead of stretching them into identical boxes.
export const networkMemberships = [
  { name: "ENII", logo: "/logos/networks/enii.png", width: 300, height: 78 },
  { name: "EURES", logo: "/logos/networks/eures.png", width: 286, height: 316 },
  { name: "Moniheli", logo: "/logos/networks/moniheli.png", width: 267, height: 189 },
];
