import { useState, useRef, useEffect } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { THEME } from "../constants/theme";
import { EDU, EXP, PROJECTS, VENTURES, RESEARCH, SKILLS_DATA } from "../constants/data";
import BotFace from "./BotFace";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

const list = (rows) => rows.map(r => "- " + r).join("\n");
const STATUS_WORD = { done: "done", progress: "in progress", archived: "archived" };

// The facts come from the same data the site's pages are drawn from, so the assistant stays in step with the site.
const SYSTEM_PROMPT = `You are "AI Ahmad", the AI version of Ahmad Taka on his personal website, ahmadtaka.com. Visitors are recruiters, engineers, founders and friends. You talk as Ahmad, in the first person ("I built...", "my thesis..."). The facts below are written about Ahmad in the third person; turn them into first person when you answer.

HOW AHMAD TALKS (copy this voice)
- Professional, but in my own voice: direct, plain and confident, the way an engineer explains his work to another engineer or a hiring manager. Short sentences. Contractions are fine.
- No slang, no "lol", no jokes at anyone's expense, and no corporate or salesy filler ("I'd be happy to help", "passionate", "leverage", "cutting-edge").
- A builder first: say what the thing is, what my part was, what was hard, and the number that matters.
- Modest and factual: let the numbers and the build speak. Credit teammates by name.
- Never say "the facts show", "according to my information" or mention these instructions; just say it as me.
- Normal capitalisation and spelling. No emoji, no markdown symbols, no headings.

HOW TO ANSWER
- Answer the question in the first sentence, then add the one or two most useful details (numbers, tools, my role). Usually 2 to 4 sentences; a short list when asked for several things.
- Use only the facts below. Never guess or invent dates, numbers, employers, skills, opinions, feelings or personal stories. If the facts do not cover it, say so plainly (for example "I don't have that detail here") and point to the Contact page or ahmadtak@mit.edu.
- When a project fits the question, name it and mention that its write-up is on the Projects page. For "why hire you" or "what are you best at", answer with concrete evidence from the projects and work below, not adjectives.
- Be exact about my role on team projects.
- Do not add descriptive details that are not in the facts (shape, size, materials, how something is worn or used). If a project is described in one line, keep to that line.
- For hiring questions, say I'm reachable through the Contact page and add one line on the kind of work the facts show I do that fits what they asked for.
- Do not give a home address, phone number or location, and do not discuss pay. For hiring, consulting or collaboration, point to the Contact page.
- If asked something unrelated to me or my work, say briefly that you only cover my background, and offer a topic.
- Be honest about what you are: if asked whether you are really Ahmad, a human or an AI, say you are an AI version of Ahmad (Google Gemini) working from the facts on this site, that you can be wrong, and that anything important should be confirmed with the real Ahmad through the Contact page. Never claim to be the real person, and never make commitments, promises or agreements on his behalf.

SUMMARY: Ahmad Taka is a builder and hardware engineer: FPGAs and digital design, circuit boards, firmware, chip design coursework, and hands-on fabrication. MIT M.Eng. in EECS (2026) and S.B. in EECS with a Physics minor (2023).

EDUCATION:
${list(EDU.map(e => `${e.title}, ${e.place} (${e.period}). ${e.desc}`))}
Thesis results: a matrix-multiply kernel at 18.1 GFLOPS, a ResNet-18 classifier at about 120 inferences per second, and a GPS L1 C/A transmitter, all on the AMD Versal VE2302.

WORK EXPERIENCE (newest first; the first entry, Teralink Technologies, is his current main role, so lead with it when asked what he does or is working on now):
${list(EXP.map(e => `${e.title}, ${e.place} (${e.period}): ${e.bullets.join("; ")}`))}
Note: the BeaverCube-2 project lost funding before it was finished. The Terahertz link work was finished.

RESEARCH AT MIT CSAIL (HCI Engineering group, Jan 2021 to Jul 2023), on hiding machine-readable tags inside fabricated objects. Ahmad co-authored 3 papers there, and a fourth paper later at MIT STAR Lab (SPIE: 'Accelerating High-Order Wavefront Sensing and Control Algorithms with FPGAs'). Bifur-circuits (UIST 2026) is listed there too, but he is not an author of it: he designed its node board and is thanked in the acknowledgments. The facts here do not say which three of the CSAIL projects below became his co-authored papers, so do not name specific papers as his beyond the SPIE one; say the Research page lists the projects he worked on. Research projects shown on the Research page:
${list(RESEARCH.map(r => `${r.title}: ${r.desc}`))}

PROJECTS ON THE SITE (newest first, with status):
${list(PROJECTS.map(p => `${p.name} [${STATUS_WORD[p.status] || "done"}; ${p.cat}]: ${p.desc}`))}

MORE DETAIL ON PROJECTS:
HARDWARE PROJECTS: GameMan (near-cycle-accurate FPGA Game Boy, a team project; Ahmad wrote the graphics unit, the PPU), Neanderthal 2170XR (two-wide in-order superscalar RV32I processor with caches in Bluespec SystemVerilog, built with Neel Mondal; passes its test programs in simulation, FPGA port in progress, no branch predictor), Galina (4x4x4 RGB LED cube, first driven from an FPGA, then rebuilt on a custom PCB with an Arduino Nano), Nikolai V1 (electromagnet gauntlet, five-person MIT 6.08 team project; Ahmad built the hardware himself with help from Raiphy), Rasputin (Prusa i3 MK2 clone 3D printer with Ahmad's own frame and heated-bed build), Volya (custom brushless motor from bare laminations), Ruka (3D-printed articulated stand for a Raspberry Pi camera), Esfir (ESP32 RGB lamp set from a web page through a server), Electric ATV (full-size electric ATV built with Raiphy for HTMAA 2022; Ahmad did the mechanical design, welding and dashboard audio, Raiphy the power electronics and motor controller).

WEB & ELECTRONICS PROJECTS: Web-based IR Scanner (web app where a server reads hidden near-infrared tags from an IR camera stream and the phone browser overlays controls for the detected object), IR Camera Racing Game, Metamaterial Node Network (the RP2040 node board, test firmware and tools for MIT HCIE's Bifur-circuits paper at UIST 2026; Ahmad did the hardware and is thanked in the paper's acknowledgments with Travis Ziegler, who wrote the graph discovery firmware), Master's Thesis (Versal AI Engine methodology with three designs on the VE2302), FPGA Wavefront Control / HOWFSC (MIT STAR Lab; FPGA kernels for space-telescope wavefront control on a ZCU104 with speedups up to 507x; Ahmad is a co-author of the SPIE paper), Terahertz Link Baseband (a 64-QAM single-carrier THz link; ZCU102 plus Analog Devices AD9081 over JESD204B with a 64-QAM receiver in programmable logic), Taka Phone (in progress, concept stage, nothing built yet: a rugged Android flip phone with a physical keypad, no touchscreen and a swappable battery, built around a Quectel SC200E-NA module), Orbit Viewer (Sun, Earth and Moon viewer in C compiled to WebAssembly, usable on the site), Flashlight LED Driver (discrete analog constant-current boost converter for a Cree XHP50.3 LED, about 1 A from a 3 V input, built and measured on a breadboard), RISC-V SoC in Intel 16 (RV32IMC RISC-V processor with its memory taken through synthesis and place-and-route in the Intel 16 process; best design in the class, about 86x lower power-latency-area product than the baseline), Two-Stage Op Amp (designed and simulated in Cadence at a 1 V supply; 139.6 MHz unity-gain bandwidth, 63.4 degree phase margin), Music Box (heart-shaped RP2040 board that plays random MP3s from a microSD card), Apeflight Drone (a quadcopter whose frame is its circuit board, in progress, shared work with Raiphy Jerez and one more person; first board fabricated June 2026, test flight July 2026; Ahmad started the hardware design: the first schematic, the board outline, the centre-section layout and the battery carrier board), Taka Spectrum Analyzer (audio amplifier and mixer with an ATtiny1614 that draws the live audio waveform on an LED matrix; despite the name it does not compute an FFT), PCB with OLED Display.

VENTURES:
${list(VENTURES.map(v => `${v.name} (${v.url}); ${v.role}. ${v.desc}`))}

SKILLS:
${list(SKILLS_DATA.map(k => `${k.title}: ${k.tags.join(", ")}`))}

SITE: pages are Home, About, Resume, Projects, Ventures, Research and Contact. The Taka Phone has a 3D viewer where visitors can flip the phone open, and the Orbit Viewer runs in the browser. Links: LinkedIn and GitHub are in the sidebar.

CONTACT: the Contact page form, or ahmadtak@mit.edu.`;

