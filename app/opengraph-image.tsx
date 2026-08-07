import { ImageResponse } from "next/og";
import { SITE } from "@/lib/constants";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#050505",
          backgroundImage:
            "radial-gradient(circle at 50% 30%, #0d1f38 0%, #050505 65%)",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 96,
            color: "#f5f5f5",
            letterSpacing: 4,
            fontWeight: 600,
          }}
        >
          {SITE.name.toUpperCase()}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 26,
            textTransform: "uppercase",
            letterSpacing: 12,
            color: "#8fa6c9",
          }}
        >
          {SITE.tagline}
        </div>
      </div>
    ),
    { ...size },
  );
}
