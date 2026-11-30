import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { productPages, productPath, siteUrl } from "@/lib/products";
import { whatsappLink } from "@/lib/whatsapp";
import styles from "./product.module.css";

type ProductPageProps = { params: Promise<{ slug: string }> };

const shippingMessage = "HAOZEN ships to customers in the USA and Europe.";

export const dynamicParams = false;

export function generateStaticParams() {
  return productPages.map(({ slug }) => ({ slug }));
}

function getProduct(slug: string) {
  const product = productPages.find((entry) => entry.slug === slug);

  if (!product) notFound();

  return product;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  const title = product.seoTitle;
  const description = `${product.name}: ${product.description} ${shippingMessage}`;
  const url = siteUrl(productPath(slug));
  const image = { url: siteUrl(product.image), alt: product.imageAlt };

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "HAOZEN",
      locale: "en_US",
      title,
      description,
      url,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  const orderUrl = whatsappLink(
    `Hello HAOZEN, I would like to order ${product.name} ($${product.price} USD). Please confirm availability and delivery details. Thank you.`,
  );
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: siteUrl(product.image),
    offers: {
      "@type": "Offer",
      url: siteUrl(productPath(slug)),
      priceCurrency: "USD",
      price: product.price,
    },
  };

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <header className={styles.header}>
        <Link href="/" className={styles.logo} aria-label="HAOZEN home">
          HAOZEN<span>.</span>
        </Link>
      </header>

      <main className={styles.content}>
        <Link className={styles.backLink} href="/#collection">
          <span aria-hidden="true">←</span> Back to the collection
        </Link>

        <article className={styles.detail}>
          <div className={styles.imageFrame}>
            <Image
              src={product.image}
              alt={product.imageAlt}
              className={styles.image}
              fill
              sizes="(max-width: 720px) 90vw, (max-width: 1220px) 49vw, 580px"
              loading="eager"
            />
          </div>

          <div className={styles.info}>
            <p className={styles.eyebrow}>{product.tag}</p>
            <h1>{product.name}</h1>
            <p className={styles.description}>{product.description}</p>

            <div className={styles.purchase}>
              <p className={styles.price}>${product.price} <span>USD</span></p>
              <p className={styles.shipping}>{shippingMessage}</p>
              <a
                className={styles.order}
                href={orderUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-describedby="order-channel"
              >
                ORDER
              </a>
              <p className={styles.orderChannel} id="order-channel">Opens WhatsApp in a new tab.</p>
            </div>
          </div>
        </article>
      </main>
    </div>
  );
}
