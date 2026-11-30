export type Product = {
  name: string;
  description: string;
  price: number;
  image: string;
  imageAlt: string;
  tag: string;
  slug?: string;
};

type ProductWithPage = Product & {
  slug: string;
  seoTitle: string;
};

export const productPages: ProductWithPage[] = [
  {
    slug: "haozen-pro",
    name: "HAOZEN PRO",
    seoTitle: "HAOZEN PRO | Pet Grooming Vacuum System",
    description: "A pet grooming vacuum system for managing loose hair during grooming.",
    price: 249,
    image: "/products/Pet-Grooming-Vacuum-Cleaner.jpg",
    imageAlt: "Pet grooming vacuum and attachments on display stands",
    tag: "FEATURED",
  },
  {
    slug: "haozen-one",
    name: "HAOZEN ONE",
    seoTitle: "HAOZEN ONE | Cordless Pet Vacuum",
    description: "A cordless pet vacuum for picking up loose hair between grooming sessions.",
    price: 199,
    image: "/products/cordless-pet-vacuum1.webp",
    imageAlt: "White cordless pet vacuum with brush attachments",
    tag: "EVERYDAY CARE",
  },
  {
    slug: "haozen-clean",
    name: "HAOZEN CLEAN",
    seoTitle: "HAOZEN CLEAN | Pet Vacuum for Loose Hair",
    description: "A pet vacuum system for cleaning up loose hair as part of your grooming routine.",
    price: 229,
    image: "/products/Pet-Vacuum-Cleaner.png",
    imageAlt: "Pet vacuum with a clear canister, hose, and grooming attachments",
    tag: "PET CARE",
  },
];

export const products: Product[] = [
  ...productPages,
  {
    name: "HAOZEN PRO EDITION",
    description: "A pet grooming kit that brings brushes, scissors, and other tools together.",
    price: 249,
    image: "/products/haozen-pro.jpg",
    imageAlt: "Open grooming kit with scissors, brushes, and other tools arranged inside",
    tag: "HAOZEN COLLECTION",
  },
  {
    name: "PET GROOMING SYSTEM",
    description: "A pet grooming system with attachments for your regular coat-care routine.",
    price: 229,
    image: "/products/a0aa7d70-9b01-4511-bfa8-d425906f2ba6.jpg",
    imageAlt: "Pet grooming system with a flexible hose and attachments laid out below",
    tag: "GROOMING",
  },
  {
    name: "PET HAIR CARE",
    description: "Grooming equipment for everyday dog hair care and loose-hair cleanup.",
    price: 199,
    image: "/products/Pet-Grooming-Vacuum-Cleaner.jpg",
    imageAlt: "Pet grooming vacuum and attachments on display stands",
    tag: "PET ESSENTIALS",
  },
];

export const productPath = (slug: string) => `/products/${slug}`;

export const siteUrl = (path: string) => new URL(path, "https://hoazen.store").href;
