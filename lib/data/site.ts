import type { LucideIcon } from "lucide-react";
import {
  Award,
  Briefcase,
  Gift,
  Coffee,
  Laptop,
  Plane,
  UserRound,
  Trophy,
  PenTool,
  Briefcase as Bag,
  PartyPopper,
  Sparkles,
  Flower2,
  Leaf,
  Package,
  Watch,
} from "lucide-react";

export const siteConfig = {
  name: "Presidium",
  tagline: "Corporate Gifting, Elevated",
  description:
    "A premium B2B corporate gifting platform for the UAE's leading enterprises.",
  whatsappNumber: "971500000000",
  email: "quotes@presidium.ae",
  phone: "+971 4 000 0000",
};

export type Category = {
  name: string;
  slug: string;
  icon: LucideIcon;
  description: string;
};

export const categories: Category[] = [
  { name: "Executive Gifts", slug: "executive-gifts", icon: Briefcase, description: "Signature pieces for leadership moments" },
  { name: "Luxury Hampers", slug: "luxury-hampers", icon: Gift, description: "Curated gourmet & lifestyle hampers" },
  { name: "Corporate Gift Boxes", slug: "corporate-gift-boxes", icon: Package, description: "Branded box sets, built to scale" },
  { name: "Tech Gifts", slug: "tech-gifts", icon: Laptop, description: "Premium tech for modern teams" },
  { name: "Drinkware", slug: "drinkware", icon: Coffee, description: "Insulated flasks, cups & barware" },
  { name: "Travel Gifts", slug: "travel-gifts", icon: Plane, description: "Elevated companions for business travel" },
  { name: "Welcome Kits", slug: "welcome-kits", icon: Sparkles, description: "Onboarding kits that set the tone" },
  { name: "Employee Gifts", slug: "employee-gifts", icon: UserRound, description: "Recognition gifting at scale" },
  { name: "Awards & Trophies", slug: "awards-trophies", icon: Trophy, description: "Bespoke recognition & milestone awards" },
  { name: "Premium Pens & Stationery", slug: "premium-pens-stationery", icon: PenTool, description: "Fine writing instruments & desk sets" },
  { name: "Leather Gifts & Bags", slug: "leather-gifts-bags", icon: Bag, description: "Full-grain leather goods, monogrammed" },
  { name: "Event Gifts", slug: "event-gifts", icon: PartyPopper, description: "Conference, gala & launch gifting" },
  { name: "Reception Flowers", slug: "reception-flowers", icon: Flower2, description: "Fresh arrangements for front-of-house" },
  { name: "Office Plants", slug: "office-plants", icon: Leaf, description: "Curated planting for the modern workplace" },
  { name: "Watches & Accessories", slug: "watches-accessories", icon: Watch, description: "Elevated accessories for milestone gifting" },
  { name: "Festive & Seasonal", slug: "festive-seasonal", icon: Award, description: "Ramadan, National Day & year-end collections" },
];

export type Industry = {
  name: string;
  slug: string;
};

export const industries: Industry[] = [
  { name: "Hotels & Hospitality", slug: "hotels" },
  { name: "Banking & Finance", slug: "banks" },
  { name: "Hospitals & Healthcare", slug: "hospitals" },
  { name: "Government", slug: "government" },
  { name: "Corporate Offices", slug: "corporate-offices" },
  { name: "Schools", slug: "schools" },
  { name: "Universities", slug: "universities" },
  { name: "Construction", slug: "construction" },
  { name: "Oil & Gas", slug: "oil-gas" },
  { name: "Retail", slug: "retail" },
  { name: "Luxury Brands", slug: "luxury-brands" },
  { name: "Real Estate", slug: "real-estate" },
  { name: "Events", slug: "events" },
];

export const trustedCompanies = [
  "Emirates Group",
  "Etisalat",
  "ADNOC",
  "Emaar",
  "Jumeirah Group",
  "DP World",
  "Majid Al Futtaim",
  "First Abu Dhabi Bank",
  "Dubai Holding",
  "Mubadala",
];

