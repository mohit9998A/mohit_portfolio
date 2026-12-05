"use client";

import { ArrowUpRight, Expand, Images, Play } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { useState } from "react";

import anprPredictionsImg from "@/assets/anpr-yolov8-predictions.jpg";
import anprResultsImg from "@/assets/anpr-yolov8-results.png";
import bonnAiDeskImg from "@/assets/linkedin-bonn-ai-400.jpg";
import bonnAiDevImg from "@/assets/linkedin-bonn-ai-dev.jpg";
import bonnAiGpuImg from "@/assets/linkedin-bonn-ai-gpu.jpg";
import joinedBonnImg from "@/assets/linkedin-joined-bonn.jpg";
import joinedBonnKitImg from "@/assets/linkedin-joined-bonn-kit.jpg";
import sihTeamImg from "@/assets/linkedin-sih-team-lead.jpg";
import sihTrophyImg from "@/assets/linkedin-sih-trophy.jpg";
import avatarImg from "@/assets/mohit-dutta-hero.jpg";
import patentRecordImg from "@/assets/patent-inpass-52-2025.jpg";
import { MediaPreviewModal, type MediaPreviewPayload } from "@/components/ui/media-preview-modal";
import { type LinkedInHighlight, linkedinHighlights } from "@/content/profile";
import styles from "./featured-highlights.module.css";

const BONN_DEMO_EMBED = "https://drive.google.com/file/d/12FJbg4q_SIzSrJvqCx8GObUMiM2-kjcy/preview";
const BONN_DEMO_VIEW = "https://drive.google.com/file/d/12FJbg4q_SIzSrJvqCx8GObUMiM2-kjcy/view";
const TOLL_VIDEO_SRC = "/videos/smart-toll-demo.mp4";

function LinkedInBrandIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="#0A66C2">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

type CardVisual = {
  cover: StaticImageData;
  videoSrc?: string;
  alt: string;
  objectPosition: string;
  categoryPill: string;
  stageTag: string;
  shortMetric: string;
  hasVideo: boolean;
  ctaButton: string;
};

const CARD_VISUALS: Record<string, CardVisual> = {
  "bonn-ai-400": {
    cover: bonnAiDevImg,
    alt: "Mohit Dutta engineering the local open-weight Enterprise Bonn AI assistant on dual monitors",
    objectPosition: "50% 24%",
    categoryPill: "Enterprise AI",
    stageTag: "3 Photos · Demo Video",
    shortMetric: "400+ Users · Multi-Agent & Voice",
    hasVideo: true,
    ctaButton: "Preview Media",
  },
  "joined-bonn": {
    cover: joinedBonnImg,
    alt: "Mohit Dutta standing beside the illuminated Bonn Nutrients headquarters sign",
    objectPosition: "50% 42%",
    categoryPill: "NOC -> PPO",
    stageTag: "2 Photos",
    shortMetric: "Jan 2026 NOC -> Jun 2026 PPO",
    hasVideo: false,
    ctaButton: "View Photos",
  },
  "sih-team-lead": {
    cover: sihTeamImg,
    alt: "Mohit Dutta leading his Chandigarh University hackathon team demonstrating the Smart Toll gantry prototype",
    objectPosition: "50% 18%",
    categoryPill: "Team Lead",
    stageTag: "2 Photos",
    shortMetric: "SIH Team Lead · Tekathon Winner",
    hasVideo: false,
    ctaButton: "View Photos",
  },
  "smart-toll-demo": {
    cover: anprPredictionsImg,
    videoSrc: `${TOLL_VIDEO_SRC}#t=0.8`,
    alt: "Original LinkedIn video demonstrating real-time YOLOv8s ANPR and ESP32 Smart Toll prototype",
    objectPosition: "50% 50%",
    categoryPill: "Live Video",
    stageTag: "Original Video",
    shortMetric: "50 Cars @ 80 km/h · Patent 52/2025",
    hasVideo: true,
    ctaButton: "Play Video",
  },
};

