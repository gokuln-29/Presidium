import { trustedCompanies } from "@/lib/data/site";

export function TrustedCompanies() {
  return (
    <section className="border-y border-border bg-surface py-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-center text-xs font-medium tracking-widest text-muted-foreground uppercase">
          Trusted by leading enterprises across the region
        </p>
        <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
          {trustedCompanies.slice(0, 10).map((name) => (
            <div
              key={name}
              className="flex items-center justify-center font-heading text-lg text-muted-foreground/70 grayscale transition-all hover:text-foreground hover:grayscale-0"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
