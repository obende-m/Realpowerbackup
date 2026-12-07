/**
 * Installation photographs supplied by the company (enhanced copies in
 * /public/images/work, originals untouched in /images). Photos are not
 * attributed to named clients: the profile does not say which project
 * each one shows.
 */

export type PhotoCategory = "rooftop" | "power-room";

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  category: PhotoCategory;
  title: string;
};

const p = (
  file: string,
  width: number,
  height: number,
  category: PhotoCategory,
  title: string,
  alt: string,
): Photo => ({ src: `/images/work/${file}.jpg`, width, height, category, title, alt });

export const photos = {
  blueRoofSkyline: p("rooftop-blue-roof-skyline", 1280, 960, "rooftop", "Blue-roof array",
    "Rows of solar panels on a blue metal roof overlooking a hillside city skyline"),
  estateArray: p("rooftop-estate-array", 1280, 960, "rooftop", "Twelve-panel roof array",
    "Twelve monocrystalline solar panels mounted on a corrugated roof in a residential estate"),
  featureWall: p("felicity-dual-system-feature-wall", 960, 1280, "power-room", "Dual inverter and battery system",
    "Two hybrid inverters above two lithium battery cabinets with distribution boards on a yellow wall"),
  firmanPair: p("firman-hybrid-inverter-pair", 1920, 1440, "power-room", "Paired hybrid inverters",
    "Two grey hybrid inverters mounted side by side with neat cable trunking below"),
  firmanMarble: p("firman-hybrid-system-marble", 960, 1280, "power-room", "Hybrid inverters with battery bank",
    "Two hybrid inverters on a wall rail above two upright lithium battery cabinets"),
  firmanOffice: p("firman-office-battery-bank", 780, 1040, "power-room", "Office backup installation",
    "Hybrid inverters and a four-cabinet battery bank installed beside an office doorway"),
  felicityMarble: p("felicity-inverter-battery-marble", 775, 1280, "power-room", "Single inverter system",
    "Wall-mounted hybrid inverter with breaker box above a lithium battery on a marble floor"),
  stairwell: p("felicity-dual-inverter-stairwell", 960, 1280, "power-room", "Stairwell plant room",
    "Two tower inverters, two lithium batteries and monitoring panels installed beneath a staircase"),
  balcony: p("felicity-dual-inverter-balcony", 960, 1280, "power-room", "Balcony power station",
    "Two inverters and two battery cabinets installed on a covered balcony with labelled changeover switches"),
  batteryTower: p("felicity-inverter-battery-tower", 960, 1280, "power-room", "Inverter with battery tower",
    "Hybrid inverter and distribution boards above a floor-standing lithium battery"),
  wallBattery: p("felicity-wall-battery-system", 780, 1040, "power-room", "Wall-mounted battery system",
    "Compact inverter with a wall-mounted lithium battery and labelled isolator"),
  closeup: p("felicity-inverter-closeup", 945, 1280, "power-room", "Inverter with voltage monitor",
    "Close view of a hybrid inverter display above a lithium battery with a digital voltage meter"),
  chargeControllers: p("multi-inverter-charge-controller-room", 810, 1080, "power-room", "Multi-inverter plant room",
    "Two tower inverters, three charge controllers and two battery cabinets in a tiled plant room"),
  dualRoom: p("dual-inverter-battery-room", 960, 1280, "power-room", "Dual inverter room",
    "Two tower inverters above two lithium battery cabinets in a narrow plant room"),
  hallway: p("felicity-hallway-wall-system", 780, 1040, "power-room", "Hallway wall system",
    "Slim inverter, protection box and wall-mounted battery installed in a hallway"),
  boundaryWall: p("rooftop-array-boundary-wall", 810, 1080, "rooftop", "Long-run array",
    "A long run of solar panels mounted along a roof beside a boundary wall"),
  hillside: p("rooftop-blue-roof-hillside", 1080, 810, "rooftop", "Hillside roof array",
    "Solar panels on a blue roof with hillside housing in the background at dusk"),
  parapet: p("rooftop-parapet-array", 1040, 780, "rooftop", "Parapet roof array",
    "Solar panels installed on a flat roof beside a building parapet"),
  largeFlat: p("rooftop-large-flat-array", 1280, 960, "rooftop", "Large flat-roof array",
    "A large grid of solar panels covering a low-pitched roof"),
  redRoof: p("rooftop-red-roof-array", 780, 795, "rooftop", "Six-panel array",
    "Six solar panels in two rows on a terracotta metal roof surrounded by trees"),
  ridge: p("rooftop-ridge-array", 960, 1280, "rooftop", "Ridge-line array",
    "Two rows of solar panels following both sides of a roof ridge"),
  tiled: p("rooftop-tiled-roof-array", 992, 744, "rooftop", "Tiled roof array",
    "Solar panels fixed over a clay-tiled pitched roof"),
  courtyard: p("rooftop-courtyard-array", 992, 744, "rooftop", "Courtyard array",
    "Two long rows of solar panels on a roof above a residential courtyard"),
  courtyardWide: p("rooftop-courtyard-array-wide", 744, 992, "rooftop", "Courtyard array, side view",
    "Solar array of more than a dozen panels viewed along the roof towards the house"),
  stoneCoated: p("rooftop-stone-coated-roof", 992, 744, "rooftop", "Stone-coated roof array",
    "Seven solar panels in two rows on a stone-coated pitched roof"),
  longArray: p("rooftop-long-array", 780, 1040, "rooftop", "Twin-row roof array",
    "Two long rows of solar panels on either side of a roof valley"),
  teamInstalling: p("rooftop-team-fitting-panels", 1340, 768, "rooftop", "Installing roof panels",
    "Two technicians fixing solar panels in place on a tiled roof"),
  engineerOnArray: p("rooftop-engineer-on-roof-array", 864, 1152, "rooftop", "Engineer on a roof array",
    "An engineer standing at the top of a large pitched-roof solar array"),
} satisfies Record<string, Photo>;

/** Order used by the project gallery. */
export const galleryOrder: Photo[] = [
  photos.blueRoofSkyline,
  photos.featureWall,
  photos.estateArray,
  photos.firmanMarble,
  photos.hillside,
  photos.chargeControllers,
  photos.largeFlat,
  photos.felicityMarble,
  photos.redRoof,
  photos.firmanPair,
  photos.courtyard,
  photos.stairwell,
  photos.stoneCoated,
  photos.firmanOffice,
  photos.parapet,
  photos.balcony,
  photos.tiled,
  photos.batteryTower,
  photos.ridge,
  photos.closeup,
  photos.courtyardWide,
  photos.wallBattery,
  photos.boundaryWall,
  photos.dualRoom,
  photos.longArray,
  photos.hallway,
];

export const galleryCategories: { id: "all" | PhotoCategory; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "rooftop", label: "Rooftop solar arrays" },
  { id: "power-room", label: "Inverter & battery systems" },
];
