import {
  Bank,
  BatteryCharging,
  BatteryFull,
  Briefcase,
  Buildings,
  Church,
  ClipboardText,
  ClockCounterClockwise,
  Compass,
  Cpu,
  Drop,
  Gauge,
  Globe,
  GraduationCap,
  Handshake,
  HardDrives,
  Hospital,
  House,
  Lamp,
  Lightbulb,
  Lightning,
  Medal,
  Money,
  Plant,
  Plugs,
  Pulse,
  Scales,
  SealCheck,
  ShieldCheck,
  Snowflake,
  SolarPanel,
  Stack,
  Sun,
  Target,
  UsersThree,
  Wrench,
} from "@phosphor-icons/react/ssr";

/** Solid (filled) icons used for services, sectors, values and credentials. */
const icons = {
  activity: Pulse,
  award: Medal,
  "badge-check": SealCheck,
  banknote: Money,
  battery: BatteryFull,
  "battery-charging": BatteryCharging,
  briefcase: Briefcase,
  "building-2": Buildings,
  cable: Plugs,
  church: Church,
  "clipboard-check": ClipboardText,
  compass: Compass,
  cpu: Cpu,
  droplets: Drop,
  gauge: Gauge,
  globe: Globe,
  "graduation-cap": GraduationCap,
  handshake: Handshake,
  history: ClockCounterClockwise,
  hospital: Hospital,
  house: House,
  lamp: Lamp,
  landmark: Bank,
  layers: Stack,
  lightbulb: Lightbulb,
  "panel-top": SolarPanel,
  "plug-zap": Lightning,
  refrigerator: Snowflake,
  scale: Scales,
  server: HardDrives,
  "shield-check": ShieldCheck,
  sprout: Plant,
  sun: Sun,
  target: Target,
  users: UsersThree,
  wrench: Wrench,
} as const;

export type AnyIconName = keyof typeof icons;

export function Icon({
  name,
  className,
  weight = "fill",
}: {
  name: AnyIconName;
  className?: string;
  /** "duotone"/"regular" give the lighter outline look used in the services grid. */
  weight?: "fill" | "regular" | "bold" | "duotone";
}) {
  const Cmp = icons[name];
  return <Cmp aria-hidden="true" weight={weight} className={className} />;
}
