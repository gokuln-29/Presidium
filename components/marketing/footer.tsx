import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { categories, siteConfig } from "@/lib/data/site";

const columns = [
  {
    title: "Products",
    links: categories.slice(0, 6).map((c) => ({ label: c.name, href: `/products?category=${c.slug}` })),
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Corporate Solutions", href: "/solutions" },
      { label: "Industries We Serve", href: "/industries" },
      { label: "Gallery", href: "/gallery" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Get a Quote",
    links: [
      { label: "Request a Quote", href: "/request-quote" },
      { label: "Quote Basket", href: "/quote-basket" },
      { label: "Bulk & Tier Pricing", href: "/solutions#pricing" },
      { label: "Contact Sales", href: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <span className="font-heading text-2xl tracking-tight">{siteConfig.name}</span>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {siteConfig.description} Curated collections, tiered pricing, and
              dedicated account management for enterprises across the region.
            </p>
            <div className="mt-6 space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="size-4 text-gold" strokeWidth={1.5} />
                Dubai, United Arab Emirates
              </div>
              <div className="flex items-center gap-2">
                <Phone className="size-4 text-gold" strokeWidth={1.5} />
                {siteConfig.phone}
              </div>
              <div className="flex items-center gap-2">
                <Mail className="size-4 text-gold" strokeWidth={1.5} />
                {siteConfig.email}
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <a
                href="#"
                aria-label="LinkedIn"
                className="flex size-9 items-center justify-center rounded-full border border-border text-xs font-medium text-muted-foreground transition-colors hover:border-gold hover:text-gold"
              >
                in
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="flex size-9 items-center justify-center rounded-full border border-border text-xs font-medium text-muted-foreground transition-colors hover:border-gold hover:text-gold"
              >
                ig
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-medium tracking-wide text-muted-foreground uppercase">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-foreground/80 transition-colors hover:text-gold"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-border bg-background p-8 lg:flex-row lg:items-center">
          <div>
            <h4 className="font-heading text-xl">Stay ahead of seasonal collections</h4>
            <p className="mt-1 text-sm text-muted-foreground">
              Quarterly briefings on new collections, MOQ pricing, and gifting trends.
            </p>
          </div>
          <form className="flex w-full max-w-md gap-2">
            <Input type="email" placeholder="Work email address" className="h-11 rounded-full" />
            <Button type="submit" className="h-11 shrink-0 rounded-full bg-primary px-6 text-primary-foreground hover:bg-gold hover:text-black">
              Subscribe
            </Button>
          </form>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-gold">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gold">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
