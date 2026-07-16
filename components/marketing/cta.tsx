import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export function Cta() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8 lg:pb-32">
      <Reveal>
        <div className="relative overflow-hidden rounded-4xl bg-primary px-8 py-20 text-center text-primary-foreground sm:px-16">
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 15% 20%, #d4af37 0%, transparent 35%), radial-gradient(circle at 85% 80%, #d4af37 0%, transparent 35%)",
            }}
          />
          <h2 className="text-section-title relative font-heading">
            Ready to elevate your corporate gifting?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-primary-foreground/70">
            Build your Quote Basket and hear back from our account team within
            one business day.
          </p>
          <div className="relative mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="h-13 rounded-full bg-gold px-8 text-base text-black hover:bg-gold-hover"
            >
              <Link href="/request-quote">
                Request a Quote <ArrowRight className="ms-1 size-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-13 rounded-full border-primary-foreground/30 bg-transparent px-8 text-base text-primary-foreground hover:bg-primary-foreground/10"
            >
              <Link href="/contact">Talk to Sales</Link>
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
