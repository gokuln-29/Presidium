"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PlaceholderArt } from "@/components/marketing/placeholder-art";
import { hoverLift, imageZoom } from "@/lib/motion";
import { useQuoteBasket } from "@/lib/store/quote-basket";
import type { Product } from "@/lib/data/site";
import { toast } from "sonner";
import { Gift } from "lucide-react";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useQuoteBasket((s) => s.addItem);

  return (
    <motion.div
      initial="rest"
      whileHover="hover"
      animate="rest"
      variants={hoverLift}
      className="group flex flex-col"
    >
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative overflow-hidden rounded-3xl">
          <motion.div variants={imageZoom}>
            <PlaceholderArt palette={product.palette} icon={Gift} className="aspect-4/5 w-full" />
          </motion.div>
          <div className="absolute inset-x-3 top-3 flex flex-wrap gap-1.5">
            {product.isNew && (
              <Badge className="rounded-full bg-background/90 text-foreground backdrop-blur">New</Badge>
            )}
            {product.isBestSeller && (
              <Badge className="rounded-full bg-gold text-black">Best Seller</Badge>
            )}
          </div>
          <Button
            size="icon"
            className="absolute bottom-3 end-3 size-10 rounded-full bg-background/90 text-foreground opacity-0 shadow-luxury-sm backdrop-blur transition-opacity group-hover:opacity-100 hover:bg-gold hover:text-black"
            onClick={(e) => {
              e.preventDefault();
              addItem({
                slug: product.slug,
                name: product.name,
                sku: product.sku,
                category: product.category,
                price: product.price,
                moq: product.moq,
              });
              toast.success(`${product.name} added to Quote Basket`);
            }}
            aria-label="Add to quote basket"
          >
            <Plus className="size-4.5" />
          </Button>
        </div>
      </Link>

      <div className="mt-4">
        <p className="text-xs tracking-wide text-muted-foreground uppercase">{product.category}</p>
        <Link href={`/products/${product.slug}`}>
          <h3 className="mt-1 font-heading text-lg leading-tight transition-colors hover:text-gold">
            {product.name}
          </h3>
        </Link>
        <div className="mt-2 flex items-baseline justify-between">
          <span className="text-base font-medium">AED {product.price}</span>
          <span className="text-xs text-muted-foreground">MOQ {product.moq} pcs</span>
        </div>
      </div>
    </motion.div>
  );
}
