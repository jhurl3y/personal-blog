import React, { useEffect, useRef, useState } from "react";
import ImageComponent from "./ImageComponent";
import styles from "./ImageWrapper.module.css";

const BATCH_SIZE = 24;

const ImageWrapper = ({ images, layout, priority = false }) => {
  const [visibleCount, setVisibleCount] = useState(
    Math.min(BATCH_SIZE, images.length),
  );
  const [activeIndex, setActiveIndex] = useState(null);
  const sentinelRef = useRef(null);
  const viewer = useRef(null);
  const touchStart = useRef(null);
  const activeImage = activeIndex === null ? null : images[activeIndex];
  const visibleImages = images.slice(0, visibleCount);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || visibleCount >= images.length) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisibleCount((count) => Math.min(count + BATCH_SIZE, images.length));
      }
    });

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [images.length, visibleCount]);

  const isOpen = Boolean(activeImage);
  useEffect(() => {
    if (!isOpen) return;
    const dialog = viewer.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const move = (offset) => {
    setActiveIndex((index) =>
      Math.max(0, Math.min(index + offset, images.length - 1)),
    );
  };

  const swipe = (event) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || event.touches.length) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > Math.max(50, Math.abs(end.clientY - start.clientY))) {
      move(dx < 0 ? 1 : -1);
    }
  };

  return (
    <>
      <div className={layout || styles.gallery}>
        {visibleImages.map((image, index) => (
          <button
            className={styles.imageButton}
            key={image.src}
            onClick={() => setActiveIndex(index)}
            type="button"
          >
            <ImageComponent
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              priority={(!layout || priority) && index < 2}
              sizes={
                layout
                  ? images.length > 1
                    ? "(max-width: 750px) 48vw, 360px"
                    : "(max-width: 1024px) 95vw, 1024px"
                  : "(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
              }
            />
          </button>
        ))}
      </div>
      {visibleCount < images.length && (
        <div ref={sentinelRef} className={styles.sentinel} />
      )}
      {activeImage && (
        <dialog
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveIndex(null);
          }}
          ref={viewer}
          className={styles.lightbox}
          onCancel={() => setActiveIndex(null)}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") move(1);
            if (event.key === "ArrowLeft") move(-1);
          }}
          onTouchStart={(event) => {
            touchStart.current =
              event.touches.length === 1 ? event.touches[0] : null;
          }}
          onTouchEnd={swipe}
          aria-label={activeImage.alt}
        >
          <button
            className={styles.close}
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close image viewer"
          >
            ×
          </button>
          <button
            className={styles.previous}
            type="button"
            onClick={() => move(-1)}
            disabled={activeIndex === 0}
            aria-label="Previous image"
          >
            ←
          </button>
          <div className={styles.lightboxImage}>
            <ImageComponent
              src={activeImage.src}
              alt={activeImage.alt}
              width={activeImage.width}
              height={activeImage.height}
              priority
              sizes="95vw"
            />
            <p aria-live="polite">{activeImage.alt}</p>
          </div>
          <button
            className={styles.next}
            type="button"
            onClick={() => move(1)}
            disabled={activeIndex === images.length - 1}
            aria-label="Next image"
          >
            →
          </button>
        </dialog>
      )}
    </>
  );
};

export default ImageWrapper;
