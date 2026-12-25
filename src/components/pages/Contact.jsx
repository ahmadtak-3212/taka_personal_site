import { useState, useEffect, useRef } from "react";
import { THEME } from "../../constants/theme";
import Page from "../Page";
import SecHeader from "../SecHeader";

// Web3Forms access key. It is meant to be public: it only lets the form deliver to the
// inbox registered with it. While it is empty, Send opens the visitor's email app instead.
// hCaptcha site key that Web3Forms provides for its free plan.
const HCAPTCHA_SITEKEY = "50b2fe65-b00b-4b9e-ad62-3ba471098be2";
const WEB3FORMS_KEY = "6648ba3a-4d0b-4ebe-bb1a-3f36f4be5876";

export default function PageContact({ isMobile }) {
  const T = THEME;
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "", botcheck: "" });
  const [busy, setBusy] = useState(false);
  const [token, setToken] = useState("");
  const capBox = useRef(null), capId = useRef(null);

  // load hCaptcha once and draw its "I am human" box in the form
  useEffect(() => {
    if (!WEB3FORMS_KEY) return;
    let gone = false;
    const render = () => {
      if (gone || !capBox.current || capId.current !== null || !window.hcaptcha) return;
      capId.current = window.hcaptcha.render(capBox.current, {
        sitekey: HCAPTCHA_SITEKEY,
        callback: t => { setToken(t); setNote(""); },
        "expired-callback": () => setToken(""),
        "error-callback": () => setToken("")
      });
    };
    if (window.hcaptcha) render();
    else {
      let sc = document.getElementById("hcaptcha-api");
      if (!sc) {
        sc = document.createElement("script");
        sc.id = "hcaptcha-api"; sc.async = true; sc.defer = true;
        sc.src = "https://js.hcaptcha.com/1/api.js?render=explicit";
        document.head.appendChild(sc);
      }
      sc.addEventListener("load", render);
    }
    return () => { gone = true; capId.current = null; };
  }, []);
  const [note, setNote] = useState("");
  const set = k => e => setForm({ ...form, [k]: e.target.value });
  const send = async e => {
    e.preventDefault();
    if (busy) return;
    if (!form.name.trim() || !form.message.trim()) { setNote("Please add your name and a message."); return; }
    if (WEB3FORMS_KEY && !/^\S+@\S+\.\S+$/.test(form.email.trim())) { setNote("Please add an email address so Ahmad can reply."); return; }
    const subject = form.subject.trim() || `Message from ${form.name.trim()}`;
    if (!WEB3FORMS_KEY) {
      // no form service key yet: hand the message to the visitor's email app
      const body = `${form.message.trim()}\n\nFrom: ${form.name.trim()}${form.email.trim() ? ` <${form.email.trim()}>` : ""}`;
      window.location.href = `mailto:ahmadtak@mit.edu?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setNote("Your email app should now open with the message ready to send. If it doesn't, write to ahmadtak@mit.edu.");
      return;
    }
    if (!token) { setNote("Please tick the \"I am human\" box first."); return; }
    setBusy(true); setNote("Sending…");
    try {
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: WEB3FORMS_KEY, from_name: "ahmadtaka.com contact form", subject, name: form.name.trim(), email: form.email.trim(), message: form.message.trim(), botcheck: form.botcheck, "h-captcha-response": token })
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.success) throw new Error("send failed");
      setForm({ name: "", email: "", subject: "", message: "", botcheck: "" });
      setNote("Thanks, your message was sent.");
    } catch {
      setNote("Sorry, that didn't send. Please try again, or write to ahmadtak@mit.edu.");
    } finally {
      setBusy(false); setToken("");
      if (window.hcaptcha && capId.current !== null) window.hcaptcha.reset(capId.current);
    }
  };

  return (
    <Page bg={T.altBg} isMobile={isMobile}>
      <div style={{ padding: isMobile ? "40px 18px 30px" : "60px 48px 40px" }}>
        <SecHeader title="Contact" sub="Get in touch with Ahmad for collaboration, consulting, or just to say hello." />

        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1.6fr", gap: 48 }}>
          <div>
            <p style={{ color: T.text, fontSize: "0.88rem", lineHeight: 1.85, marginBottom: 28 }}>
              Whether you need a hardware engineer, an HCI researcher, or someone who can do both — Ahmad would love to connect.
            </p>
            {[ ["✉️", "Email", "ahmadtak@mit.edu"] ].map(([icon, label, value]) => (
              <div key={label} style={{ display: "flex", gap: 16, marginBottom: 22, alignItems: "flex-start" }}>
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: `${T.accent}18`, border: `1px solid ${T.accent}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem", flexShrink: 0 }}>{icon}</div>
                <div>
                  <div style={{ fontFamily: "'Raleway',sans-serif", fontWeight: 700, color: T.heading, fontSize: "0.88rem", marginBottom: 2 }}>{label}</div>
                  <div style={{ color: T.text, fontSize: "0.84rem" }}>{label === "Email" ? <a href="mailto:ahmadtak@mit.edu" style={{ color: T.accent }}>{value}</a> : value}</div>
                </div>
              </div>
            ))}
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              {[ ["in","https://www.linkedin.com/in/ahmad-taka-33920018b/"],["gh","https://github.com/ahmadtak-3212"] ].map(([l,h]) => (
                <a key={l} href={h} target="_blank" rel="noreferrer"
                  style={{ width: 36, height: 36, borderRadius: "50%", border: `1px solid #d4dfea`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.72rem", fontFamily: "'Raleway',sans-serif", fontWeight: 700, color: T.text, transition: "all 0.2s" }}
                  onMouseEnter={e => { e.currentTarget.style.background = T.accent; e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = T.accent; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = T.text; e.currentTarget.style.borderColor = "#d4dfea"; }}>
                  {l}
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={send} style={{ background: "#fff", borderRadius: 10, padding: 32, boxShadow: "0 4px 20px rgba(0,0,0,0.07)", border: "1px solid #eef1f5" }}>
            <h4 style={{ fontFamily: "'Raleway',sans-serif", fontWeight: 700, color: T.heading, marginBottom: 20, fontSize: "1rem" }}>Send a Message</h4>
            {/* hidden field that people never see; scripts that fill it in are dropped as spam */}
            <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" checked={!!form.botcheck} onChange={e => setForm({ ...form, botcheck: e.target.checked ? "1" : "" })} style={{ display: "none" }} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
              {[["Your Name","name","text"], ["Your Email","email","email"]].map(([ph,k,type]) => (
                <input key={ph} placeholder={ph} aria-label={ph} type={type} value={form[k]} onChange={set(k)} style={{ padding: "10px 14px", border: "1px solid #d4dfea", borderRadius: 6, fontSize: "0.82rem", fontFamily: "'Open Sans',sans-serif", color: T.textDark, outline: "none", width: "100%" }} />
              ))}
            </div>
            <input placeholder="Subject" aria-label="Subject" value={form.subject} onChange={set("subject")} style={{ width: "100%", padding: "10px 14px", border: "1px solid #d4dfea", borderRadius: 6, fontSize: "0.82rem", fontFamily: "'Open Sans',sans-serif", color: T.textDark, outline: "none", marginBottom: 16, display: "block" }} />
            <textarea placeholder="Message" aria-label="Message" value={form.message} onChange={set("message")} rows={5} style={{ width: "100%", padding: "10px 14px", border: "1px solid #d4dfea", borderRadius: 6, fontSize: "0.82rem", fontFamily: "'Open Sans',sans-serif", color: T.textDark, outline: "none", resize: "vertical", marginBottom: 20, display: "block" }} />
            {WEB3FORMS_KEY && <div ref={capBox} style={{ marginBottom: 18, minHeight: 78 }} />}
            <button type="submit" disabled={busy} style={{ padding: "10px 28px", background: T.accent, border: "none", color: "#fff", borderRadius: 50, fontFamily: "'Raleway',sans-serif", fontSize: "0.82rem", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer" }}
              onMouseEnter={e => e.currentTarget.style.background = "#0d7cbf"}
              onMouseLeave={e => e.currentTarget.style.background = T.accent}>
              Send Message
            </button>
            {note && <p role="status" style={{ marginTop: 14, marginBottom: 0, fontSize: "0.8rem", color: T.text }}>{note}</p>}
          </form>
        </div>
      </div>
    </Page>
  );
}
