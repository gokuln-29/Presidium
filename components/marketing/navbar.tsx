"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Menu,
  Search,
  ShoppingBag,
  Globe,
  Moon,
  Sun,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { categories, industries, siteConfig } from "@/lib/data/site";
import { useQuoteBasket } from "@/lib/store/quote-basket";
import { cn } from "@/lib/utils";

const primaryLinks = [
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { theme, setTheme } = useTheme();
  const itemCount = useQuoteBasket((s) =>
    s.items.reduce((sum, i) => sum + 1, 0)
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "glass border-b border-border shadow-luxury-sm"
          : "border-b border-transparent bg-background"
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="font-heading text-2xl tracking-tight">
            {siteConfig.name}
          </span>
        </Link>

        <NavigationMenu viewport={false} className="hidden lg:flex max-w-none flex-1 justify-center">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger className="bg-transparent">
                Products
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-[640px] grid-cols-2 gap-1 p-4">
                  {categories.map((cat) => (
                    <NavigationMenuLink asChild key={cat.slug}>
                      <Link
                        href={`/products?category=${cat.slug}`}
                        className="flex items-start gap-3 rounded-xl p-2.5 hover:bg-muted"
                      >
                        <cat.icon className="mt-0.5 size-4 text-gold" strokeWidth={1.5} />
                        <span>
                          <span className="block text-sm font-medium">{cat.name}</span>
                          <span className="block text-xs text-muted-foreground">
                            {cat.description}
                          </span>
                        </span>
                      </Link>
                    </NavigationMenuLink>
                  ))}
                </div>
                <div className="border-t border-border p-4">
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-1.5 text-sm font-medium hover-gold-underline"
                  >
                    View all products <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger className="bg-transparent">
                Industries
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-[420px] grid-cols-2 gap-1 p-4">
                  {industries.map((ind) => (
                    <NavigationMenuLink asChild key={ind.slug}>
                      <Link
                        href={`/industries/${ind.slug}`}
                        className="rounded-xl px-3 py-2 text-sm hover:bg-muted"
                      >
                        {ind.name}
                      </Link>
                    </NavigationMenuLink>
                  ))}
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link href="/solutions" className="rounded-lg px-2.5 py-1.5 text-sm font-medium hover:bg-muted">
                  Corporate Solutions
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            {primaryLinks.map((link) => (
              <NavigationMenuItem key={link.href}>
                <NavigationMenuLink asChild>
                  <Link href={link.href} className="rounded-lg px-2.5 py-1.5 text-sm font-medium hover:bg-muted">
                    {link.label}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="hidden lg:flex items-center gap-1.5 shrink-0">
          <Button variant="ghost" size="icon" aria-label="Search">
            <Search className="size-4.5" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Toggle language">
            <Globe className="size-4.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle theme"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <Sun className="size-4.5 dark:hidden" />
            <Moon className="size-4.5 hidden dark:block" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="WhatsApp" asChild>
            <a
              href={`https://wa.me/${siteConfig.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="size-4.5" />
            </a>
          </Button>
          <Button variant="ghost" size="icon" className="relative" asChild aria-label="Quote basket">
            <Link href="/quote-basket">
              <ShoppingBag className="size-4.5" />
              {itemCount > 0 && (
                <Badge className="absolute -top-1 -end-1 size-4.5 min-w-4.5 justify-center rounded-full bg-gold p-0 text-[10px] text-black">
                  {itemCount}
                </Badge>
              )}
            </Link>
          </Button>
          <Button asChild className="ms-2 rounded-full bg-primary px-5 text-primary-foreground hover:bg-gold hover:text-black">
            <Link href="/request-quote">Request Quote</Link>
          </Button>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <Button variant="ghost" size="icon" className="relative" asChild aria-label="Quote basket">
            <Link href="/quote-basket">
              <ShoppingBag className="size-4.5" />
              {itemCount > 0 && (
                <Badge className="absolute -top-1 -end-1 size-4.5 min-w-4.5 justify-center rounded-full bg-gold p-0 text-[10px] text-black">
                  {itemCount}
                </Badge>
              )}
            </Link>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-sm">
              <SheetHeader>
                <SheetTitle className="font-heading text-xl">{siteConfig.name}</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4">
                <Link href="/products" className="rounded-lg px-2 py-2.5 text-sm font-medium hover:bg-muted">
                  Products
                </Link>
                <Link href="/industries" className="rounded-lg px-2 py-2.5 text-sm font-medium hover:bg-muted">
                  Industries
                </Link>
                <Link href="/solutions" className="rounded-lg px-2 py-2.5 text-sm font-medium hover:bg-muted">
                  Corporate Solutions
                </Link>
                {primaryLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-lg px-2 py-2.5 text-sm font-medium hover:bg-muted"
                  >
                    {link.label}
                  </Link>
                ))}
                <Button asChild className="mt-4 rounded-full bg-primary text-primary-foreground">
                  <Link href="/request-quote">Request Quote</Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