function buildModalPayload(post: LinkedInHighlight): MediaPreviewPayload {
  if (post.id === "bonn-ai-400") {
    return {
      eyebrow: post.tag,
      title: post.title,
      description: post.summary,
      externalUrl: post.href,
      externalLabel: "Open LinkedIn Post",
      secondaryUrl: BONN_DEMO_VIEW,
      secondaryLabel: "Open Video in Drive",
      slides: [
        {
          kind: "image",
          label: "Engineering Session",
          src: bonnAiDevImg,
          alt: "Mohit Dutta testing Bonn AI agentic prompts and model configurations locally",
          caption: "Testing multi-agent receptionist routing and local inference on dual screens.",
        },
        {
          kind: "image",
          label: "AI Workstation",
          src: bonnAiDeskImg,
          alt: "Local LLM server and training loss dashboard at Bonn desk",
          caption: "Self-hosted open-weight LLM workstation running at Bonn Nutrients.",
        },
        {
          kind: "image",
          label: "RTX GPU Node",
          src: bonnAiGpuImg,
          alt: "Dedicated GeForce RTX GPU workstation hosting private enterprise inference",
          caption: "On-premise GPU hardware powering private enterprise LLM inference.",
        },
        {
          kind: "iframe",
          label: "System Video Demo",
          embedUrl: BONN_DEMO_EMBED,
          title: "Bonn AI enterprise multi-agent system video demo",
          aspect: "video",
          caption: "Full system walkthrough of the 400+ user Bonn AI multi-agent assistant.",
        },
        {
          kind: "iframe",
          label: "LinkedIn Post",
          embedUrl: post.embedUrl,
          title: `${post.title} LinkedIn post embed`,
          aspect: "post",
          caption: "Original LinkedIn launch post with full caption and reactions.",
        },
      ],
    };
  }

  if (post.id === "joined-bonn") {
    return {
      eyebrow: post.tag,
      title: post.title,
      description: post.summary,
      externalUrl: post.href,
      externalLabel: "Open LinkedIn Post",
      slides: [
        {
          kind: "image",
          label: "At Bonn HQ",
          src: joinedBonnImg,
          alt: "Mohit Dutta beside the illuminated Bonn Nutrients wall sign",
          caption: "Joined Bonn Nutrients Pvt Ltd via on-campus placement (NOC Jan 2026 -> PPO June 2026).",
        },
        {
          kind: "image",
          label: "Onboarding Kit",
          src: joinedBonnKitImg,
          alt: "Bonn Nutrients onboarding apparel and stationery welcome kit",
          caption: "Bonn Nutrients engineering onboarding kit on joining day.",
        },
        {
          kind: "iframe",
          label: "LinkedIn Post",
          embedUrl: post.embedUrl,
          title: `${post.title} LinkedIn post embed`,
          aspect: "post",
          caption: "Original announcement post on LinkedIn.",
        },
      ],
    };
  }

  if (post.id === "sih-team-lead") {
    return {
      eyebrow: post.tag,
      title: post.title,
      description: post.summary,
      externalUrl: post.href,
      externalLabel: "Open LinkedIn Post",
      slides: [
        {
          kind: "image",
          label: "Team Hardware Demo",
          src: sihTeamImg,
          alt: "Team presenting the contactless toll gantry prototype and live vision software to faculty evaluators",
          caption: "Demonstrating the ESP32 + ANPR Smart Toll hardware prototype as Team Lead.",
        },
        {
          kind: "image",
          label: "Tekathon 4.0 Trophy",
          src: sihTrophyImg,
          alt: "Team holding the Chandigarh University Tekathon 4.0 Winners wooden trophy",
          caption: "Tekathon 4.0 Winner trophy representing Chandigarh University toward SIH.",
        },
        {
          kind: "iframe",
          label: "LinkedIn Post",
          embedUrl: post.embedUrl,
          title: `${post.title} LinkedIn post embed`,
          aspect: "post",
          caption: "Original SIH / Tekathon 4.0 milestone post on LinkedIn.",
        },
      ],
    };
  }

  return {
    eyebrow: post.tag,
    title: post.title,
    description: post.summary,
    externalUrl: post.href,
    externalLabel: "Open Original on LinkedIn",
    slides: [
      {
        kind: "video",
        label: "Original Video Demo",
        src: TOLL_VIDEO_SRC,
        poster: anprPredictionsImg.src,
        caption: "Original LinkedIn demo video: Contactless Smart Toll + real-time YOLOv8s ANPR.",
      },
      {
        kind: "image",
        label: "YOLOv8s ANPR Detections",
        src: anprPredictionsImg,
        alt: "YOLOv8s license plate detection validation batch predictions showing bounding boxes and confidences",
        caption: "Validation batch predictions from val_batch0_pred.jpg (95.19% peak mAP@50).",
      },
      {
        kind: "image",
        label: "Training Curves",
        src: anprResultsImg,
        alt: "YOLOv8s 140-epoch training loss and mAP curves",
        caption: "YOLOv8s training progression over 140 epochs on Tesla T4 GPU (results.png).",
      },
      {
        kind: "image",
        label: "Indian Patent 52/2025",
        src: patentRecordImg,
        alt: "Official inPASS Indian Patent record 52/2025 for Application 202511110608",
        caption: "Official Indian Patent Office (inPASS) publication record 52/2025 — App. 202511110608.",
      },
      {
        kind: "iframe",
        label: "LinkedIn Post",
        embedUrl: post.embedUrl,
        title: `${post.title} LinkedIn video post embed`,
        aspect: "post",
        caption: "Original LinkedIn post with reactions and full caption.",
      },
    ],
  };
}

