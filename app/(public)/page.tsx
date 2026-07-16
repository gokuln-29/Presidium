import { Hero } from "@/components/marketing/hero";
import { TrustedCompanies } from "@/components/marketing/trusted-companies";
import { CategoriesGrid } from "@/components/marketing/categories-grid";
import { FeaturedProducts } from "@/components/marketing/featured-products";
import { CorporateSolutions } from "@/components/marketing/corporate-solutions";
import { IndustriesServed } from "@/components/marketing/industries-served";
import { FeaturedCollections } from "@/components/marketing/featured-collections";
import { Benefits } from "@/components/marketing/benefits";
import { Testimonials } from "@/components/marketing/testimonials";
import { Stats } from "@/components/marketing/stats";
import { Gallery } from "@/components/marketing/gallery";
import { BlogPreview } from "@/components/marketing/blog-preview";
import { Cta } from "@/components/marketing/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustedCompanies />
      <CategoriesGrid />
      <FeaturedProducts />
      <CorporateSolutions />
      <IndustriesServed />
      <FeaturedCollections />
      <Benefits />
      <Testimonials />
      <Stats />
      <Gallery />
      <BlogPreview />
      <Cta />
    </>
  );
}
