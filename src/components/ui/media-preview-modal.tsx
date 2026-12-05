"use client";

import { ArrowUpRight, X } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import styles from "./media-preview-modal.module.css";

export type PreviewSlide =
  | {
      kind: "image";
      label: string;
      src: StaticImageData;
      alt: string;
      caption?: string;
    }
  | {
      kind: "video";
      label: string;
      src: string;
      poster?: string;
      caption?: string;
    }
  | {
      kind: "iframe";
      label: string;
      embedUrl: string;
      title: string;
      aspect?: "video" | "post";
      caption?: string;
    };

export type MediaPreviewPayload = {
  eyebrow: string;
  title: string;
  description?: string;
  externalUrl?: string;
  externalLabel?: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
  slides: PreviewSlide[];
};

type Props = {
  item: MediaPreviewPayload | null;
  onClose: () => void;
};

function MediaPreviewBody({
  item,
  titleId,
  onRequestClose,
}: {
  item: MediaPreviewPayload;
  titleId: string;
  onRequestClose: () => void;
}) {
  const [slideIndex, setSlideIndex] = useState(0);
  const slides = item.slides;
  const activeSlide = slides[slideIndex] ?? slides[0];

  return (
    <div className={styles.body}>
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-line px-4 py-3.5 sm:px-6">
        <div className="min-w-0">
          <p className="label-mono text-accent">{item.eyebrow}</p>
          <h1
            id={titleId}
            className="mt-1 font-display text-[1.125rem] font-semibold tracking-[-0.02em] text-fg sm:text-[1.25rem]"
          >
            {item.title}
          </h1>
        </div>
        <button
          type="button"
          autoFocus
          onClick={onRequestClose}
          aria-label="Close media preview"
          className="inline-flex size-10 shrink-0 items-center justify-center border border-line-strong text-fg-2 transition-colors hover:border-fg hover:text-fg"
        >
          <X aria-hidden strokeWidth={1.75} className="size-4" />
        </button>
      </header>

      {slides.length > 1 ? (
        <div
          className="flex flex-wrap gap-2 border-b border-line bg-sunken px-4 py-2.5 sm:px-6"
          role="group"
          aria-label="Preview media items"
        >
          {slides.map((slide, idx) => (
            <button
              key={slide.label}
              type="button"
              aria-pressed={idx === slideIndex}
              onClick={() => setSlideIndex(idx)}
              className={cn(
                "min-h-[36px] border px-3 py-1 text-[0.8125rem] font-medium transition-colors",
                idx === slideIndex
                  ? "border-accent bg-accent-wash text-fg"
                  : "border-line-strong bg-raised text-fg-2 hover:text-fg",
              )}
            >
              {slide.label}
            </button>
          ))}
        </div>
      ) : null}

      <div className="bg-sunken p-4 sm:p-6">
        {activeSlide?.kind === "image" ? (
          <div className="overflow-hidden border border-line bg-raised">
            <Image
              src={activeSlide.src}
              alt={activeSlide.alt}
              sizes="(min-width: 1024px) 920px, 92vw"
              className="mx-auto max-h-[62dvh] w-auto object-contain"
            />
          </div>
        ) : activeSlide?.kind === "video" ? (
          <div className="aspect-video w-full overflow-hidden border border-line bg-black">
            <video
              src={activeSlide.src}
              poster={activeSlide.poster}
              controls
              autoPlay
              playsInline
              preload="metadata"
              className="h-full w-full object-contain"
            />
          </div>
        ) : activeSlide?.kind === "iframe" ? (
          <div
            className={cn(
              "w-full overflow-hidden border border-line",
              activeSlide.aspect === "post" ? "h-[min(68dvh,42rem)] bg-white" : "aspect-video bg-black",
            )}
          >
            <iframe
              src={activeSlide.embedUrl}
              title={activeSlide.title}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              loading="lazy"
              className="h-full w-full border-0"
            />
          </div>
        ) : null}

        {activeSlide?.caption ? <p className="meta-mono mt-3 text-fg-2">{activeSlide.caption}</p> : null}
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-line px-4 py-3.5 sm:px-6">
        <p className="max-w-[54ch] text-small text-fg-2">
          {item.description ?? "If the embedded frame is blocked by browser privacy rules, use the external link."}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          {item.secondaryUrl ? (
            <a
              href={item.secondaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 border border-line-strong px-3.5 py-2 text-nav font-medium text-fg transition-colors hover:border-fg"
            >
              {item.secondaryLabel ?? "Open demo"}
              <ArrowUpRight aria-hidden strokeWidth={1.75} className="size-4" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}
          {item.externalUrl ? (
            <a
              href={item.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 bg-accent px-4 py-2 text-nav font-medium text-on-accent transition-colors hover:bg-accent-hover"
            >
              {item.externalLabel ?? "Open source post"}
              <ArrowUpRight aria-hidden strokeWidth={1.75} className="size-4" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}
        </div>
      </footer>
    </div>
  );
}

/**
 * Native <dialog> lightbox & video player:
 * - Opened via showModal() so browser manages inert background, top layer, Esc & focus return.
 * - Uses closedby="any" with pointerdown/pointerup fallback when closedBy is unsupported.
 */
export function MediaPreviewModal({ item, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (item && !dialog.open) {
      dialog.showModal();
    } else if (!item && dialog.open) {
      dialog.close();
    }
  }, [item]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e) && dialog.open) dialog.close();
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby={titleId}
      className={cn("tone-dark", styles.dialog)}
    >
      {item ? (
        <MediaPreviewBody
          key={item.title}
          item={item}
          titleId={titleId}
          onRequestClose={() => dialogRef.current?.close()}
        />
      ) : null}
    </dialog>
  );
}
