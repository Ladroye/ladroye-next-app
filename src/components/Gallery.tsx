"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

type Props = {
  images: string[];
  alt: string;
};

export default function Gallery({ images, alt }: Props) {
  const safeImages = useMemo(() => images.filter(Boolean), [images]);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setActive(0);
    setOpen(false);
  }, [safeImages.length]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!safeImages.length) return;

      if (open) {
        if (e.key === "Escape") setOpen(false);
        if (e.key === "ArrowLeft") setActive((i) => (i - 1 + safeImages.length) % safeImages.length);
        if (e.key === "ArrowRight") setActive((i) => (i + 1) % safeImages.length);
      } else {
        if (e.key === "ArrowLeft") setActive((i) => (i - 1 + safeImages.length) % safeImages.length);
        if (e.key === "ArrowRight") setActive((i) => (i + 1) % safeImages.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [safeImages.length, open]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  if (!safeImages.length) {
    return (
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
        <div className="aspect-[16/10] bg-white/5" />
      </div>
    );
  }

  const clamped = Math.min(active, safeImages.length - 1);
  const current = safeImages[clamped];

  const goPrev = () => setActive((i) => (i - 1 + safeImages.length) % safeImages.length);
  const goNext = () => setActive((i) => (i + 1) % safeImages.length);

  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="relative block w-full text-left"
          aria-label="Ouvrir la galerie en plein écran"
        >
          <div className="relative aspect-[16/10] bg-white/5">
            <Image
              key={current}
              src={current}
              alt={alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 60vw"
              priority
            />
            <div className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white">
              Photo {clamped + 1}/{safeImages.length}
            </div>
            <div className="absolute right-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white">
              Plein écran
            </div>
          </div>
        </button>

        {safeImages.length > 1 ? (
          <div className="grid grid-cols-4 gap-2 p-3 sm:grid-cols-6">
            {safeImages.slice(0, 18).map((src, idx) => {
              const isActive = idx === clamped;

              return (
                <button
                  key={src + "::" + idx}
                  type="button"
                  onClick={() => setActive(idx)}
                  className={[
                    "relative aspect-square overflow-hidden rounded-xl bg-white/5 transition",
                    "focus:outline-none focus:ring-2 focus:ring-white/40",
                    isActive ? "ring-2 ring-white" : "ring-1 ring-white/15",
                  ].join(" ")}
                  aria-label={`Voir la photo ${idx + 1}`}
                  title={`Photo ${idx + 1}`}
                >
                  <Image src={src} alt={alt} fill className="object-cover" sizes="15vw" />
                  {isActive ? <div className="absolute inset-0 border-2 border-white/80" /> : null}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      {open ? (
        <div
          className="fixed inset-0 z-50 bg-black/90"
          role="dialog"
          aria-modal="true"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 py-4 text-white">
            <div className="text-sm font-medium">
              Photo {clamped + 1}/{safeImages.length}
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-xl bg-white/10 px-3 py-2 text-sm hover:bg-white/15"
            >
              Fermer (ESC)
            </button>
          </div>

          <button
            type="button"
            onClick={goPrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/15"
            aria-label="Photo précédente"
          >
            ‹
          </button>

          <button
            type="button"
            onClick={goNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/15"
            aria-label="Photo suivante"
          >
            ›
          </button>

          <div className="absolute inset-0 flex items-center justify-center px-4 pt-14 pb-28">
            <div className="relative w-full max-w-6xl">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-black">
                <Image
                  key={"fullscreen::" + current}
                  src={current}
                  alt={alt}
                  fill
                  className="object-contain"
                  sizes="100vw"
                  priority
                />
              </div>
            </div>
          </div>

          {safeImages.length > 1 ? (
            <div className="absolute inset-x-0 bottom-0 px-4 pb-4">
              <div className="mx-auto max-w-6xl overflow-x-auto">
                <div className="flex gap-2">
                  {safeImages.map((src, idx) => {
                    const isActive = idx === clamped;

                    return (
                      <button
                        key={"fs::" + src + "::" + idx}
                        type="button"
                        onClick={() => setActive(idx)}
                        className={[
                          "relative h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-white/5",
                          "focus:outline-none focus:ring-2 focus:ring-white/40",
                          isActive ? "ring-2 ring-white" : "ring-1 ring-white/15",
                        ].join(" ")}
                        aria-label={`Aller à la photo ${idx + 1}`}
                      >
                        <Image src={src} alt={alt} fill className="object-cover" sizes="96px" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
