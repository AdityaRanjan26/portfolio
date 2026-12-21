import { ImageResponse } from "next/og";
import { ogFonts, ogNetwork, ogPhoto } from "@/lib/og";

export const alt = "Aditya Ranjan, AI/ML Engineer. Open to AI/ML internships.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  const [fonts, photo] = await Promise.all([ogFonts(), ogPhoto()]);
  const { pts, d } = ogNetwork(size.width, size.height);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#05060a",
          color: "#e6e9f2",
          fontFamily: "Geist",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background:
              "radial-gradient(700px 500px at 85% 30%, rgba(139,92,246,0.35), transparent 70%), radial-gradient(600px 400px at 95% 95%, rgba(76,201,240,0.25), transparent 70%)",
          }}
        />
        <svg width="1200" height="630" style={{ position: "absolute", inset: 0 }}>
          <path d={d} stroke="rgba(76,201,240,0.28)" strokeWidth="1.2" fill="none" />
          {pts.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={i % 9 === 0 ? 4 : 2.4} fill={i % 9 === 0 ? "#a3ff12" : i % 2 ? "#4cc9f0" : "#8b5cf6"} />
          ))}
        </svg>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", width: "100%" }}>
          <div style={{ display: "flex", fontFamily: "Geist Mono", fontSize: 20, letterSpacing: 3, color: "#8b93a7" }}>
            <span style={{ color: "#4cc9f0", marginRight: 16 }}>00</span> SYS://PORTFOLIO V3.0
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontFamily: "Unbounded", fontSize: 104, lineHeight: 0.9, letterSpacing: -4 }}>ADITYA</div>
              <div
                style={{
                  fontFamily: "Unbounded",
                  fontSize: 104,
                  lineHeight: 0.95,
                  letterSpacing: -4,
                  backgroundImage: "linear-gradient(100deg, #4cc9f0, #8b5cf6)",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                RANJAN
              </div>
              <div style={{ marginTop: 28, fontSize: 34, color: "#e6e9f2" }}>AI/ML Engineer & Builder</div>
              <div style={{ marginTop: 10, fontSize: 24, color: "#8b93a7" }}>
                RAG on local LLMs · Liquid neural networks · Risk engines
              </div>
            </div>
            <img
              src={photo}
              width={200}
              height={246}
              style={{ borderRadius: 14, objectFit: "cover", border: "1px solid rgba(139,147,167,0.35)" }}
              alt=""
            />
          </div>
          <div style={{ display: "flex", alignItems: "center", fontFamily: "Geist Mono", fontSize: 22, color: "#a3ff12" }}>
            <div style={{ width: 12, height: 12, borderRadius: 12, background: "#a3ff12", marginRight: 14 }} />
            Open to AI/ML internships
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