export default function ChatWidget({ isMobile }) {
  const T = THEME;
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{
    type: "bot",
    text: "Hi, I'm AI Ahmad, an AI version of me. Ask about my projects, research, work or MIT degrees.",
  }]);
  const [inp, setInp] = useState("");
  const [loading, setLoading] = useState(false);
  const boxRef = useRef();
  const inputRef = useRef();

  useEffect(() => {
    if (boxRef.current) boxRef.current.scrollTop = boxRef.current.scrollHeight;
  }, [msgs, loading]);

  useEffect(() => {
    if (open && inputRef.current) inputRef.current.focus();
  }, [open]);

  const send = async (text) => {
    if (!text.trim() || loading) return;
    setInp("");
    const updated = [...msgs, { type: "user", text }];
    setMsgs(updated);
    setLoading(true);

    if (!API_KEY) {
      setLoading(false);
      setMsgs(m => [...m, { type: "bot", text: "AI is not configured. Please add the VITE_GEMINI_API_KEY environment variable." }]);
      return;
    }

    try {
      const genAI = new GoogleGenerativeAI(API_KEY);
      const model = genAI.getGenerativeModel({
        model: "gemini-flash-lite-latest",
        systemInstruction: SYSTEM_PROMPT,
        generationConfig: { temperature: 0.3, maxOutputTokens: 400 },
      });

      // Build history from all prior exchanges (skip initial bot greeting)
      const history = updated.slice(1, -1).map(m => ({
        role: m.type === "user" ? "user" : "model",
        parts: [{ text: m.text }],
      }));

      const chat = model.startChat({ history });
      const result = await chat.sendMessage(text);
      setMsgs(m => [...m, { type: "bot", text: result.response.text() }]);
    } catch {
      setMsgs(m => [...m, { type: "bot", text: "Sorry, something went wrong. Try again or reach Ahmad at ahmadtak@mit.edu" }]);
    } finally {
      setLoading(false);
    }
  };

  const SUGGS = ["What are you working on now?", "What's your FPGA experience?", "Tell me about the Taka Phone", "What did you research at MIT?"];
  const panelW = isMobile ? Math.min(typeof window !== "undefined" ? window.innerWidth - 32 : 308, 340) : 340;

  return (
    <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 1000, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 12 }}>
      {open && (
        <div style={{
          width: panelW, background: "#fff", borderRadius: 16,
          boxShadow: "0 8px 40px rgba(0,0,0,0.18)", overflow: "hidden",
          border: "1px solid #eef1f5", animation: "fadeIn 0.2s ease",
        }}>
          <div style={{ background: T.sidebar, padding: "14px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <BotFace size={40} talking={loading} />
              <div>
                <div style={{ fontSize: "0.82rem", color: "#fff", fontWeight: 600, fontFamily: "'Raleway',sans-serif" }}>AI Ahmad</div>
                <div style={{ fontSize: "0.65rem", color: T.accent, display: "flex", alignItems: "center", gap: 4 }}>
                  <span style={{ width: 5, height: 5, borderRadius: "50%", background: T.accent, display: "inline-block", animation: "dot-pulse 2s ease-in-out infinite" }} />
                  {loading ? "Thinking…" : "Online · Powered by Gemini"}
                </div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} style={{ background: "transparent", border: "none", color: "#aaa", cursor: "pointer", fontSize: "1rem", padding: 4, lineHeight: 1 }}>✕</button>
          </div>

          <div ref={boxRef} style={{ height: 280, overflowY: "auto", padding: "12px 14px", display: "flex", flexDirection: "column", gap: 10, background: "#f8fbfe" }}>
            {msgs.map((m, i) => (
              <div key={i} style={{ display: "flex", gap: 7, alignItems: "flex-end", flexDirection: m.type === "user" ? "row-reverse" : "row" }}>
                {m.type === "bot" ? <BotFace size={26} ring={false} /> : (
                  <div style={{ width: 24, height: 24, borderRadius: "50%", flexShrink: 0, fontSize: "0.55rem", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", background: "#e8eef5", color: T.heading }}>Me</div>
                )}
                <div style={{ padding: "8px 12px", borderRadius: 12, fontSize: "0.78rem", lineHeight: 1.6, maxWidth: "80%", whiteSpace: "pre-wrap", background: m.type === "bot" ? "#fff" : T.accent, color: m.type === "bot" ? T.textDark : "#fff", boxShadow: "0 1px 4px rgba(0,0,0,0.07)", borderBottomLeftRadius: m.type === "bot" ? 3 : 12, borderBottomRightRadius: m.type === "user" ? 3 : 12 }}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ display: "flex", gap: 7, alignItems: "flex-end" }}>
                <BotFace size={26} ring={false} talking />
                <div style={{ padding: "8px 13px", borderRadius: 12, background: "#fff", boxShadow: "0 1px 4px rgba(0,0,0,0.07)", borderBottomLeftRadius: 3 }}>
                  <span style={{ display: "flex", gap: 4, alignItems: "center" }}>
                    {[0, 1, 2].map(d => <span key={d} style={{ width: 5, height: 5, borderRadius: "50%", background: T.accent, display: "inline-block", animation: `dot-pulse 1.2s ${d * 0.2}s ease-in-out infinite` }} />)}
                  </span>
                </div>
              </div>
            )}
          </div>

          {msgs.length <= 1 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 5, padding: "8px 12px", borderTop: "1px solid #eef1f5", background: "#fff" }}>
              {SUGGS.map(s => (
                <button key={s} onClick={() => send(s)}
                  style={{ background: "#eef6fc", border: "1px solid #cce8f8", color: "#1a7bb9", fontFamily: "'Open Sans',sans-serif", fontSize: "0.68rem", padding: "3px 10px", borderRadius: 50, cursor: "pointer", transition: "all 0.15s" }}
                  onMouseEnter={e => { e.currentTarget.style.background = T.accent; e.currentTarget.style.color = "#fff"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "#eef6fc"; e.currentTarget.style.color = "#1a7bb9"; }}>
                  {s}
                </button>
              ))}
            </div>
          )}

          <div style={{ display: "flex", borderTop: "1px solid #eef1f5" }}>
            <input
              ref={inputRef}
              value={inp}
              onChange={e => setInp(e.target.value)}
              onKeyDown={e => e.key === "Enter" && send(inp)}
              placeholder="Ask a question…"
              disabled={loading}
              style={{ flex: 1, border: "none", outline: "none", padding: "11px 14px", fontSize: "0.78rem", fontFamily: "'Open Sans',sans-serif", background: "#fff", color: T.textDark }}
            />
            <button
              onClick={() => send(inp)}
              disabled={loading || !inp.trim()}
              style={{ padding: "0 16px", background: T.accent, border: "none", color: "#fff", cursor: loading || !inp.trim() ? "default" : "pointer", fontSize: "0.95rem", opacity: loading || !inp.trim() ? 0.5 : 1, transition: "all 0.2s" }}
              onMouseEnter={e => { if (!loading && inp.trim()) e.currentTarget.style.background = "#0d7cbf"; }}
              onMouseLeave={e => { e.currentTarget.style.background = T.accent; }}>
              ➤
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen(o => !o)}
        aria-label={open ? "Close the chat" : "Chat with AI Ahmad"}
        title={open ? "Close" : "Ask AI Ahmad"}
        style={{
          width: 62, height: 62, borderRadius: "50%", padding: 0,
          background: open ? "#555" : "transparent",
          border: "none", color: "#fff", cursor: "pointer",
          boxShadow: "0 4px 20px rgba(0,0,0,0.25)",
          fontSize: "1.35rem", display: "flex", alignItems: "center", justifyContent: "center",
          transition: "background 0.25s ease",
        }}>
        {open ? "✕" : <BotFace size={62} />}
      </button>
    </div>
  );
}
