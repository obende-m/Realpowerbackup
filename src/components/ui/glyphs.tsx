/**
 * Solid content icons (contact details, ticks, quotes) in the same filled style as
 * the main icon set. Interface controls (arrows, close, play) stay as line icons.
 */
import {
  CheckCircle as PhCheckCircle,
  Check as PhCheck,
  Envelope,
  Handshake as PhHandshake,
  MapPin as PhMapPin,
  Phone as PhPhone,
  Quotes,
  SealCheck,
  WarningCircle,
} from "@phosphor-icons/react/ssr";

type GlyphProps = { className?: string; strokeWidth?: number; "aria-hidden"?: boolean | "true" | "false" };

const make = (Cmp: typeof PhPhone, weight: "fill" | "bold" = "fill") =>
  function Glyph({ className }: GlyphProps) {
    return <Cmp aria-hidden="true" weight={weight} className={className} />;
  };

export const Phone = make(PhPhone);
export const Mail = make(Envelope);
export const MapPin = make(PhMapPin);
export const Check = make(PhCheck, "bold");
export const CheckCircle2 = make(PhCheckCircle);
export const AlertCircle = make(WarningCircle);
export const BadgeCheck = make(SealCheck);
export const Quote = make(Quotes);
export const Handshake = make(PhHandshake);
