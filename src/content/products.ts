import type { Photo } from "./gallery";
import { photos } from "./gallery";
import type { IconName } from "./services";

/**
 * Equipment categories the company supplies and installs. No brands,
 * models, specifications, warranties or prices are listed: none have been
 * supplied. Photographs show equipment from the company's own installations.
 */
export type ProductCategory = {
  id: string;
  title: string;
  description: string;
  uses: string[];
  icon: IconName;
  photo?: Photo;
  enquiry: string;
};

export const productCategories: ProductCategory[] = [
  {
    id: "solar-panels",
    title: "Solar panels",
    description:
      "Monocrystalline modules mounted on metal, tiled and stone-coated roofs, laid out for the best yield the site allows.",
    uses: ["Homes and estates", "Offices and institutions", "Mini-grids"],
    icon: "panel-top",
    photo: photos.hillside,
    enquiry: "Residential Solar",
  },
  {
    id: "solar-inverters",
    title: "Solar & hybrid inverters",
    description:
      "Hybrid inverters that combine solar, battery and grid supply, installed singly or in parallel for larger loads.",
    uses: ["Whole-home backup", "Commercial premises", "Parallel systems"],
    icon: "cpu",
    photo: photos.firmanMarble,
    enquiry: "Inverter and Backup Systems",
  },
  {
    id: "lithium-batteries",
    title: "Lithium batteries",
    description:
      "Floor-standing and wall-mounted lithium storage that delivers long cycle life in a compact footprint.",
    uses: ["Solar storage", "Inverter backup", "Space-limited rooms"],
    icon: "battery-charging",
    photo: photos.felicityMarble,
    enquiry: "Inverter and Backup Systems",
  },
  {
    id: "charge-controllers",
    title: "Charge controllers",
    description: "Controllers that manage how solar arrays charge battery banks, protecting batteries and maximising harvest.",
    uses: ["Off-grid systems", "Battery protection", "System expansion"],
    icon: "gauge",
    photo: photos.chargeControllers,
    enquiry: "Commercial Solar",
  },
  {
    id: "deep-cycle-batteries",
    title: "Deep-cycle batteries",
    description: "Batteries built for repeated deep discharge in inverter and solar systems, supplied and maintained.",
    uses: ["Inverter backup", "Solar storage", "Replacement banks"],
    icon: "battery",
    enquiry: "Inverter and Backup Systems",
  },
  {
    id: "ups-systems",
    title: "UPS systems",
    description: "Online and offline UPS units for equipment that must never see an interruption or a voltage spike.",
    uses: ["Server and data rooms", "Medical equipment", "Office workstations"],
    icon: "server",
    enquiry: "UPS Systems",
  },
  {
    id: "avr",
    title: "Automatic Voltage Regulators",
    description: "AVRs that hold supply voltage steady and protect appliances from surges and low-voltage damage.",
    uses: ["Homes", "Offices", "Workshops"],
    icon: "activity",
    enquiry: "Electrical Installations",
  },
  {
    id: "street-lighting",
    title: "Solar street lighting equipment",
    description: "Self-contained solar street lights and mini-grid-fed lighting for roads, estates and communities.",
    uses: ["Estates and campuses", "Community roads", "Security lighting"],
    icon: "lamp",
    enquiry: "Solar Street Lighting",
  },
];
