import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { PlaceholderArt } from "@/components/marketing/placeholder-art";
import { blogPosts } from "@/lib/data/site";
import { Newspaper } from "lucide-react";

export function BlogPreview() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
      <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium tracking-widest text-gold uppercase">Insights</p>
          <h2 className="text-section-title mt-3 font-heading">From the journal</h2>
        </div>
        <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-medium hover-gold-underline">
          Visit the blog <ArrowRight className="size-3.5" />
        </Link>
      </Reveal>

      <RevealGroup className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <RevealItem key={post.slug}>
            <Link href={`/blog/${post.slug}`} className="group block">
              <PlaceholderArt
                palette="ivory"
                icon={Newspaper}
                className="aspect-3/2 w-full rounded-3xl transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <p className="mt-4 text-xs font-medium tracking-wide text-gold uppercase">{post.category}</p>
              <h3 className="mt-1.5 font-heading text-lg leading-snug">{post.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{post.excerpt}</p>
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
