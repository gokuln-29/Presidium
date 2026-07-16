import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { BadgeCheck, Clock, HandCoins, ShieldCheck } from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Verified Enterprise Vendor",
    description: "Compliant procurement documentation, trade licensing & insurance on file.",
  },
  {
    icon: HandCoins,
    title: "Transparent Tier Pricing",
    description: "Published MOQ and volume pricing — no negotiation required for standard orders.",
  },
  {
    icon: Clock,
    title: "On-Time, Every Time",
    description: "Production timelines communicated upfront and tracked to delivery.",
  },
  {
    icon: BadgeCheck,
    title: "Quality Guaranteed",
    description: "Every SKU sampled and approved before it enters the catalogue.",
  },
];

export function Benefits() {
  return (
    <section className="border-y border-border py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="max-w-xl">
          <p className="text-sm font-medium tracking-widest text-gold uppercase">Why Presidium</p>
          <h2 className="text-section-title mt-3 font-heading">
            Confidence for procurement teams
          </h2>
        </Reveal>

        <RevealGroup className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <RevealItem key={b.title}>
              <div className="flex size-12 items-center justify-center rounded-2xl border border-gold/30 bg-accent">
                <b.icon className="size-5 text-gold" strokeWidth={1.5} />
              </div>
              <h3 className="mt-5 font-medium">{b.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{b.description}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
