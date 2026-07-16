import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { categories } from "@/lib/data/site";

export function CategoriesGrid() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
      <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium tracking-widest text-gold uppercase">Categories</p>
          <h2 className="text-section-title mt-3 font-heading">
            A collection for every corporate moment
          </h2>
        </div>
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 text-sm font-medium hover-gold-underline"
        >
          View all categories <ArrowRight className="size-3.5" />
        </Link>
      </Reveal>

      <RevealGroup stagger={0.04} className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {categories.map((cat) => (
          <RevealItem key={cat.slug}>
            <Link
              href={`/products?category=${cat.slug}`}
              className="group flex h-full flex-col justify-between rounded-3xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-gold/40 hover:shadow-luxury"
            >
              <cat.icon className="size-6 text-gold" strokeWidth={1.25} />
              <div className="mt-8">
                <h3 className="font-heading text-lg leading-tight">{cat.name}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{cat.description}</p>
              </div>
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
