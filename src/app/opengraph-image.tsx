import { ImageResponse } from "next/og";
import { APP_VERSION, SITE_TAGLINE } from "@/lib/site";

export const alt = "CinemaCast — Private Cinema Streaming Solution";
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
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#05070D",
          backgroundImage:
            "radial-gradient(circle at 18% 12%, rgba(83,223,255,0.22), transparent 42%), radial-gradient(circle at 86% 88%, rgba(130,117,255,0.24), transparent 46%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top row: mark + wordmark */}
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 84,
              height: 84,
              borderRadius: 24,
              backgroundColor: "#101827",
              border: "2px solid rgba(83,223,255,0.55)",
            }}
          >
            <div
              style={{
                width: 0,
                height: 0,
                borderTop: "20px solid transparent",
                borderBottom: "20px solid transparent",
                borderLeft: "32px solid #53DFFF",
                marginLeft: 8,
              }}
            />
          </div>
          <div style={{ display: "flex", fontSize: 46, fontWeight: 700, letterSpacing: -1.5 }}>
            <span style={{ color: "#FFFFFF" }}>Cinema</span>
            <span style={{ color: "#53DFFF" }}>Cast</span>
          </div>
        </div>

        {/* Center copy */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 20,
              fontWeight: 600,
              letterSpacing: 5,
              color: "#53DFFF",
            }}
          >
            <div style={{ width: 44, height: 3, backgroundColor: "#53DFFF" }} />
            PRIVATE CINEMA STREAMING
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 22,
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -2.5,
              maxWidth: 960,
            }}
          >
            {SITE_TAGLINE}
          </div>
        </div>

        {/* Bottom row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontSize: 24,
              color: "#A1ADBF",
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: "#39D9A0" }} />
            Windows Desktop Application
            <div style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: "#3A4558" }} />
            Version {APP_VERSION}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 22,
              fontWeight: 600,
              color: "#53DFFF",
              border: "1.5px solid rgba(83,223,255,0.45)",
              borderRadius: 999,
              padding: "12px 26px",
            }}
          >
            QR access · Browser playback · Local network
          </div>
        </div>
      </div>
    ),
    size,
  );
}
