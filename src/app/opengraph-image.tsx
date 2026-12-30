import { ImageResponse } from "next/og";
import { portfolioData } from "@/data/portfolio";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";
export const alt = portfolioData.site.ogImageAlt;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0A0A0A",
          color: "#F5F5F5",
          padding: "56px 64px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              backgroundColor: "#F5F5F5",
              color: "#0A0A0A",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            {portfolioData.profile.initials}
          </div>
          <div
            style={{
              fontSize: "18px",
              letterSpacing: "3px",
              color: "#A3A3A3",
              fontWeight: 600,
            }}
          >
            REZYSEPTIANDA.COM
          </div>
        </div>

        {/* Center / Bottom Monumental Type */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 700,
              letterSpacing: "10px",
              color: "#A3A3A3",
            }}
          >
            REZY
          </div>
          <div
            style={{
              fontSize: "138px",
              fontWeight: 700,
              letterSpacing: "-4px",
              lineHeight: 0.9,
              color: "#F5F5F5",
            }}
          >
            SEPTIANDA
          </div>
        </div>

        {/* Bottom Hairline Footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #262626",
            paddingTop: "22px",
            fontSize: "18px",
            color: "#A3A3A3",
          }}
        >
          <div>{portfolioData.profile.role}</div>
          <div style={{ color: "#F5F5F5" }}>{portfolioData.profile.email}</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
