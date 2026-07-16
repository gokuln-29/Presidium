import Link from "next/link";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { industries } from "@/lib/data/site";

export function IndustriesServed() {
  return (
    <section className="bg-primary py-24 text-primary-foreground lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium tracking-widest text-gold uppercase">Industries Served</p>
          <h2 className="text-section-title mt-3 font-heading">
            Gifting programmes for every sector
          </h2>
          <p className="text-body-lg mt-5 text-primary-foreground/70">
            From hospitality to government, we structure gifting programmes
            around the compliance and scale each sector demands.
          </p>
        </Reveal>

        <RevealGroup stagger={0.04} className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-primary-foreground/10 sm:grid-cols-3 lg:grid-cols-4">
          {industries.map((ind) => (
            <RevealItem key={ind.slug}>
              <Link
                href={`/industries/${ind.slug}`}
                className="flex h-32 flex-col items-start justify-end bg-primary p-5 transition-colors hover:bg-black/40"
              >
                <span className="font-heading text-lg leading-tight">{ind.name}</span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
