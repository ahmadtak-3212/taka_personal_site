import { useState } from "react";
import { THEME } from "../../constants/theme";
import { VENTURES } from "../../constants/data";
import Page from "../Page";
import SecHeader from "../SecHeader";

function VentureCard({ v }) {
  const T = THEME;
  const [hov, setHov] = useState(false);

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: "#fff", borderRadius: 8, overflow: "hidden",
        boxShadow: hov ? "0 8px 32px rgba(0,0,0,0.14)" : "0 2px 12px rgba(0,0,0,0.07)",
        transition: "box-shadow 0.25s, transform 0.2s",
        transform: hov ? "translateY(-4px)" : "none",
        display: "flex", flexDirection: "column"
      }}
    >
      <a href={v.url} target="_blank" rel="noreferrer" style={{ display: "block", height: 190, overflow: "hidden", borderBottom: "1px solid #eef1f5" }}>
        <img src={v.img} alt={`${v.name} home page`}
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block", transition: "transform 0.3s", transform: hov ? "scale(1.04)" : "scale(1)" }}
          onError={e => { e.target.style.display = "none"; e.target.parentElement.style.background = "#e8eef5"; }} />
      </a>
      <div style={{ padding: "18px 20px", flex: 1, display: "flex", flexDirection: "column" }}>
        <h5 style={{ fontFamily: "'Raleway',sans-serif", fontWeight: 700, color: T.heading, marginBottom: 4, fontSize: "1rem" }}>{v.name}</h5>
        <div style={{ color: T.accent, fontSize: "0.75rem", fontWeight: 600, marginBottom: 10 }}>{v.role}</div>
        <p style={{ color: T.text, fontSize: "0.82rem", lineHeight: 1.75, flex: 1 }}>{v.desc}</p>
        <a href={v.url} target="_blank" rel="noreferrer" style={{
          display: "inline-flex", alignItems: "center", gap: 4,
          marginTop: 14, color: T.accent, fontSize: "0.75rem", fontWeight: 600,
          letterSpacing: 0.5, textTransform: "uppercase"
        }}>
          Visit {v.url.replace(/^https?:\/\//, "").replace(/\/$/, "")} →
        </a>
      </div>
    </div>
  );
}

export default function PageVentures({ isMobile }) {
  return (
    <Page isMobile={isMobile}>
      <div style={{ padding: isMobile ? "40px 18px 30px" : "60px 48px 40px" }}>
        <SecHeader title="Ventures" sub="Companies and products I am building." />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}>
          {VENTURES.map(v => <VentureCard key={v.name} v={v} />)}
        </div>
      </div>
    </Page>
  );
}
