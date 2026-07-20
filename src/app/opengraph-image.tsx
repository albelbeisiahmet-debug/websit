import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_URL } from "@/lib/constants";

export const runtime = "edge";
export const alt = `${SITE_NAME} — Digital Marketing & Creative Solutions`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#0A0A0A",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Grid pattern */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(212,175,55,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.04) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Glow orb */}
        <div
          style={{
            position: "absolute",
            top: -200,
            right: -200,
            width: 600,
            height: 600,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 70%)",
          }}
        />

        {/* Bottom glow */}
        <div
          style={{
            position: "absolute",
            bottom: -100,
            left: -100,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 70%)",
          }}
        />

        {/* Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "60px 72px",
            height: "100%",
            position: "relative",
          }}
        >
          {/* Logo / Brand */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {/* T icon */}
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 10,
                background: "rgba(212,175,55,0.15)",
                border: "1px solid rgba(212,175,55,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
                <rect x="5" y="7" width="22" height="4" rx="1.5" fill="#D4AF37" />
                <rect x="14" y="11" width="4" height="14" rx="1.5" fill="#D4AF37" />
              </svg>
            </div>
            <span
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: "#FFFFFF",
                letterSpacing: "-0.5px",
              }}
            >
              Target Agency
            </span>
          </div>

          {/* Main headline */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 4,
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 2,
                  background: "rgba(212,175,55,0.6)",
                }}
              />
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#D4AF37",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                }}
              >
                Premium Digital Agency
              </span>
            </div>

            <h1
              style={{
                fontSize: 60,
                fontWeight: 800,
                color: "#FFFFFF",
                lineHeight: 1.1,
                letterSpacing: "-2px",
                margin: 0,
              }}
            >
              We Build Brands That{" "}
              <span style={{ color: "#D4AF37" }}>Dominate</span>
            </h1>

            <p
              style={{
                fontSize: 20,
                color: "rgba(255,255,255,0.5)",
                lineHeight: 1.5,
                margin: 0,
                maxWidth: 600,
              }}
            >
              Web development, branding, AI solutions &amp; digital marketing for ambitious brands.
            </p>
          </div>

          {/* Footer */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span style={{ fontSize: 15, color: "rgba(255,255,255,0.3)" }}>
              {SITE_URL}
            </span>
            <div
              style={{
                display: "flex",
                gap: 8,
              }}
            >
              {["Strategy", "Design", "AI", "Growth"].map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: 12,
                    color: "#D4AF37",
                    background: "rgba(212,175,55,0.1)",
                    border: "1px solid rgba(212,175,55,0.2)",
                    borderRadius: 20,
                    padding: "4px 12px",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
