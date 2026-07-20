import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";
import { SITE_NAME } from "@/lib/constants";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const title = searchParams.get("title") ?? SITE_NAME;
  const description = searchParams.get("description") ?? "Digital Marketing & Creative Solutions";
  const category = searchParams.get("category") ?? "";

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
        {/* Grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(212,175,55,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.04) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Glow */}
        <div
          style={{
            position: "absolute",
            top: -180,
            right: -180,
            width: 500,
            height: 500,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(212,175,55,0.14) 0%, transparent 70%)",
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "52px 72px",
            height: "100%",
            position: "relative",
          }}
        >
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 9,
                background: "rgba(212,175,55,0.15)",
                border: "1px solid rgba(212,175,55,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
                <rect x="5" y="7" width="22" height="4" rx="1.5" fill="#D4AF37" />
                <rect x="14" y="11" width="4" height="14" rx="1.5" fill="#D4AF37" />
              </svg>
            </div>
            <span style={{ fontSize: 18, fontWeight: 700, color: "#FFFFFF" }}>
              Target Agency
            </span>
          </div>

          {/* Content */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {category && (
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#D4AF37",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                }}
              >
                {category}
              </span>
            )}
            <h1
              style={{
                fontSize: title.length > 40 ? 44 : 56,
                fontWeight: 800,
                color: "#FFFFFF",
                lineHeight: 1.15,
                letterSpacing: "-1.5px",
                margin: 0,
                maxWidth: 900,
              }}
            >
              {title}
            </h1>
            {description && (
              <p
                style={{
                  fontSize: 20,
                  color: "rgba(255,255,255,0.45)",
                  lineHeight: 1.5,
                  margin: 0,
                  maxWidth: 700,
                }}
              >
                {description.slice(0, 120)}
                {description.length > 120 ? "…" : ""}
              </p>
            )}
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
              targetagency.com.tr
            </span>
            <div
              style={{
                fontSize: 13,
                color: "#D4AF37",
                background: "rgba(212,175,55,0.1)",
                border: "1px solid rgba(212,175,55,0.2)",
                borderRadius: 20,
                padding: "4px 14px",
              }}
            >
              targetagency.com.tr
            </div>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
