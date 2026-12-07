import type { Photo } from "./gallery";
import { photos } from "./gallery";

export type IconName =
  | "sun"
  | "battery-charging"
  | "lamp"
  | "droplets"
  | "server"
  | "plug-zap"
  | "compass"
  | "gauge"
  | "refrigerator"
  | "wrench"
  | "cable"
  | "shield-check"
  | "clipboard-check"
  | "panel-top"
  | "cpu"
  | "battery"
  | "activity";

export type ServiceItem = {
  title: string;
  description: string;
  icon: IconName;
};

export type ServiceCategory = {
  id: "renewable-energy" | "power-backup" | "electrical" | "consultancy";
  /** Icon for the service area as a whole. */
  icon: IconName;
  title: string;
  summary: string;
  intro: string;
  benefits: string[];
  photo?: Photo;
  enquiry: string;
  items: ServiceItem[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "renewable-energy",
    icon: "sun",
    title: "Renewable Energy Solutions",
    summary: "Solar power systems designed, supplied, installed and maintained for every scale of building.",
    intro:
      "Every system starts with your load, your roof and your budget. We size the panels, inverters and storage to match how you actually use power, then install and maintain them so they keep performing.",
    benefits: [
      "Systems sized to your real energy demand",
      "Lower fuel and grid costs over the life of the system",
      "Design, supply, installation and aftercare from one team",
    ],
    photo: photos.estateArray,
    enquiry: "Residential Solar",
    items: [
      {
        title: "Solar power system design",
        description: "Load assessment and system sizing for homes, offices, institutions and industrial sites.",
        icon: "compass",
      },
      {
        title: "Solar panel supply and installation",
        description: "Roof and structure-mounted arrays on metal, tiled and stone-coated roofs, wired and commissioned.",
        icon: "panel-top",
      },
      {
        title: "Solar street lighting",
        description: "Standalone solar street lights for estates, communities, campuses and access roads.",
        icon: "lamp",
      },
      {
        title: "Solar-powered boreholes",
        description: "Solar pumping systems that deliver water without generator runtime or fuel costs.",
        icon: "droplets",
      },
      {
        title: "Solar refrigerators and freezers",
        description: "Solar-powered cold storage for homes, clinics, shops and agricultural produce.",
        icon: "refrigerator",
      },
      {
        title: "Solar system maintenance and repair",
        description: "Inspection, fault-finding and repair to keep existing solar installations performing.",
        icon: "wrench",
      },
    ],
  },
  {
    id: "power-backup",
    icon: "battery-charging",
    title: "Power Backup Systems",
    summary: "Inverter, UPS and battery systems that keep critical loads running through every outage.",
    intro:
      "When the grid drops, your power should not. We design inverter and UPS systems around the equipment you cannot afford to lose, from a family home to a server room, and keep them maintained.",
    benefits: [
      "Seamless changeover for homes and offices",
      "Clean, protected power for sensitive equipment",
      "Scheduled maintenance and repair support",
    ],
    photo: photos.featureWall,
    enquiry: "Inverter and Backup Systems",
    items: [
      {
        title: "Inverter systems",
        description: "Hybrid and standalone inverter systems for residential, commercial and institutional buildings.",
        icon: "battery-charging",
      },
      {
        title: "Online UPS systems",
        description: "Double-conversion UPS for data rooms, medical equipment and other loads that need zero interruption.",
        icon: "server",
      },
      {
        title: "Offline UPS systems",
        description: "Cost-effective standby UPS protection for workstations and office equipment.",
        icon: "shield-check",
      },
      {
        title: "Battery systems",
        description: "Lithium and deep-cycle battery banks sized for the backup time you need.",
        icon: "battery",
      },
      {
        title: "Installation, maintenance and repair",
        description: "Professional installation, routine servicing and repair of power backup equipment.",
        icon: "wrench",
      },
    ],
  },
  {
    id: "electrical",
    icon: "plug-zap",
    title: "Electrical Systems",
    summary: "Batteries, voltage regulation and building wiring installed to a safe, professional standard.",
    intro:
      "A power system is only as reliable as the wiring and protection around it. Our electrical work covers the supply, installation and maintenance that keeps buildings safe and equipment protected.",
    benefits: [
      "Safe, well-labelled installations",
      "Protection for appliances against unstable supply",
      "Maintenance that extends equipment life",
    ],
    photo: photos.closeup,
    enquiry: "Electrical Installations",
    items: [
      {
        title: "Deep-cycle batteries",
        description: "Supply, installation and maintenance of deep-cycle batteries for backup and solar storage.",
        icon: "battery",
      },
      {
        title: "Automatic Voltage Regulators",
        description: "AVR supply and installation to protect appliances and equipment from voltage swings.",
        icon: "activity",
      },
      {
        title: "Electrical wiring",
        description: "Wiring for new builds, extensions and system upgrades, finished neatly and safely.",
        icon: "cable",
      },
      {
        title: "Building electrical installations",
        description: "Complete electrical installations for residential, commercial and institutional buildings.",
        icon: "plug-zap",
      },
      {
        title: "Electrical system maintenance",
        description: "Inspection and maintenance of building electrical systems and protective devices.",
        icon: "wrench",
      },
    ],
  },
  {
    id: "consultancy",
    icon: "compass",
    title: "Consultancy Services",
    summary: "Independent energy advice, audits and project supervision from experienced engineers.",
    intro:
      "Before you invest, know what you need. Our consultancy work gives property owners, organisations and fellow solar companies clear technical answers and someone to supervise the work through to completion.",
    benefits: [
      "Decisions based on measured energy use",
      "Feasibility before capital is committed",
      "Experienced supervision through delivery",
    ],
    photo: photos.chargeControllers,
    enquiry: "Consultancy",
    items: [
      {
        title: "Renewable energy consultancy",
        description: "Advice on the right mix of solar, storage and backup for your site and budget.",
        icon: "sun",
      },
      {
        title: "Energy audits and assessments",
        description: "Measured review of how a building uses power and where energy is being wasted.",
        icon: "gauge",
      },
      {
        title: "Solar system design and feasibility studies",
        description: "Technical and financial feasibility for proposed solar projects, with system designs.",
        icon: "compass",
      },
      {
        title: "Technical advisory services",
        description: "Engineering support for organisations and as technical partners to other solar companies.",
        icon: "cpu",
      },
      {
        title: "Project management and supervision",
        description: "Planning, coordination and on-site supervision of energy projects through completion.",
        icon: "clipboard-check",
      },
    ],
  },
];

