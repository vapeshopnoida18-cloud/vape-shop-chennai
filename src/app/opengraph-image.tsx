import { ImageResponse } from "next/og";

export const alt =
  "Vape Shop Chennai — 100% Authentic Store & 30-Min Express Delivery";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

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
          backgroundColor: "#ffffff",
          padding: "56px 64px",
          borderTop: "12px solid #d3a916",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "999px",
                backgroundColor: "#0f2433",
                border: "3px solid #d3a916",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#d3a916",
                fontSize: "26px",
                fontWeight: 800,
              }}
            >
              VS
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "26px",
                  fontWeight: 800,
                  color: "#0f2433",
                  letterSpacing: "-0.02em",
                }}
              >
                VAPE SHOP
              </span>
              <span
                style={{
                  fontSize: "16px",
                  fontWeight: 800,
                  color: "#8a6b05",
                  letterSpacing: "0.14em",
                }}
              >
                CHENNAI
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              borderRadius: "999px",
              backgroundColor: "#fef9e7",
              border: "1px solid #d3a916",
              padding: "10px 20px",
              fontSize: "18px",
              fontWeight: 700,
              color: "#7c6106",
            }}
          >
            100% Authentic • QR Verified
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: "56px",
              fontWeight: 900,
              lineHeight: 1.1,
              color: "#0f2433",
              letterSpacing: "-0.03em",
              maxWidth: "960px",
            }}
          >
            <span>Vape Shop Chennai —&nbsp;</span>
            <span style={{ color: "#9a7808" }}>#1 Authentic Store</span>
            <span>&nbsp;&amp; 30-Min Fast Delivery</span>
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#475569",
              lineHeight: 1.4,
              maxWidth: "880px",
            }}
          >
            Genuine disposable vapes, refillable pod kits, coils &amp; imported
            nicotine salts delivered discreetly across T. Nagar, Anna Nagar,
            Adyar, Velachery &amp; OMR.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
          }}
        >
          {[
            "30–60 Min Express Dispatch",
            "Discreet Tamper-Evident Pack",
            "Adults 21+ Only",
          ].map((label) => (
            <div
              key={label}
              style={{
                borderRadius: "12px",
                backgroundColor: "#0f2433",
                color: "#ffffff",
                padding: "12px 22px",
                fontSize: "18px",
                fontWeight: 700,
                borderBottom: "4px solid #d3a916",
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
