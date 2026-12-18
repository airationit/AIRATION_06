import { ImageResponse } from "next/og";

export const alt = "Hirance for Employers — find and hire the right people";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "72px",
          background: "linear-gradient(135deg, #f7faff 0%, #e8f1ff 100%)",
          color: "#0b1b3a",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: 660,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              color: "#125be8",
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: 0.2,
            }}
          >
            <span
              style={{
                width: 40,
                height: 40,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 12,
                background: "#125be8",
                color: "white",
                fontSize: 24,
              }}
            >
              H
            </span>
            Hirance for Employers
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 52,
              fontSize: 66,
              lineHeight: 1.08,
              fontWeight: 750,
              letterSpacing: -2,
            }}
          >
            <span>Find the right</span>
            <span style={{ color: "#125be8" }}>people, faster.</span>
          </div>
          <div
            style={{
              marginTop: 24,
              color: "#465674",
              fontSize: 25,
              lineHeight: 1.4,
            }}
          >
            Post jobs and connect with matched candidates.
          </div>
        </div>

        <div
          style={{
            width: 320,
            display: "flex",
            flexDirection: "column",
            gap: 18,
            padding: 28,
            border: "1px solid #d9e5f9",
            borderRadius: 24,
            background: "white",
            boxShadow: "0 20px 60px rgba(24, 74, 151, 0.12)",
          }}
        >
          <div style={{ color: "#66748e", fontSize: 18 }}>Candidate profile</div>
          <div style={{ color: "#10254b", fontSize: 29, fontWeight: 700 }}>
            Software Engineer
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginTop: 8,
              paddingTop: 18,
              borderTop: "1px solid #e8edf5",
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 24,
                background: "#eaf1ff",
                color: "#125be8",
                fontSize: 20,
                fontWeight: 700,
              }}
            >
              ✓
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ color: "#10254b", fontSize: 18, fontWeight: 700 }}>
                Relevant candidate
              </span>
              <span style={{ color: "#66748e", fontSize: 15 }}>
                Relevant skills and experience
              </span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginTop: 8,
              padding: "14px 18px",
              borderRadius: 12,
              background: "#125be8",
              color: "white",
              fontSize: 18,
              fontWeight: 700,
            }}
          >
            Meet your next hire
          </div>
        </div>
      </div>
    ),
    size,
  );
}