/** The eight principal services shown on the homepage. */
export type HomeService = {
  title: string;
  description: string;
  href: string;
  icon: IconName;
};

export const homeServices: HomeService[] = [
  {
    title: "Solar Power Systems",
    description: "Designed around your load, installed on your roof, maintained for the long run.",
    href: "/services#renewable-energy",
    icon: "sun",
  },
  {
    title: "Inverter & Power Backup",
    description: "Hybrid inverters and battery banks that carry your home or office through outages.",
    href: "/services#power-backup",
    icon: "battery-charging",
  },
  {
    title: "Solar Street Lighting",
    description: "Standalone solar lighting for estates, campuses, roads and rural communities.",
    href: "/services#renewable-energy",
    icon: "lamp",
  },
  {
    title: "Solar-Powered Boreholes",
    description: "Water pumping driven by the sun, without generator runtime or fuel.",
    href: "/services#renewable-energy",
    icon: "droplets",
  },
  {
    title: "UPS Systems",
    description: "Online and offline UPS protection for data rooms and sensitive equipment.",
    href: "/services#power-backup",
    icon: "server",
  },
  {
    title: "Electrical Installations",
    description: "Building wiring, AVRs and protection, installed safely and labelled clearly.",
    href: "/services#electrical",
    icon: "plug-zap",
  },
  {
    title: "Renewable Energy Consultancy",
    description: "Feasibility, system design and project supervision from experienced engineers.",
    href: "/services#consultancy",
    icon: "compass",
  },
  {
    title: "Energy Audits & Assessments",
    description: "A measured view of how your building uses power and where it is lost.",
    href: "/services#consultancy",
    icon: "gauge",
  },
];
