import Link from "next/link";
import { ArrowRight, Building2, PackageCheck, Palette, Users } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { PlaceholderArt } from "@/components/marketing/placeholder-art";
import { Button } from "@/components/ui/button";

const solutions = [
  {
    icon: Users,
    title: "Dedicated Account Management",
    description: "A single point of contact managing sourcing, approvals, and delivery across your organisation.",
  },
  {
    icon: Palette,
    title: "Custom Branding & Packaging",
    description: "Logo placement, bespoke packaging, and monogramming across our full catalogue.",
  },
  {
    icon: PackageCheck,
    title: "Volume Fulfilment",
    description: "From 50 to 50,000 units — reliable production capacity with transparent tier pricing.",
  },
  {
    icon: Building2,
    title: "Multi-Site Delivery",
    description: "Coordinated logistics across branches, sites, and regional offices in one requisition.",
  },
];

export function CorporateSolutions() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
      <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
        <Reveal>
          <PlaceholderArt
            palette="onyx"
            monogram="Solutions"
            className="aspect-square w-full rounded-4xl shadow-luxury"
          />
        </Reveal>

        <div>
          <p className="text-sm font-medium tracking-widest text-gold uppercase">Corporate Solutions</p>
          <h2 className="text-section-title mt-3 font-heading">
            Built for procurement, not impulse buying
          </h2>
          <p className="text-body-lg mt-5 text-muted-foreground">
            Every solution is designed around how enterprises actually
            purchase — approvals, budgets, and delivery windows included.
          </p>

          <RevealGroup className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {solutions.map((s) => (
              <RevealItem key={s.title}>
                <s.icon className="size-5 text-gold" strokeWidth={1.5} />
                <h3 className="mt-3 font-medium">{s.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.description}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          <Button
            asChild
            size="lg"
            className="mt-10 h-12 rounded-full bg-primary px-7 text-primary-foreground hover:bg-gold hover:text-black"
          >
            <Link href="/solutions">
              Explore Corporate Solutions <ArrowRight className="ms-1 size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
