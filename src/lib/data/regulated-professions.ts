export type RegulatedProfessionSector = {
  sector: string;
  examples: string;
};

// Straight from the client's own list of Finland's main regulated
// professions — not exhaustive; see the OPH link on the About page for the
// full official list.
export const regulatedProfessions: RegulatedProfessionSector[] = [
  {
    sector: "Healthcare",
    examples:
      "Doctors, psychologists, nurses, dentists, pharmacists, physiotherapists, occupational therapists, midwives",
  },
  {
    sector: "Social services",
    examples:
      "Social workers, social services professionals (sosionomi), certain social care professionals",
  },
  {
    sector: "Education",
    examples:
      "Early childhood education teachers, primary and secondary school teachers, special education teachers, guidance counsellors",
  },
  {
    sector: "Legal",
    examples:
      "Advocates (asianajaja), licensed legal counsel, certain other legal professions",
  },
  {
    sector: "Construction and engineering",
    examples:
      "Certain building designers, site managers, and construction supervision roles",
  },
  {
    sector: "Transport",
    examples:
      "Aircraft pilots, air traffic controllers, seafarers, professional drivers in regulated roles",
  },
  {
    sector: "Veterinary and animal health",
    examples: "Veterinarians and certain animal healthcare professionals",
  },
  {
    sector: "Security and emergency services",
    examples: "Security guards, certain rescue service professionals",
  },
  {
    sector: "Other specialised fields",
    examples:
      "Auditors, certain electrical professionals, chimney sweeps and other legally regulated occupations",
  },
];
