"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  X,
} from "lucide-react";

import { siteConfig } from "@/config/site";

const photographs = [
  {
    src: siteConfig.images.hero,
    title: "The living room",
    description: "Traditional wooden seating and warm interiors.",
  },
  {
    src: siteConfig.images.livingRoom,
    title: "Living room details",
    description: "A welcoming space to unwind.",
  },
  {
    src: siteConfig.images.bedroom,
    title: "Air-conditioned bedroom",
    description: "A comfortable space to rest.",
  },
  {
    src: siteConfig.images.secondBedroom,
    title: "Second bedroom",
    description: "Additional space for your stay.",
  },
  {
    src: siteConfig.images.diningArea,
    title: "The dining area",
    description: "A place to share everyday moments.",
  },
  {
    src: siteConfig.images.dining,
    title: "Living and dining",
    description: "Connected spaces with traditional charm.",
  },
  {
    src: siteConfig.images.kitchen,
    title: "The kitchen",
    description: "Facilities for everyday meal preparation.",
  },
];

export default function PropertyGallery() {
  const [active, setActive] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const current = photographs[active];

  function openGallery(index: number) {
    setActive(index);
    dialogRef.current?.showModal();
  }

  function previous() {
    setActive(
      (index) =>
        (index - 1 + photographs.length) %
        photographs.length
    );
  }

  function next() {
    setActive(
      (index) => (index + 1) % photographs.length
    );
  }

  return (
    <section id="gallery" className="signature-gallery">
      <div className="section-kicker">
        <span />
        THE RESIDENCE
      </div>

      <div className="signature-gallery-heading">
        <h2 className="editorial-heading">
          Every corner.
          <br />
          <em>A little more home.</em>
        </h2>

        <p>
          Explore the living spaces, bedrooms, dining area
          and kitchen that make up your Colombo stay.
        </p>
      </div>

      <div className="signature-gallery-grid">
        {photographs.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            className={`signature-gallery-item ${
              index === 0 ? "gallery-feature" : ""
            }`}
            onClick={() => openGallery(index)}
            aria-label={`View ${photo.title}`}
          >
            <div className="signature-gallery-image">
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                sizes={
                  index === 0
                    ? "(max-width: 700px) 100vw, 55vw"
                    : "(max-width: 700px) 100vw, 28vw"
                }
              />

              <span className="gallery-expand">
                <ArrowUpRight size={20} />
              </span>
            </div>

            <div className="signature-gallery-caption">
              <span>
                {String(index + 1).padStart(2, "0")}
              </span>

              <strong>{photo.title}</strong>
            </div>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="signature-lightbox"
        aria-label="Property photograph gallery"
        data-lenis-prevent
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") previous();
          if (event.key === "ArrowRight") next();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            dialogRef.current?.close();
          }
        }}
      >
        <div className="lightbox-shell">
          <div className="lightbox-toolbar">
            <span>
              {active + 1} / {photographs.length}
            </span>

            <button
              type="button"
              aria-label="Close gallery"
              onClick={() => dialogRef.current?.close()}
            >
              <X size={26} />
            </button>
          </div>

          <div className="lightbox-image">
  <Image
    key={current.src}
    src={current.src}
    alt={current.title}
    fill
    sizes="100vw"
    className="cinematic-lightbox-photo"
  />
</div>

          <div className="lightbox-controls">
            <button
              type="button"
              onClick={previous}
              aria-label="Previous photograph"
            >
              <ArrowLeft size={23} />
            </button>

            <div aria-live="polite">
              <strong>{current.title}</strong>
              <p>{current.description}</p>
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next photograph"
            >
              <ArrowRight size={23} />
            </button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
