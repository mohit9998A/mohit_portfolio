import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Mohit Dutta — AI/ML Engineer building Generative AI, Agentic AI and enterprise LLM systems.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Hub-and-spoke schematic echoing the hero figure (no text, so no font dependency inside the SVG).
const SCHEMATIC = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 500">
  <g fill="none" stroke="#c4c0b6" stroke-width="2.5">
    <path d="M130 84 V156 Q130 166 140 166 H250 Q260 166 260 176 V250"/>
    <path d="M390 84 V156 Q390 166 380 166 H270 Q260 166 260 176 V250"/>
    <path d="M260 250 H78"/><path d="M260 250 H442"/>
    <path d="M260 250 V324 Q260 334 250 334 H140 Q130 334 130 344 V416"/>
    <path d="M260 250 V324 Q260 334 270 334 H380 Q390 334 390 344 V416"/>
  </g>
  <path d="M260 250 H442" stroke="#2857d9" stroke-width="3.5"/>
  <rect x="254" y="160" width="12" height="12" fill="#151719"/>
  <rect x="254" y="328" width="12" height="12" fill="#151719"/>
  <g fill="#ffffff" stroke="#c4c0b6" stroke-width="2.5">
    <rect x="60" y="56" width="140" height="56" rx="3"/>
    <rect x="320" y="56" width="140" height="56" rx="3"/>
    <rect x="8" y="222" width="140" height="56" rx="3"/>
    <rect x="60" y="388" width="140" height="56" rx="3"/>
    <rect x="320" y="388" width="140" height="56" rx="3"/>
  </g>
  <rect x="372" y="222" width="140" height="56" rx="3" fill="#eaf0ff" stroke="#2857d9" stroke-width="3"/>
  <rect x="184" y="214" width="152" height="72" rx="3" fill="#171a1d"/>
  <g fill="#d6d3cb">
    <rect x="76" y="72" width="48" height="6"/><rect x="76" y="88" width="88" height="8"/>
    <rect x="336" y="72" width="48" height="6"/><rect x="336" y="88" width="96" height="8"/>
    <rect x="24" y="238" width="48" height="6"/><rect x="24" y="254" width="92" height="8"/>
    <rect x="76" y="404" width="48" height="6"/><rect x="76" y="420" width="80" height="8"/>
    <rect x="336" y="404" width="48" height="6"/><rect x="336" y="420" width="90" height="8"/>
  </g>
  <rect x="388" y="238" width="48" height="6" fill="#2857d9"/><rect x="388" y="254" width="96" height="8" fill="#9db3f0"/>
  <rect x="200" y="232" width="56" height="6" fill="#858b91"/><rect x="200" y="250" width="96" height="10" fill="#f5f3ee"/>
</svg>`;

export default async function OpengraphImage() {
  const fontDir = join(process.cwd(), "assets", "fonts");
  const [soraSemibold, soraRegular, plexMono] = await Promise.all([
    readFile(join(fontDir, "sora-latin-600-normal.woff")),
    readFile(join(fontDir, "sora-latin-400-normal.woff")),
    readFile(join(fontDir, "ibm-plex-mono-latin-500-normal.woff")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#f5f3ee",
          padding: "64px 72px",
          fontFamily: "Sora",
          color: "#151719",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 690 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
            <span style={{ fontSize: 30, fontWeight: 600, letterSpacing: -1 }}>MD</span>
            <span style={{ fontSize: 26, color: "#858b91" }}>/</span>
            <span style={{ fontFamily: "Plex Mono", fontSize: 17, letterSpacing: 1.5, color: "#545b63" }}>
              SYSTEMS ENGINEERING
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 96, fontWeight: 600, letterSpacing: -4.5, lineHeight: 1 }}>Mohit Dutta</span>
            <span style={{ marginTop: 28, fontSize: 34, fontWeight: 400, color: "#545b63", lineHeight: 1.32 }}>
              AI/ML Engineer — Generative AI, Agentic AI and enterprise LLM systems.
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 12, height: 12, background: "#2857d9" }} />
            <span style={{ fontFamily: "Plex Mono", fontSize: 17, letterSpacing: 1.5, color: "#545b63" }}>
              CHANDIGARH, INDIA
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "flex-end" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- rendered by Satori, not the browser */}
          <img
            alt=""
            width={330}
            height={317}
            src={`data:image/svg+xml;utf8,${encodeURIComponent(SCHEMATIC)}`}
          />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Sora", data: soraSemibold, weight: 600, style: "normal" },
        { name: "Sora", data: soraRegular, weight: 400, style: "normal" },
        { name: "Plex Mono", data: plexMono, weight: 500, style: "normal" },
      ],
    },
  );
}
