import { ImageResponse } from "next/og";

export const alt = "Tandem Learner: Cambridge and Edexcel online tutor. Your first class is free.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#0B1E3C", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, color: "white" }}>
        <div style={{ display: "flex", alignItems: "center", marginBottom: 48 }}>
          <svg width="72" height="72" viewBox="0 0 64 64">
            <circle cx="22" cy="38" r="17" fill="none" stroke="#FFFFFF" strokeWidth="6" />
            <circle cx="42" cy="26" r="13" fill="none" stroke="#61D3CB" strokeWidth="6" />
          </svg>
          <div style={{ fontSize: 44, fontWeight: 700, marginLeft: 20 }}>Tandem Learner</div>
        </div>
        <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.1, display: "flex", flexWrap: "wrap" }}>
          Cambridge and Edexcel tutor. Live 1:1 online.
        </div>
        <div style={{ fontSize: 68, fontWeight: 800, color: "#61D3CB", marginTop: 8 }}>Your first class is free.</div>
      </div>
    ),
    size,
  );
}