export function FeaturedHighlights() {
  const [active, setActive] = useState<MediaPreviewPayload | null>(null);

  return (
    <section
      id="highlights"
      data-nav="highlights"
      aria-labelledby="highlights-title"
      className="section-space border-t border-line bg-raised"
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
          <div>
            <p className="label-mono inline-flex items-center gap-2 text-accent">
              <LinkedInBrandIcon className="size-3.5 shrink-0" />
              <span>Featured · Posts, Photos &amp; Video</span>
            </p>
            <h2 id="highlights-title" className="mt-2.5 text-display font-semibold">
              Featured Highlights.
            </h2>
          </div>
          <p className="max-w-[44ch] text-small text-fg-2">
            Real project photos and the original LinkedIn hardware demo video — click any card to inspect full media,
            play with sound, or view the LinkedIn post.
          </p>
        </div>

        <div className={styles.grid}>
          {linkedinHighlights.map((post) => {
            const visual = CARD_VISUALS[post.id];
            const payload = buildModalPayload(post);

            return (
              <article key={post.id} className={styles.card}>
                <div>
                  {/* Modern author + official LinkedIn icon header */}
                  <div className="flex items-center justify-between gap-2 px-3.5 pb-2.5 pt-3.5">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <div className="size-7 shrink-0 overflow-hidden rounded-full border border-black/10 bg-sunken">
                        <Image
                          src={avatarImg}
                          alt="Mohit Dutta avatar"
                          sizes="28px"
                          className="block h-full w-full object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-[0.8125rem] font-semibold leading-tight text-fg">
                          Mohit Dutta
                        </p>
                        <p className="truncate text-[0.6875rem] leading-tight text-fg-3">
                          {visual.categoryPill}
                        </p>
                      </div>
                    </div>

                    <a
                      href={post.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${post.title} on LinkedIn (opens in new tab)`}
                      className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors hover:bg-[#0A66C2]/10"
                    >
                      <LinkedInBrandIcon className="size-[18px]" />
                    </a>
                  </div>

                  {/* Inset rounded visual stage: inline looping LinkedIn video or crisp photo */}
                  <button
                    type="button"
                    onClick={() => setActive(payload)}
                    aria-label={
                      visual.videoSrc
                        ? `Play full LinkedIn demo video for ${post.title}`
                        : `Expand photo gallery for ${post.title}`
                    }
                    className={styles.mediaTrigger}
                  >
                    <div className={styles.mediaBox}>
                      {visual.videoSrc ? (
                        <video
                          src={visual.videoSrc}
                          poster={visual.cover.src}
                          aria-label={visual.alt}
                          autoPlay
                          muted
                          loop
                          playsInline
                          preload="metadata"
                          className={styles.mediaVisual}
                        />
                      ) : (
                        <Image
                          src={visual.cover}
                          alt={visual.alt}
                          placeholder="blur"
                          sizes="(min-width: 1080px) 280px, (min-width: 640px) 44vw, 92vw"
                          style={{ objectPosition: visual.objectPosition }}
                          className={styles.mediaVisual}
                        />
                      )}

                      <span
                        aria-hidden
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
                      />

                      <span className="pointer-events-none absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/65 px-2.5 py-1 text-[0.6875rem] font-medium text-white backdrop-blur-md">
                          {visual.videoSrc ? (
                            <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-[#60a5fa]" />
                          ) : (
                            <Images aria-hidden className="size-3 text-white/85" />
                          )}
                          {visual.stageTag}
                        </span>
                        <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-white/90 text-[#151719] shadow-sm backdrop-blur-sm">
                          {visual.hasVideo ? (
                            <Play aria-hidden className="size-3.5 fill-current pl-0.5" />
                          ) : (
                            <Expand aria-hidden strokeWidth={2} className="size-3.5" />
                          )}
                        </span>
                      </span>
                    </div>
                  </button>
                </div>

                {/* Clean modern body + bottom CTA footer */}
                <div className="flex flex-1 flex-col justify-between px-4 pb-4 pt-3.5">
                  <div>
                    <h3 className="min-h-[2.625rem] font-display text-[0.95rem] font-semibold leading-snug tracking-[-0.02em] text-fg">
                      {post.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-[0.8125rem] leading-relaxed text-fg-2">
                      {post.summary}
                    </p>
                  </div>

                  <div>
                    <p className="mt-3 flex items-center gap-1.5 truncate border-t border-black/[0.07] pt-2.5 text-[0.75rem] font-medium text-fg-3">
                      <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-[#0A66C2]" />
                      <span className="truncate">{visual.shortMetric}</span>
                    </p>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setActive(payload)}
                        className={
                          visual.videoSrc
                            ? "inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-[0.75rem] font-medium text-on-accent shadow-xs transition-colors hover:bg-accent-hover"
                            : "inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#f3f2ee] px-3 py-1.5 text-[0.75rem] font-medium text-fg transition-colors hover:bg-[#e8e5de]"
                        }
                      >
                        {visual.hasVideo ? (
                          <Play aria-hidden className="size-3 fill-current" />
                        ) : (
                          <Expand aria-hidden className="size-3 text-fg-2" />
                        )}
                        {visual.ctaButton}
                      </button>

                      <a
                        href={post.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-[36px] items-center gap-1 text-[0.8125rem] font-medium text-[#0A66C2] transition-colors hover:text-[#004182]"
                      >
                        <span>View Post</span>
                        <ArrowUpRight aria-hidden strokeWidth={1.75} className="arrow-nudge size-3.5 shrink-0" />
                        <span className="sr-only"> on LinkedIn (opens in a new tab)</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <MediaPreviewModal item={active} onClose={() => setActive(null)} />
      </div>
    </section>
  );
}
