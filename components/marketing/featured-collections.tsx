import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { PlaceholderArt } from "@/components/marketing/placeholder-art";
import { Gift, Sparkles, Trophy } from "lucide-react";

const collections = [
  {
    title: "The Executive Collection",
    description: "Leadership gifting for board members, clients & milestone moments.",
    href: "/products?collection=executive",
    palette: "onyx" as const,
    icon: Trophy,
  },
  {
    title: "Welcome Kit Collection",
    description: "Onboarding sets designed to make day one feel considered.",
    href: "/products?collection=welcome",
    palette: "ivory" as const,
    icon: Sparkles,
  },
  {
    title: "Festive 2026 Collection",
    description: "Ramadan, National Day & year-end gifting, planned a quarter ahead.",
    href: "/products?collection=festive",
    palette: "gold" as const,
    icon: Gift,
  },
];

export function FeaturedCollections() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
      <Reveal>
        <p className="text-sm font-medium tracking-widest text-gold uppercase">Featured Collections</p>
        <h2 className="text-section-title mt-3 font-heading">Curated by occasion</h2>
      </Reveal>

      <RevealGroup className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {collections.map((c) => (
          <RevealItem key={c.href}>
            <Link href={c.href} className="group block">
              <PlaceholderArt
                palette={c.palette}
                icon={c.icon}
                className="aspect-3/4 w-full rounded-4xl transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <h3 className="mt-5 font-heading text-xl">{c.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{c.description}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium hover-gold-underline">
                Explore collection <ArrowRight className="size-3.5" />
              </span>
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
