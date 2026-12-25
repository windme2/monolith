import { readFile } from "node:fs/promises";
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const mark = await readFile(
    process.cwd() + "/public/monolith-mark.svg",
    "base64",
  );
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#ffffff",
      }}
    >
      <img
        src={"data:image/svg+xml;base64," + mark}
        width={120}
        height={120}
        alt=""
      />
    </div>,
    size,
  );
}
