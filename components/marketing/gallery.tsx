import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { PlaceholderArt } from "@/components/marketing/placeholder-art";

const palettes = ["onyx", "gold", "ivory", "espresso", "onyx", "gold", "ivory", "espresso"] as const;

export function Gallery() {
  return (
    <section className="bg-surface py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium tracking-widest text-gold uppercase">Gallery</p>
            <h2 className="text-section-title mt-3 font-heading">
              Delivered for the brands you know
            </h2>
          </div>
          <Link href="/gallery" className="inline-flex items-center gap-1.5 text-sm font-medium hover-gold-underline">
            View full gallery <ArrowRight className="size-3.5" />
          </Link>
        </Reveal>

        <RevealGroup stagger={0.06} className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {palettes.map((p, i) => (
            <RevealItem key={i}>
              <PlaceholderArt palette={p} className="aspect-square w-full rounded-3xl" />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
