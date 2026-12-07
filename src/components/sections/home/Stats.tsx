import { Counter } from "@/components/motion/Counter";
import { Reveal } from "@/components/motion/Reveal";
import { company } from "@/content/site";

const stats = [
  {
    to: company.yearsExperience,
    suffix: "+",
    label: "Years of experience",
    note: "In solar engineering and electrical installations.",
  },
  {
    to: company.systemsDelivered,
    suffix: "+",
    label: "Systems designed & installed",
    note: "Solar energy systems designed, installed and maintained.",
  },
  {
    to: company.founded,
    static: true,
    suffix: "",
    label: "Established",
    note: `Founded as ${company.formerName}.`,
  },
];

export function Stats() {
  return (
    <section aria-labelledby="stats-title" className="relative overflow-hidden bg-forest-900 text-white">
      <SunArcs />
      <div className="wrap relative py-20 sm:py-24">
        <Reveal className="flex flex-col justify-between gap-4 border-b border-white/12 pb-10 md:flex-row md:items-end">
          <h2 id="stats-title" className="max-w-xl text-[clamp(2rem,3.2vw,2.8rem)] font-bold leading-[1.02] tracking-[-0.03em]">
            A track record built one installation at a time.
          </h2>
          <p className="max-w-sm text-[0.95rem] text-white/70">
            Trusted by homes, businesses, government institutions and international organisations across Nigeria.
          </p>
        </Reveal>
        <dl className="grid divide-white/12 sm:grid-cols-3 sm:divide-x">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="border-b border-white/12 py-10 sm:border-b-0 sm:px-8 sm:first:pl-0 sm:last:pr-0">
              <dt className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-leaf-300">{s.label}</dt>
              <dd className="mt-4">
                <span className="font-display block text-[clamp(3.6rem,7vw,6.2rem)] font-bold leading-none tracking-[-0.035em]">
                  {"static" in s ? s.to : <Counter to={s.to} suffix={s.suffix} />}
                </span>
                <span className="mt-4 block max-w-[18rem] text-[0.95rem] text-white/70">{s.note}</span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Faint arcs echoing the crescent of the logo's sun emblem. */
function SunArcs() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 600"
      className="pointer-events-none absolute -right-40 -top-40 size-[640px] text-leaf-500/15 sm:-right-24"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="300" cy="300" r="290" strokeWidth="1" />
      <circle cx="300" cy="300" r="230" strokeWidth="1" />
      <path d="M470 120 A 240 240 0 1 0 470 480" strokeWidth="26" strokeLinecap="round" className="text-leaf-500/10" stroke="currentColor" />
      {Array.from({ length: 24 }).map((_, i) => {
        const a = (i / 24) * Math.PI * 2;
        const x1 = 300 + Math.cos(a) * 292;
        const y1 = 300 + Math.sin(a) * 292;
        const x2 = 300 + Math.cos(a) * 318;
        const y2 = 300 + Math.sin(a) * 318;
        return <line key={i} x1={x1.toFixed(1)} y1={y1.toFixed(1)} x2={x2.toFixed(1)} y2={y2.toFixed(1)} strokeWidth="2" />;
      })}
    </svg>
  );
}
