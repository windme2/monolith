import { readFile } from "node:fs/promises";
import { ImageResponse } from "next/og";
import { BRAND } from "@/config/brand";
import { HERO } from "@/data/site-content";

export const alt = `${BRAND.wordmark} | ${BRAND.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(
    process.cwd() + "/public/monolith-logo.svg",
    "base64",
  );
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background:
          "linear-gradient(180deg,#ffffff 0%,#eef7ff 70%,#d9ecff 100%)",
        color: "#0b2446",
        padding: 72,
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 4,
          background: "#0863d9",
          display: "flex",
        }}
      />
      <img
        src={"data:image/svg+xml;base64," + logo}
        width={270}
        height={109}
        alt="MONOLITH System Integration"
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 92,
          lineHeight: 1.02,
          letterSpacing: -3,
          fontWeight: 700,
        }}
      >
        <span>{HERO.views[0].title[0]}</span>
        <span style={{ color: "#0863d9" }}>{HERO.views[0].title[1]}</span>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 22,
          color: "#435d7b",
          letterSpacing: 3,
        }}
      >
        <span>WEBSITE DEMO</span>
        <span>{BRAND.name}</span>
      </div>
    </div>,
    size,
  );
}
