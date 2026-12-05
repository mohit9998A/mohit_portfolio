"use client";

import { Expand, Play } from "lucide-react";
import { useState } from "react";
import { MediaPreviewModal, type MediaPreviewPayload } from "@/components/ui/media-preview-modal";

type BaseProps = {
  payload: MediaPreviewPayload;
  buttonLabel: string;
  kind?: "video" | "image";
};

/** Shared on-site <dialog> trigger button for both demo videos and architecture images. */
export function MediaPreviewButton({ payload, buttonLabel, kind = "video" }: BaseProps) {
  const [preview, setPreview] = useState<MediaPreviewPayload | null>(null);
  const Icon = kind === "image" ? Expand : Play;

  return (
    <>
      <button
        type="button"
        onClick={() => setPreview(payload)}
        className="inline-flex h-10 w-full select-none items-center justify-center gap-2 whitespace-nowrap rounded-[2px] border border-accent/60 bg-accent-wash px-4 text-nav font-medium text-accent transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-on-accent xs:w-auto"
      >
        <Icon aria-hidden strokeWidth={1.75} className={kind === "video" ? "size-3.5 fill-current" : "size-3.5"} />
        <span>{buttonLabel}</span>
      </button>

      <MediaPreviewModal item={preview} onClose={() => setPreview(null)} />
    </>
  );
}

type VideoProps = {
  title: string;
  eyebrow: string;
  embedUrl: string;
  videoSrc?: string;
  posterUrl?: string;
  externalUrl: string;
  externalLabel: string;
};

/** Compact button that opens an on-site <dialog> video preview for Google Drive & native MP4 demos. */
export function VideoPreviewButton({
  title,
  eyebrow,
  embedUrl,
  videoSrc,
  posterUrl,
  externalUrl,
  externalLabel,
}: VideoProps) {
  return (
    <MediaPreviewButton
      buttonLabel="Preview Video"
      kind="video"
      payload={{
        eyebrow,
        title,
        externalUrl,
        externalLabel,
        slides: [
          videoSrc
            ? {
                kind: "video",
                label: "System Demo Video",
                src: videoSrc,
                poster: posterUrl,
                caption: "Original hardware & ANPR prototype demo video (from LinkedIn post).",
              }
            : {
                kind: "iframe",
                label: "System Demo Video",
                embedUrl,
                title: `${title} demo video`,
                aspect: embedUrl.includes("linkedin.com/embed") ? "post" : "video",
                caption: embedUrl.includes("linkedin.com/embed")
                  ? "Official LinkedIn demo post embed (loads on demand)."
                  : "Embedded Google Drive demo player (loads on demand).",
              },
        ],
      }}
    />
  );
}
