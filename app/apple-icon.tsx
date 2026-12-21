import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#05060a", alignItems: "center", justifyContent: "center" }}>
        <svg width="132" height="132" viewBox="0 0 32 32">
          <path d="M8 24 16 8l8 16" fill="none" stroke="#6aa6f4" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M11.5 18h9" stroke="#6aa6f4" strokeWidth="2.2" strokeLinecap="round" opacity=".6" />
          <circle cx="16" cy="8" r="3" fill="#4cc9f0" />
          <circle cx="8" cy="24" r="2.6" fill="#8b5cf6" />
          <circle cx="24" cy="24" r="2.6" fill="#a3ff12" />
        </svg>
      </div>
    ),
    size,
  );
}
