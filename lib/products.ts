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
  longDescription: string;
  gallery: {
    src: string;
    alt: string;
  }[];
};

export const productPages: ProductWithPage[] = [
  {
    slug: "haozen-pro",
    name: "HAOZEN PRO",
    seoTitle: "HAOZEN PRO | Premium Pet Grooming Vacuum System",
    description:
      "A premium pet grooming vacuum system designed to help manage loose hair during grooming.",
    longDescription:
      "Meet HAOZEN PRO, a practical pet grooming vacuum system that brings grooming and loose-hair collection together. Designed for pet owners who want a more organised grooming routine, it offers a convenient way to manage loose pet hair while caring for their pets. Explore the equipment and attachments through the HAOZEN PRO product gallery.",
    price: 249,
    image: "/products/Pet-Grooming-Vacuum-Cleaner.jpg",
    imageAlt: "HAOZEN PRO pet grooming vacuum and attachments",
    tag: "FEATURED",
    gallery: [
      {
        src: "/products/HAOZEN PRO — Premium grooming experience 1.jpg",
        alt: "HAOZEN PRO premium grooming experience",
      },
      {
        src: "/products/HAOZEN PRO — Premium grooming experience 2.jpg",
        alt: "HAOZEN PRO product presentation",
      },
      {
        src: "/products/HAOZEN PRO — Premium grooming experience 4.jpg",
        alt: "HAOZEN PRO grooming equipment",
      },
      {
        src: "/products/HAOZEN PRO — Premium grooming experience 5.jpg",
        alt: "HAOZEN PRO product details",
      },
    ],
  },
  {
    slug: "haozen-one",
    name: "HAOZEN ONE",
    seoTitle: "HAOZEN ONE | Cordless Pet Vacuum",
    description:
      "A cordless pet vacuum designed for convenient everyday loose-hair cleaning.",
    longDescription:
      "Discover HAOZEN ONE, a cordless pet vacuum designed to help pick up loose pet hair between grooming sessions. Its cordless design offers flexibility for everyday cleaning around your home. A practical addition to your pet-care equipment, HAOZEN ONE makes managing loose hair part of a more convenient daily routine.",
    price: 199,
    image: "/products/cordless-pet-vacuum1.webp",
    imageAlt: "HAOZEN ONE white cordless pet vacuum",
    tag: "EVERYDAY CARE",
    gallery: [
      {
        src: "/products/HAOZEN ONE  Everyday convenience.jpg",
        alt: "HAOZEN ONE everyday convenience",
      },
      {
        src: "/products/HAOZEN ONE  Everyday convenience 2.jpg",
        alt: "HAOZEN ONE product presentation",
      },
      {
        src: "/products/HAOZEN ONE  Everyday convenience 4.jpg",
        alt: "HAOZEN ONE cordless vacuum details",
      },
      {
        src: "/products/HAOZEN ONE  Everyday convenience 5.jpg",
        alt: "HAOZEN ONE product features",
      },
    ],
  },
  {
    slug: "haozen-clean",
    name: "HAOZEN CLEAN",
    seoTitle: "HAOZEN CLEAN | Pet Vacuum for Loose Hair",
    description:
      "A practical pet vacuum system designed to help manage loose hair during grooming.",
    longDescription:
      "Introducing HAOZEN CLEAN, a pet vacuum system designed to support a cleaner and more organised grooming routine. Its product presentation includes a vacuum unit, collection canister, hose and grooming attachments. These components bring together a practical equipment solution for pet owners looking to manage loose hair as part of regular pet care.",
    price: 229,
    image: "/products/Pet-Vacuum-Cleaner.png",
    imageAlt: "HAOZEN CLEAN pet vacuum with clear canister and hose",
    tag: "PET CARE",
    gallery: [
      {
        src: "/products/HAOZEN CLEAN — Clean and practical presentation.jpg",
        alt: "HAOZEN CLEAN product presentation",
      },
      {
        src: "/products/HAOZEN CLEAN — Clean and practical presentation 2.jpg",
        alt: "HAOZEN CLEAN equipment details",
      },
      {
        src: "/products/HAOZEN CLEAN  Clean and practical presentation 4.jpg",
        alt: "HAOZEN CLEAN grooming equipment",
      },
      {
        src: "/products/HAOZEN CLEAN  Clean and practical presentation 5.jpg",
        alt: "HAOZEN CLEAN product gallery",
      },
    ],
  },
];

export const products: Product[] = [
  ...productPages,
  {
    name: "HAOZEN PRO EDITION",
    description:
      "A pet grooming kit that brings brushes, scissors, and other tools together.",
    price: 249,
    image: "/products/haozen-pro.jpg",
    imageAlt:
      "Open grooming kit with scissors, brushes, and other tools arranged inside",
    tag: "HAOZEN COLLECTION",
  },
  {
    name: "PET GROOMING SYSTEM",
    description:
      "A pet grooming system with attachments for your regular coat-care routine.",
    price: 229,
    image: "/products/a0aa7d70-9b01-4511-bfa8-d425906f2ba6.jpg",
    imageAlt:
      "Pet grooming system with a flexible hose and attachments laid out below",
    tag: "GROOMING",
  },
  {
    name: "PET HAIR CARE",
    description:
      "Grooming equipment for everyday dog hair care and loose-hair cleanup.",
    price: 199,
    image: "/products/Pet-Grooming-Vacuum-Cleaner.jpg",
    imageAlt: "Pet grooming vacuum and attachments on display stands",
    tag: "PET ESSENTIALS",
  },
];

export const productPath = (slug: string) => `/products/${slug}`;

export const siteUrl = (path: string) =>
  new URL(path, "https://hoazen.store").href;