export type Product = {
  name: string;
  slug: string;
  sku: string;
  category: string;
  price: number;
  moq: number;
  isFeatured?: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
  palette: "onyx" | "gold" | "ivory" | "espresso";
};

export const featuredProducts: Product[] = [
  { name: "Sovereign Leather Portfolio", slug: "sovereign-leather-portfolio", sku: "PRD-1042", category: "Executive Gifts", price: 320, moq: 25, isFeatured: true, isBestSeller: true, palette: "espresso" },
  { name: "Aurum Gourmet Hamper", slug: "aurum-gourmet-hamper", sku: "PRD-2098", category: "Luxury Hampers", price: 450, moq: 20, isFeatured: true, palette: "gold" },
  { name: "Meridian Steel Flask Set", slug: "meridian-steel-flask-set", sku: "PRD-3011", category: "Drinkware", price: 145, moq: 50, isNew: true, palette: "onyx" },
  { name: "Atelier Welcome Box", slug: "atelier-welcome-box", sku: "PRD-4076", category: "Welcome Kits", price: 210, moq: 30, isFeatured: true, palette: "ivory" },
  { name: "Regency Pen & Notebook Set", slug: "regency-pen-notebook-set", sku: "PRD-5022", category: "Premium Pens & Stationery", price: 185, moq: 40, isBestSeller: true, palette: "onyx" },
  { name: "Horizon Traveller's Case", slug: "horizon-travellers-case", sku: "PRD-6153", category: "Travel Gifts", price: 390, moq: 20, isNew: true, palette: "espresso" },
  { name: "Crest Crystal Award", slug: "crest-crystal-award", sku: "PRD-7008", category: "Awards & Trophies", price: 275, moq: 10, palette: "gold" },
  { name: "Monogram Leather Weekender", slug: "monogram-leather-weekender", sku: "PRD-8134", category: "Leather Gifts & Bags", price: 560, moq: 15, isFeatured: true, palette: "ivory" },
];

export const stats = [
  { label: "Corporate Clients Served", value: 480, suffix: "+" },
  { label: "Gifts Delivered Annually", value: 250000, suffix: "+" },
  { label: "Curated SKUs", value: 3200, suffix: "+" },
  { label: "Years of Trust", value: 14, suffix: "" },
];

export const testimonials = [
  {
    quote:
      "Presidium transformed how we approach client and employee gifting. The quality, the packaging, the account management — every touchpoint feels considered.",
    name: "Layla Al Mansoori",
    role: "Head of Corporate Communications",
    company: "First Abu Dhabi Bank",
  },
  {
    quote:
      "From RFQ to delivery across 40 branches, the process was seamless. This is corporate gifting run like an enterprise vendor, not a florist.",
    name: "James Whitfield",
    role: "Procurement Director",
    company: "Jumeirah Group",
  },
  {
    quote:
      "Their tiered pricing and MOQ structure made budgeting for our 3,000-employee gifting programme straightforward — and the gifts still felt bespoke.",
    name: "Fatima Al Suwaidi",
    role: "VP People Experience",
    company: "Dubai Holding",
  },
];

export const blogPosts = [
  {
    title: "The Corporate Gifting Playbook for 2026",
    slug: "corporate-gifting-playbook-2026",
    excerpt: "How leading UAE enterprises are rethinking gifting as a brand touchpoint, not a line item.",
    category: "Strategy",
  },
  {
    title: "Sourcing at Scale: Inside Our MOQ & Tier Pricing Model",
    slug: "sourcing-at-scale-moq-tier-pricing",
    excerpt: "A transparent look at how volume pricing works when you're gifting for a workforce of thousands.",
    category: "Procurement",
  },
  {
    title: "Ramadan & National Day: Planning Seasonal Gifting Early",
    slug: "seasonal-gifting-planning",
    excerpt: "Why the region's top brands lock in seasonal collections a full quarter ahead.",
    category: "Seasonal",
  },
];
