import { THEME } from "../../constants/theme";
import { EDU, EXP } from "../../constants/data";
import Page from "../Page";
import SecHeader from "../SecHeader";

function TlItem({ item }) {
  const T = THEME;
  const live = /present/i.test(item.period || "");
  const GREEN = "#2fb463";

  return (
    <div style={{ paddingLeft: 24, borderLeft: `2px solid ${T.accent}`, marginBottom: 28, position: "relative" }}>
      <div style={{ position: "absolute", left: -7, top: 4, width: 12, height: 12, borderRadius: "50%", background: live ? GREEN : T.accent, border: "2px solid #fff", boxShadow: `0 0 0 2px ${live ? GREEN : T.accent}`, animation: live ? "live-ring 1.8s ease-out infinite" : "none" }} />
      <span style={{ display: "inline-block", background: "#eef6fc", color: T.accent, fontSize: "0.72rem", padding: "2px 10px", borderRadius: 50, fontWeight: 600, marginBottom: 6 }}>{item.period}</span>
      {live && (
        <span title="Current role" style={{ display: "inline-flex", alignItems: "center", gap: 5, marginLeft: 8, color: GREEN, fontSize: "0.68rem", fontWeight: 700, letterSpacing: 0.5, textTransform: "uppercase", verticalAlign: "middle" }}>
          <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: "50%", background: GREEN, display: "inline-block", animation: "live-glow 1.8s ease-in-out infinite" }} />
          Now
        </span>
      )}
      <h5 style={{ fontFamily: "'Raleway',sans-serif", fontSize: "0.95rem", fontWeight: 700, color: T.heading, marginBottom: 2 }}>{item.title}</h5>
      <p style={{ color: T.accent, fontStyle: "italic", fontSize: "0.8rem", marginBottom: 8 }}>{item.place}</p>
      {item.bullets ? (
        <ul style={{ paddingLeft: 16 }}>
          {item.bullets.map((b, i) => (
            <li key={i} style={{ color: T.text, fontSize: "0.82rem", lineHeight: 1.8, marginBottom: 4, listStyleType: "disc" }}>{b}</li>
          ))}
        </ul>
      ) : (
        <p style={{ color: T.text, fontSize: "0.82rem", lineHeight: 1.8 }}>{item.desc}</p>
      )}
    </div>
  );
}

const LIVE_CSS = `
@keyframes live-ring { 0% { box-shadow: 0 0 0 2px #2fb463, 0 0 0 2px rgba(47,180,99,0.55); } 100% { box-shadow: 0 0 0 2px #2fb463, 0 0 0 11px rgba(47,180,99,0); } }
@keyframes live-glow { 0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(47,180,99,0.6); } 50% { opacity: 0.55; box-shadow: 0 0 6px 2px rgba(47,180,99,0.5); } }
@media (prefers-reduced-motion: reduce) { [style*="live-ring"], [style*="live-glow"] { animation: none !important; } }
`;

export default function PageResume({ isMobile }) {
  const T = THEME;

  return (
    <Page isMobile={isMobile}>
      <style>{LIVE_CSS}</style>
      <div style={{ padding: isMobile ? "40px 18px 30px" : "60px 48px 40px" }}>
        <SecHeader title="Resume" sub="Innovative and deadline-driven researcher with 3+ years of experience designing and developing digital systems from initial concept to final polished deliverable." />

        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 48 }}>
          <div>
            <h3 style={{ fontFamily: "'Raleway',sans-serif", fontSize: "1.1rem", fontWeight: 700, color: T.heading, marginBottom: 24, display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 28, height: 28, borderRadius: "50%", background: T.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", color: "#fff" }}>🎓</span>
              Education
            </h3>
            {EDU.map((e, i) => <TlItem key={i} item={e} />)}
          </div>
          <div>
            <h3 style={{ fontFamily: "'Raleway',sans-serif", fontSize: "1.1rem", fontWeight: 700, color: T.heading, marginBottom: 24, display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 28, height: 28, borderRadius: "50%", background: T.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", color: "#fff" }}>💼</span>
              Professional Experience
            </h3>
            {EXP.map((e, i) => <TlItem key={i} item={e} />)}
          </div>
        </div>
      </div>
    </Page>
  );
}
