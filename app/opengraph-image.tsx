import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Prince Gola — Senior Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0a0a0a",
          padding: "64px 72px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          color: "#ededed",
        }}
      >
        {/* Top row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            color: "#8a8a8a",
            letterSpacing: "-0.01em",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 40,
                height: 40,
                border: "1px solid #2a2a2a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 16,
                color: "#8a8a8a",
              }}
            >
              PG
            </div>
            <span>prince.gola</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 5,
                background: "#4ade80",
              }}
            />
            <span style={{ color: "#4ade80" }}>now</span>
            <span>— senior software engineer</span>
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div
            style={{
              fontSize: 96,
              fontWeight: 500,
              lineHeight: 0.95,
              letterSpacing: "-0.04em",
              color: "#ededed",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Building scalable</span>
            <span>
              backend systems
              <span style={{ color: "#4ade80" }}>.</span>
            </span>
          </div>
          <div
            style={{
              fontSize: 22,
              color: "#8a8a8a",
              letterSpacing: "-0.01em",
              lineHeight: 1.4,
            }}
          >
            5.5+ yrs · 100K+ users · 300+ enterprises · 50% cost ↓ · 70% perf ↑
          </div>
        </div>

        {/* Bottom row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 18,
            color: "#5a5a5a",
            borderTop: "1px solid #1f1f1f",
            paddingTop: 24,
          }}
        >
          <span>Prince Gola — Senior Software Engineer</span>
          <span>agola65@gmail.com</span>
        </div>
      </div>
    ),
    size
  );
}
