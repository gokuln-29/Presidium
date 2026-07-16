import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Counter } from "@/components/motion/counter";
import { stats } from "@/lib/data/site";

export function Stats() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
      <Reveal className="max-w-xl">
        <p className="text-sm font-medium tracking-widest text-gold uppercase">By the Numbers</p>
        <h2 className="text-section-title mt-3 font-heading">Scale you can rely on</h2>
      </Reveal>

      <RevealGroup className="mt-14 grid grid-cols-2 gap-8 lg:grid-cols-4">
        {stats.map((s) => (
          <RevealItem key={s.label}>
            <Counter
              to={s.value}
              suffix={s.suffix}
              className="font-heading text-4xl text-foreground lg:text-5xl"
            />
            <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
