import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Genzbrook AI. Flowing Intelligence.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const dataUrl = async (file: string) =>
  `data:image/png;base64,${(await readFile(join(process.cwd(), "public/brand", file))).toString("base64")}`;

export default async function OpenGraphImage() {
  const [mark, wordmark] = await Promise.all([dataUrl("genzbrook-mark.png"), dataUrl("genzbrook-wordmark.png")]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center",
          justifyContent: "center", background: "linear-gradient(135deg,#ffffff 45%,#eaf5fc 75%,#e3f7f4)", color: "#0B2A4A",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={mark} width={232} height={240} alt="" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={wordmark} width={573} height={70} alt="" style={{ marginTop: 34 }} />
        <div style={{ display: "flex", marginTop: 30, fontSize: 32, color: "#46607A" }}>
          Flowing Intelligence. AI Solutions &amp; Automation.
        </div>
      </div>
    ),
    size,
  );
}
