"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { PlaceholderArt } from "@/components/marketing/placeholder-art";
import { fadeUp, fadeIn, luxuryEase } from "@/lib/motion";
import { Gift } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 pt-16 pb-20 lg:grid-cols-2 lg:px-8 lg:pt-24 lg:pb-28">
        <div>
          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeIn}
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase"
          >
            <ShieldCheck className="size-3.5 text-gold" strokeWidth={1.5} />
            Trusted by 480+ enterprises across the UAE
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="show"
            variants={fadeUp}
            transition={{ delay: 0.1 }}
            className="text-hero mt-6 font-heading"
          >
            Corporate Gifting,
            <br />
            <span className="text-gold">Elevated.</span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="show"
            variants={fadeUp}
            transition={{ delay: 0.2 }}
            className="text-body-lg mt-6 max-w-lg text-muted-foreground"
          >
            Curated executive gifts, bespoke hampers, and branded collections —
            priced by volume, sourced for scale, and delivered with the
            precision Fortune 500 procurement teams expect.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            transition={{ delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button
              asChild
              size="lg"
              className="h-13 rounded-full bg-primary px-8 text-base text-primary-foreground hover:bg-gold hover:text-black"
            >
              <Link href="/request-quote">
                Request a Quote <ArrowRight className="ms-1 size-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-13 rounded-full border-border px-8 text-base hover:border-gold hover:text-gold"
            >
              <Link href="/products">Browse Collections</Link>
            </Button>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeIn}
            transition={{ delay: 0.45 }}
            className="mt-12 flex items-center gap-8 text-sm text-muted-foreground"
          >
            <div>
              <div className="font-heading text-2xl text-foreground">3,200+</div>
              Curated SKUs
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <div className="font-heading text-2xl text-foreground">14</div>
              Years of Trust
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <div className="font-heading text-2xl text-foreground">40+</div>
              Industries Served
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: luxuryEase, delay: 0.2 }}
          className="relative"
        >
          <PlaceholderArt
            palette="espresso"
            icon={Gift}
            monogram="No. 01"
            className="aspect-4/5 w-full rounded-4xl shadow-luxury-lg"
          />
          <div className="absolute -bottom-8 -start-8 hidden w-56 rounded-3xl border border-border bg-card p-5 shadow-luxury lg:block">
            <p className="text-xs tracking-wide text-muted-foreground uppercase">Tier Pricing</p>
            <p className="mt-1 font-heading text-lg">500+ units</p>
            <p className="text-sm text-gold">Contact Sales for rates</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
