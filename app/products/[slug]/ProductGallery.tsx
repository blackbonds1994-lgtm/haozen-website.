
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./product.module.css";

type GalleryPhoto = {
  src: string;
  alt: string;
};

type ProductGalleryProps = {
  mainImage: GalleryPhoto;
  gallery: GalleryPhoto[];
  productName: string;
  productDescription: string;
  productPrice: number;
  orderUrl: string;
  variant: "main" | "gallery";
};

export default function ProductGallery({
  mainImage,
  gallery,
  productName,
  productDescription,
  productPrice,
  orderUrl,
  variant,
}: ProductGalleryProps) {
  const photos = [mainImage, ...gallery];
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeViewer = () => setActiveIndex(null);

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === null
        ? null
        : (current - 1 + photos.length) % photos.length
    );
  };

  const showNext = () => {
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % photos.length
    );
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeViewer();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex]);

  return (
    <>
      {variant === "main" ? (
        <div className={styles.imageFrame}>
          <button
            type="button"
            onClick={() => setActiveIndex(0)}
            aria-label={`Enlarge ${mainImage.alt}`}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              padding: 0,
              border: 0,
              background: "transparent",
              cursor: "zoom-in",
            }}
          >
            <Image
              src={mainImage.src}
              alt={mainImage.alt}
              className={styles.image}
              fill
              sizes="(max-width: 720px) 90vw, (max-width: 1220px) 49vw, 580px"
              priority
            />
          </button>
        </div>
      ) : (
        <div className={styles.galleryGrid}>
          {gallery.map((photo, index) => (
            <div
              key={photo.src}
              style={{
                border: "1px solid #c4a36645",
                background: "#ffffff06",
                overflow: "hidden",
              }}
            >
              <button
                type="button"
                className={styles.galleryItem}
                onClick={() => setActiveIndex(index + 1)}
                aria-label={`View ${photo.alt}`}
                style={{
                  display: "block",
                  width: "100%",
                  padding: 0,
                  cursor: "zoom-in",
                }}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  className={styles.galleryImage}
                  fill
                  sizes="(max-width: 720px) 44vw, 540px"
                />
              </button>

              <div style={{ padding: "18px" }}>
                <h3
                  style={{
                    color: "#e1c58d",
                    fontSize: "16px",
                    marginBottom: "9px",
                  }}
                >
                  {productName}
                </h3>

                <p
                  style={{
                    color: "#ddd4c3",
                    fontSize: "13px",
                    lineHeight: 1.7,
                    marginBottom: "14px",
                  }}
                >
                  {productDescription}
                </p>

                <p
                  style={{
                    color: "#e1c58d",
                    fontSize: "19px",
                    marginBottom: "15px",
                  }}
                >
                  ${productPrice} USD
                </p>

                <a
                  href={orderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Order ${productName} through WhatsApp`}
                  style={{
                    display: "block",
                    width: "100%",
                    padding: "13px 10px",
                    background: "#c4a366",
                    color: "#111111",
                    textAlign: "center",
                    textDecoration: "none",
                    fontSize: "12px",
                    fontWeight: 700,
                    letterSpacing: "1px",
                  }}
                >
                  ORDER NOW
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${productName} image viewer`}
          onClick={closeViewer}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "rgba(0,0,0,0.96)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "65px 70px",
          }}
        >
          <button
            type="button"
            onClick={closeViewer}
            aria-label="Close image viewer"
            style={{
              position: "absolute",
              top: 20,
              right: 25,
              color: "#e1c58d",
              background: "transparent",
              border: 0,
              fontSize: 36,
              cursor: "pointer",
            }}
          >
            ×
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            aria-label="Previous image"
            style={{
              position: "absolute",
              left: 15,
              color: "#e1c58d",
              background: "transparent",
              border: 0,
              fontSize: 42,
              cursor: "pointer",
            }}
          >
            ‹
          </button>

          <div
            onClick={(event) => event.stopPropagation()}
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              maxWidth: 1100,
            }}
          >
            <Image
              src={photos[activeIndex].src}
              alt={photos[activeIndex].alt}
              fill
              sizes="100vw"
              style={{ objectFit: "contain" }}
              priority
            />
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            aria-label="Next image"
            style={{
              position: "absolute",
              right: 15,
              color: "#e1c58d",
              background: "transparent",
              border: 0,
              fontSize: 42,
              cursor: "pointer",
            }}
          >
            ›
          </button>

          <p
            style={{
              position: "absolute",
              bottom: 18,
              color: "#e1c58d",
              fontSize: 13,
            }}
          >
            {activeIndex + 1} / {photos.length}
          </p>
        </div>
      )}
    </>
  );
}
