/**
 * Project record, taken from the company profile. Roles are stated exactly
 * as the profile states them: where Real Power worked through another firm
 * or as a subcontractor, that is kept.
 */

export type ProjectSector = "government" | "international" | "education" | "private" | "community";

export type Project = {
  id: string;
  client: string;
  clientShort?: string;
  scope: string;
  location: string;
  sector: ProjectSector;
  systems: string[];
  /** Exact delivery relationship, shown when not a direct engagement. */
  role?: string;
  highlight?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "fmle-secretariat",
    client: "Federal Ministry of Labour and Employment",
    clientShort: "Ministry of Labour",
    scope: "Design and installation of a 20kVA solar power system at the Federal Secretariat.",
    location: "Federal Secretariat, Abuja",
    sector: "government",
    systems: ["Solar power", "20kVA"],
    highlight: "20kVA",
    featured: true,
  },
  {
    id: "fmle-skills-centres",
    client: "Federal Ministry of Labour and Employment",
    clientShort: "Ministry of Labour",
    scope: "Design and installation of 5kVA solar systems powering the Ministry's Skills Acquisition Centres.",
    location: "Six geopolitical zones of Nigeria",
    sector: "government",
    systems: ["Solar power", "5kVA"],
    highlight: "6 zones",
    featured: true,
  },
  {
    id: "tcn",
    client: "Transmission Company of Nigeria (TCN)",
    clientShort: "TCN",
    scope: "Installation of 5kVA solar power systems for ten regional offices, powering mini data centres.",
    location: "Ten regional offices nationwide",
    sector: "government",
    systems: ["Solar power", "5kVA", "Data centres"],
    role: "Through CEA Professional Services Limited",
    highlight: "10 offices",
    featured: true,
  },
  {
    id: "rea-enugu",
    client: "Rural Electrification Agency (REA)",
    clientShort: "REA",
    scope: "Design and installation of twenty 10kW solar mini-grids and street lighting in communities.",
    location: "Communities across Enugu State",
    sector: "community",
    systems: ["Solar mini-grids", "10kW", "Street lighting"],
    role: "Subcontractor",
    highlight: "20 mini-grids",
    featured: true,
  },
  {
    id: "unocha",
    client: "United Nations Office for the Coordination of Humanitarian Affairs (UNOCHA)",
    clientShort: "UNOCHA",
    scope: "Supply and maintenance of inverter systems and batteries.",
    location: "Mississippi Street, Maitama, Abuja",
    sector: "international",
    systems: ["Inverter systems", "Batteries", "Maintenance"],
    featured: true,
  },
  {
    id: "nurhi",
    client: "Nigeria Urban Reproductive Health Initiative (NURHI)",
    clientShort: "NURHI",
    scope: "Solar and inverter power solutions for a programme sponsored by Johns Hopkins University.",
    location: "Multiple locations nationwide",
    sector: "international",
    systems: ["Solar power", "Inverter systems"],
    highlight: "8+ years",
    featured: true,
  },
  {
    id: "ccsi",
    client: "Centre for Communication and Social Impact (CCSI)",
    clientShort: "CCSI",
    scope: "Provision of solar and inverter solutions.",
    location: "Jabi, Abuja",
    sector: "international",
    systems: ["Solar power", "Inverter systems"],
  },
  {
    id: "schools",
    client: "NAPO International School and WINS International School",
    scope: "Provision of solar power supply systems for school campuses.",
    location: "Maitama, Abuja and Enugu",
    sector: "education",
    systems: ["Solar power"],
  },
  {
    id: "asokoro-residence",
    client: "Private residences and office",
    scope: "Provision of 70kVA and 40kVA inverter backup systems for residences and an office.",
    location: "Asokoro, Abuja",
    sector: "private",
    systems: ["Inverter backup", "70kVA", "40kVA"],
    highlight: "70kVA",
  },
  {
    id: "enugu-streetlights",
    client: "Community street lighting",
    scope: "Provision of a 20kVA solar mini-grid supplying power to street lights in ten communities.",
    location: "Enugu State",
    sector: "community",
    systems: ["Solar mini-grid", "20kVA", "Street lighting"],
    highlight: "10 communities",
  },
];

export const projectSectors: { id: "all" | ProjectSector; label: string }[] = [
  { id: "all", label: "All projects" },
  { id: "government", label: "Government" },
  { id: "international", label: "International & development" },
  { id: "community", label: "Mini-grids & street lighting" },
  { id: "education", label: "Education" },
  { id: "private", label: "Private clients" },
];

export const sectorLabel: Record<ProjectSector, string> = {
  government: "Government",
  international: "International & development",
  education: "Education",
  private: "Private client",
  community: "Mini-grid & street lighting",
};

export const clientSectors = [
  { label: "Government institutions", icon: "landmark" },
  { label: "International organisations", icon: "globe" },
  { label: "Financial institutions", icon: "banknote" },
  { label: "Hospitals & healthcare", icon: "hospital" },
  { label: "Educational institutions", icon: "graduation-cap" },
  { label: "Religious organisations", icon: "church" },
  { label: "Agricultural establishments", icon: "sprout" },
  { label: "Corporate organisations", icon: "building-2" },
  { label: "Residential homeowners", icon: "house" },
] as const;
