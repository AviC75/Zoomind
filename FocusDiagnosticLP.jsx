// ============================================================
// ZOOMIND — Focus Diagnostic Landing Page (quiz-first)
// Stack: React + Tailwind (Lovable / Vite). Self-contained.
// Two CTAs: PRIMARY = "Diagnose your focus type" (quiz)
//           SECONDARY = "Buy now" (checkout)
// All styling is inline + one injected <style> block, so it
// renders correctly even without Tailwind configured.
//
// 🔧 SWAP THESE: QUIZ_URL, CHECKOUT_URL, and the OFFER/STATS
//    placeholder values below.
// ============================================================

import { useEffect } from "react";

// ─── Wire these up ──────────────────────────────────────────
const QUIZ_URL     = "#quiz";       // → your ADHD/focus quiz route
const CHECKOUT_URL = "#checkout";   // → your checkout / buy URL

const OFFER = {
  price:  "$49",
  was:    "$69",
  save:   "29%",
  guarantee: "60-day",
};
const STATS = {
  members:  "12,400+",
  rating:   "4.8",
  reviews:  "2,100+",
  questions: "8",
  minutes:  "~2",
};

// ─── Design tokens ──────────────────────────────────────────
const C = {
  bg: "#080c18", bg2: "#0d1628", bg3: "#060a14",
  blue: "#4f8ef7", blueDeep: "#1d4ed8", purple: "#7c3aed",
  card: "rgba(255,255,255,0.05)", border: "rgba(255,255,255,0.08)",
  text: "#94a3b8", textDim: "#64748b", white: "#ffffff",
};
const GLOW = "0 0 30px rgba(79,142,247,0.25)";

// ─── Injected styles (keyframes, pseudo-elements, hover, responsive) ──
const STYLES = `
.zd *{box-sizing:border-box}
.zd-grad{background:linear-gradient(135deg,#4f8ef7,#a78bfa);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}

/* entrance */
@keyframes zdRise{to{opacity:1;transform:none}}
.zd-rise{opacity:0;transform:translateY(16px);animation:zdRise .7s forwards}
.zd-d1{animation-delay:.05s}.zd-d2{animation-delay:.12s}.zd-d3{animation-delay:.2s}.zd-d4{animation-delay:.3s}.zd-d5{animation-delay:.42s}

@keyframes zdBlink{0%,100%{opacity:1}50%{opacity:.35}}
@keyframes zdBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@keyframes zdSpin{to{transform:rotate(360deg)}}
@keyframes zdPulse{0%{transform:scale(.85);opacity:.8}100%{transform:scale(1.25);opacity:0}}
@keyframes zdDraw{0%{stroke-dashoffset:600}55%{stroke-dashoffset:0}100%{stroke-dashoffset:-600}}
@keyframes zdFloat{0%{transform:translateY(0);opacity:0}10%{opacity:.5}90%{opacity:.5}100%{transform:translateY(-120vh);opacity:0}}
@keyframes zdRip{to{width:320px;height:320px;opacity:0}}

.zd-dot{width:7px;height:7px;border-radius:50%;background:#34d399;box-shadow:0 0 8px #34d399;animation:zdBlink 1.6s ease-in-out infinite}
.zd-orb{position:absolute;border-radius:50%;will-change:transform;transition:transform .6s cubic-bezier(.2,.8,.2,1)}
.zd-particles span{position:absolute;width:3px;height:3px;border-radius:50%;background:#4f8ef7;animation:zdFloat linear infinite}

/* PRIMARY quiz card */
.zd-quiz{position:relative;flex:1 1 360px;max-width:430px;padding:1.6px;border-radius:22px;cursor:pointer;
  background:linear-gradient(135deg,#4f8ef7,#7c3aed);box-shadow:0 0 60px rgba(79,142,247,.40);
  will-change:transform;transition:transform .18s ease,box-shadow .3s ease;text-decoration:none}
.zd-quiz::after{content:"";position:absolute;inset:-2px;border-radius:24px;padding:2px;z-index:0;
  background:conic-gradient(from 0deg,transparent,#4f8ef7,#7c3aed,transparent);
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);
  -webkit-mask-composite:xor;mask-composite:exclude;animation:zdSpin 6s linear infinite;opacity:.9}
.zd-quiz:hover{transform:translateY(-4px);box-shadow:0 0 90px rgba(79,142,247,.6)}
.zd-quiz-inner{position:relative;z-index:1;border-radius:20px;padding:1.5rem 1.6rem;overflow:hidden;
  background:linear-gradient(160deg,#101a30,#0b1322)}
.zd-tag{position:absolute;top:-12px;right:14px;z-index:3;font-size:.7rem;font-weight:700;letter-spacing:.03em;
  padding:.32rem .7rem;border-radius:999px;color:#0b1322;text-transform:uppercase;
  background:linear-gradient(135deg,#7dd3fc,#a78bfa);box-shadow:0 6px 18px rgba(79,142,247,.45);animation:zdBob 2.4s ease-in-out infinite}
.zd-ring{position:absolute;inset:-6px;border-radius:16px;border:1.5px solid rgba(79,142,247,.5);animation:zdPulse 2s ease-out infinite}
.zd-wave path{stroke:url(#zdwg);stroke-width:2;fill:none;stroke-linecap:round;stroke-dasharray:600;stroke-dashoffset:600;animation:zdDraw 2.4s ease-in-out infinite}
.zd-quiz .zd-arrow{transition:transform .25s ease}
.zd-quiz:hover .zd-arrow{transform:translateX(6px)}

/* SECONDARY buy card */
.zd-buy{position:relative;flex:1 1 240px;max-width:300px;border-radius:22px;cursor:pointer;overflow:hidden;text-decoration:none;
  background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.08);backdrop-filter:blur(20px);
  padding:1.5rem 1.4rem;display:flex;flex-direction:column;will-change:transform;
  transition:transform .18s ease,border-color .3s ease,background .3s ease}
.zd-buy:hover{transform:translateY(-4px);border-color:rgba(79,142,247,.4);background:rgba(255,255,255,.07)}
.zd-buy:hover .zd-buybtn{color:#fff;border-color:rgba(79,142,247,.45);background:rgba(79,142,247,.12)}

.zd-or{display:flex;flex-direction:column;align-items:center;justify-content:center;color:#64748b;font-weight:700;font-size:.8rem;padding:0 .2rem}
.zd-or .zd-line{width:1px;flex:1;background:linear-gradient(rgba(255,255,255,.08),transparent,rgba(255,255,255,.08))}

.zd-ripple{position:absolute;border-radius:50%;transform:translate(-50%,-50%);pointer-events:none;background:rgba(255,255,255,.4);animation:zdRip .6s ease-out forwards}

.zd-card{background:rgba(255,255,255,0.05);backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,0.08);border-radius:18px}
.zd-link{color:#cbd5e1;text-decoration:none;transition:color .2s}
.zd-link:hover{color:#fff}

@media(max-width:820px){
  .zd-or{flex-direction:row;width:100%;gap:.8rem;margin:.2rem 0}
  .zd-or .zd-line{height:1px;width:auto;flex:1;background:linear-gradient(90deg,transparent,rgba(255,255,255,.08),transparent)}
  .zd-hide-sm{display:none}
}
@media(prefers-reduced-motion:reduce){
  .zd-rise,.zd-quiz::after,.zd-tag,.zd-ring,.zd-wave path,.zd-particles span,.zd-dot{animation:none!important;opacity:1!important;transform:none!important}
}
`;

// ─── Shared bits ────────────────────────────────────────────
const Section = ({ children, style = {}, id }) => (
  <section id={id} style={{ position: "relative", overflow: "hidden", ...style }}>{children}</section>
);

const Orbs = () => (
  <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
    <div className="zd-orb" data-depth="0.04" style={{ top: "8%", left: "16%", width: 520, height: 520, background: "radial-gradient(circle,rgba(79,142,247,0.20),transparent 70%)", filter: "blur(60px)" }} />
    <div className="zd-orb" data-depth="0.07" style={{ bottom: "10%", right: "10%", width: 440, height: 440, background: "radial-gradient(circle,rgba(124,58,237,0.16),transparent 70%)", filter: "blur(80px)" }} />
    <div className="zd-orb" data-depth="0.10" style={{ top: "40%", left: "55%", width: 300, height: 300, background: "radial-gradient(circle,rgba(79,142,247,0.10),transparent 70%)", filter: "blur(70px)" }} />
  </div>
);

const Badge = ({ children }) => (
  <div className="zd-rise zd-d1" style={{ display: "inline-flex", alignItems: "center", gap: ".5rem", padding: ".5rem 1rem", borderRadius: 999, fontSize: ".85rem", fontWeight: 600, marginBottom: "1.6rem", color: "#93c5fd", background: "rgba(79,142,247,0.12)", border: "1px solid rgba(79,142,247,0.3)" }}>
    {children}
  </div>
);

// ─── Nav ────────────────────────────────────────────────────
const Nav = () => (
  <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "1rem 1.5rem", background: "rgba(8,12,24,0.85)", backdropFilter: "blur(20px)", borderBottom: `1px solid ${C.border}` }}>
    <div style={{ display: "flex", alignItems: "center", gap: ".5rem" }}>
      <div style={{ width: 28, height: 28, borderRadius: "50%", background: `linear-gradient(135deg, ${C.blue}, ${C.purple})` }} />
      <span style={{ color: C.white, fontWeight: 900, fontSize: "1.25rem", letterSpacing: "-0.02em" }}>Zoomind</span>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: ".75rem" }}>
      <a href={CHECKOUT_URL} className="zd-link zd-hide-sm" style={{ fontWeight: 600, fontSize: ".95rem" }}>Buy</a>
      <a href={QUIZ_URL} style={{ display: "inline-block", fontWeight: 700, color: "#fff", borderRadius: 999, padding: ".6rem 1.2rem", fontSize: ".95rem", textDecoration: "none", background: `linear-gradient(135deg, ${C.blue}, ${C.blueDeep})`, boxShadow: GLOW }}>
        Take the quiz →
      </a>
    </div>
  </nav>
);

// ─── Hero (two competing CTAs) ──────────────────────────────
const Hero = () => (
  <Section id="hero" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "7rem 1.5rem 4rem", background: `radial-gradient(ellipse at 50% -10%, rgba(79,142,247,0.18) 0%, ${C.bg} 65%)` }}>
    <Orbs />
    <div className="zd-particles" id="zd-particles" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} />

    <div style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: 880 }}>
      <Badge><span className="zd-dot" /> {STATS.members} people reset their focus this year</Badge>

      <h1 className="zd-rise zd-d2" style={{ fontSize: "clamp(2.6rem,6vw,4.6rem)", fontWeight: 900, lineHeight: 1.04, letterSpacing: "-0.02em", marginBottom: "1.1rem", color: C.white }}>
        Stop guessing why<br />you can't <span className="zd-grad">focus</span>.
      </h1>
      <p className="zd-rise zd-d3" style={{ fontSize: "clamp(1rem,1.5vw,1.2rem)", color: C.text, maxWidth: 560, margin: "0 auto 2.6rem", lineHeight: 1.6 }}>
        Two minutes tells you what's actually getting in your way — then exactly what to do about it. Or skip ahead if you already know.
      </p>

      <div className="zd-rise zd-d4" style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", justifyContent: "center", gap: "1.1rem", marginBottom: "1.4rem" }}>
        {/* PRIMARY — quiz */}
        <a href={QUIZ_URL} className="zd-quiz" id="zd-quiz" aria-label="Take the focus diagnostic quiz">
          <div className="zd-tag">Start here</div>
          <div className="zd-quiz-inner" style={{ textAlign: "left" }}>
            <div style={{ display: "flex", alignItems: "center", gap: ".9rem", marginBottom: "1rem" }}>
              <div style={{ position: "relative", flex: "none", width: 46, height: 46, borderRadius: 13, display: "grid", placeItems: "center", background: "rgba(79,142,247,.14)", border: "1px solid rgba(79,142,247,.35)" }}>
                <span className="zd-ring" />
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#7dd3fc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a4 4 0 0 0-4 4c0 .5.1 1 .3 1.4A4 4 0 0 0 6 11a4 4 0 0 0 .9 2.5A3.5 3.5 0 0 0 9 20a3 3 0 0 0 3 0 3 3 0 0 0 3 0 3.5 3.5 0 0 0 2.1-6.5A4 4 0 0 0 18 11a4 4 0 0 0-2.3-3.6c.2-.4.3-.9.3-1.4a4 4 0 0 0-4-4Z" /><path d="M12 2v18" /></svg>
              </div>
              <div>
                <div style={{ fontSize: ".74rem", fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", color: "#7dd3fc" }}>Free {STATS.minutes}-min diagnostic</div>
                <div style={{ fontSize: "1.32rem", fontWeight: 800, color: "#fff", lineHeight: 1.15, marginTop: ".1rem" }}>Diagnose your focus type</div>
              </div>
            </div>

            <p style={{ fontSize: ".86rem", color: C.text, margin: ".2rem 0 1rem", lineHeight: 1.45 }}>
              Answer {STATS.questions} quick questions. Get a personalized read on what's draining your focus — and the plan built for it.
            </p>

            <svg className="zd-wave" viewBox="0 0 300 30" preserveAspectRatio="none" style={{ height: 30, margin: ".2rem 0 1rem", width: "100%", opacity: .9 }}>
              <defs><linearGradient id="zdwg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4f8ef7" /><stop offset="1" stopColor="#a78bfa" /></linearGradient></defs>
              <path d="M0 15 H60 l8 -11 l9 22 l8 -16 l7 10 H150 l8 -8 l8 8 H300" />
            </svg>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: ".85rem 1.1rem", borderRadius: 13, fontWeight: 800, fontSize: "1rem", color: "#fff", background: `linear-gradient(135deg, ${C.blue}, ${C.blueDeep})`, boxShadow: "0 0 26px rgba(79,142,247,.4)" }}>
              <span>Take the quiz</span><span className="zd-arrow">→</span>
            </div>
            <div style={{ display: "flex", gap: "1rem", marginTop: ".9rem", fontSize: ".75rem", color: C.textDim }}>
              <span><b style={{ color: "#cbd5e1" }}>{STATS.questions}</b> questions</span>
              <span><b style={{ color: "#cbd5e1" }}>{STATS.minutes}</b> min</span>
              <span><b style={{ color: "#cbd5e1" }}>No</b> email to start</span>
            </div>
          </div>
        </a>

        <div className="zd-or"><div className="zd-line" /><span style={{ padding: ".4rem 0" }}>or</span><div className="zd-line" /></div>

        {/* SECONDARY — buy now */}
        <a href={CHECKOUT_URL} className="zd-buy" id="zd-buy" aria-label="Buy Zoomind now" style={{ textAlign: "left" }}>
          <div style={{ fontSize: ".74rem", fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", color: C.textDim }}>Already know what you need?</div>
          <div style={{ fontSize: "1.2rem", fontWeight: 800, color: "#e8edf6", marginTop: ".15rem" }}>Buy Zoomind</div>
          <p style={{ fontSize: ".84rem", color: C.text, margin: ".5rem 0 auto", lineHeight: 1.45 }}>The full 30-day focus reset — supplement + guided program. Free shipping, {OFFER.guarantee} guarantee.</p>
          <div style={{ display: "flex", alignItems: "baseline", gap: ".5rem", margin: "1.1rem 0 .9rem" }}>
            <span style={{ fontSize: "1.7rem", fontWeight: 900, color: "#fff" }}>{OFFER.price}</span>
            <span style={{ fontSize: ".95rem", color: C.textDim, textDecoration: "line-through" }}>{OFFER.was}</span>
            <span style={{ fontSize: ".7rem", fontWeight: 700, color: "#34d399", background: "rgba(52,211,153,.12)", border: "1px solid rgba(52,211,153,.3)", padding: ".18rem .5rem", borderRadius: 999 }}>SAVE {OFFER.save}</span>
          </div>
          <div className="zd-buybtn" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: ".5rem", padding: ".8rem 1rem", borderRadius: 13, fontWeight: 700, fontSize: ".95rem", color: "#cbd5e1", background: "rgba(255,255,255,.05)", border: `1px solid ${C.border}`, transition: "all .25s ease" }}>
            <span>Buy now</span><span>→</span>
          </div>
        </a>
      </div>

      <div className="zd-rise zd-d5" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "1.4rem 2rem", marginTop: "1.8rem", color: C.textDim, fontSize: ".82rem" }}>
        <span style={{ display: "flex" }}>
          {[0, 1, 2, 3].map((i) => (
            <i key={i} style={{ width: 26, height: 26, borderRadius: "50%", marginLeft: i ? -8 : 0, border: `2px solid ${C.bg}`, background: `linear-gradient(135deg, ${C.blue}, ${C.purple})` }} />
          ))}
        </span>
        <span><span style={{ color: "#fbbf24", letterSpacing: 1 }}>★★★★★</span> <b style={{ color: "#cbd5e1" }}>{STATS.rating}</b>/5 from {STATS.reviews} reviews</span>
        <span><b style={{ color: "#cbd5e1" }}>{OFFER.guarantee}</b> money-back guarantee</span>
      </div>
    </div>
  </Section>
);

// ─── Problem / agitation ────────────────────────────────────
const PROBLEMS = [
  { icon: "🌀", t: "Starting is the hard part", s: "You know what to do — you just can't get moving." },
  { icon: "📱", t: "Pulled in every direction", s: "Notifications, tabs, and quick checks that eat the day." },
  { icon: "🪫", t: "Crashing by mid-afternoon", s: "Energy and attention gone before the real work is done." },
  { icon: "🔁", t: "Same loop, every day", s: "Big intentions in the morning, scattered by night." },
];
const ProblemSection = () => (
  <Section style={{ padding: "7rem 1.5rem", background: `linear-gradient(180deg, ${C.bg} 0%, ${C.bg2} 100%)` }}>
    <div style={{ maxWidth: 1000, margin: "0 auto", textAlign: "center" }}>
      <h2 style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 900, color: C.white, letterSpacing: "-0.02em", marginBottom: ".9rem" }}>
        Sound <span className="zd-grad">familiar?</span>
      </h2>
      <p style={{ color: C.text, fontSize: "1.1rem", maxWidth: 560, margin: "0 auto 3rem" }}>
        Most focus problems aren't about willpower. They're about which system is broken — and that's exactly what the quiz pinpoints.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "1rem" }}>
        {PROBLEMS.map((p) => (
          <div key={p.t} className="zd-card" style={{ padding: "1.4rem", textAlign: "left" }}>
            <div style={{ fontSize: "1.8rem", marginBottom: ".7rem" }}>{p.icon}</div>
            <div style={{ color: C.white, fontWeight: 700, fontSize: "1.02rem", marginBottom: ".35rem" }}>{p.t}</div>
            <div style={{ color: C.textDim, fontSize: ".9rem", lineHeight: 1.5 }}>{p.s}</div>
          </div>
        ))}
      </div>
    </div>
  </Section>
);

// ─── How the quiz works ─────────────────────────────────────
const STEPS = [
  { n: "1", t: "Answer 8 questions", s: "Quick, honest taps about your focus, energy, and daily patterns. Takes about two minutes." },
  { n: "2", t: "Get your focus type", s: "We match your answers to one of five focus profiles — and the specific things holding you back." },
  { n: "3", t: "See your reset plan", s: "A personalized 30-day plan, plus the Zoomind protocol built for your profile." },
];
const HowItWorksSection = () => (
  <Section id="how" style={{ padding: "7rem 1.5rem", background: C.bg2 }}>
    <div style={{ maxWidth: 1000, margin: "0 auto", textAlign: "center" }}>
      <h2 style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 900, color: C.white, letterSpacing: "-0.02em", marginBottom: ".9rem" }}>
        How the <span className="zd-grad">diagnostic</span> works
      </h2>
      <p style={{ color: C.text, fontSize: "1.1rem", maxWidth: 560, margin: "0 auto 3rem" }}>No sign-up to start. Just answers and a clear next step.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: "1.2rem" }}>
        {STEPS.map((s) => (
          <div key={s.n} className="zd-card" style={{ padding: "1.8rem 1.5rem", textAlign: "left" }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, display: "grid", placeItems: "center", fontWeight: 900, color: "#fff", marginBottom: "1rem", background: `linear-gradient(135deg, ${C.blue}, ${C.purple})`, boxShadow: GLOW }}>{s.n}</div>
            <div style={{ color: C.white, fontWeight: 800, fontSize: "1.15rem", marginBottom: ".5rem" }}>{s.t}</div>
            <div style={{ color: C.text, fontSize: ".95rem", lineHeight: 1.55 }}>{s.s}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: "2.6rem" }}>
        <a href={QUIZ_URL} style={{ display: "inline-block", fontWeight: 800, color: "#fff", borderRadius: 999, padding: "1rem 2.2rem", fontSize: "1.1rem", textDecoration: "none", background: `linear-gradient(135deg, ${C.blue}, ${C.blueDeep})`, boxShadow: "0 0 60px rgba(79,142,247,0.45)" }}>
          Start the {STATS.minutes}-min quiz →
        </a>
      </div>
    </div>
  </Section>
);

// ─── What you get ───────────────────────────────────────────
const BENEFITS = [
  { icon: "🎯", t: "Your focus profile", s: "Know exactly which of the five focus types you are." },
  { icon: "🧠", t: "Zoomind protocol", s: "A daily supplement routine matched to your profile." },
  { icon: "📅", t: "30-day reset plan", s: "Structured daily steps that build real momentum." },
  { icon: "📈", t: "Progress tracking", s: "Simple check-ins so you can see the change." },
];
const BenefitsSection = () => (
  <Section style={{ padding: "7rem 1.5rem", background: `linear-gradient(180deg, ${C.bg2} 0%, ${C.bg} 100%)` }}>
    <div style={{ maxWidth: 1000, margin: "0 auto", textAlign: "center" }}>
      <h2 style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 900, color: C.white, letterSpacing: "-0.02em", marginBottom: ".9rem" }}>
        What you <span className="zd-grad">walk away with</span>
      </h2>
      <p style={{ color: C.text, fontSize: "1.1rem", maxWidth: 560, margin: "0 auto 3rem" }}>The quiz is free. The plan is built for you.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "1rem" }}>
        {BENEFITS.map((b) => (
          <div key={b.t} className="zd-card" style={{ padding: "1.5rem", textAlign: "left" }}>
            <div style={{ fontSize: "1.8rem", marginBottom: ".7rem" }}>{b.icon}</div>
            <div style={{ color: C.white, fontWeight: 700, fontSize: "1.05rem", marginBottom: ".35rem" }}>{b.t}</div>
            <div style={{ color: C.textDim, fontSize: ".9rem", lineHeight: 1.5 }}>{b.s}</div>
          </div>
        ))}
      </div>
    </div>
  </Section>
);

// ─── Testimonials ───────────────────────────────────────────
const TESTIMONIALS = [
  { q: "The quiz nailed it. I was the “scattered starter” type and the plan finally made my mornings work.", n: "Jordan M.", r: "Designer", c: C.blue },
  { q: "I stopped guessing what supplement to take. Two weeks in and my afternoons aren't a write-off anymore.", n: "Priya S.", r: "Founder", c: C.purple },
  { q: "Simple, honest, and it actually pointed me somewhere. Worth the two minutes.", n: "Marcus T.", r: "Engineer", c: "#34d399" },
];
const TestimonialsSection = () => (
  <Section style={{ padding: "7rem 1.5rem", background: C.bg }}>
    <div style={{ maxWidth: 1000, margin: "0 auto", textAlign: "center" }}>
      <h2 style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 900, color: C.white, letterSpacing: "-0.02em", marginBottom: "3rem" }}>
        People who stopped <span className="zd-grad">guessing</span>
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "1.2rem" }}>
        {TESTIMONIALS.map((t) => (
          <div key={t.n} className="zd-card" style={{ padding: "1.8rem", textAlign: "left" }}>
            <div style={{ color: "#fbbf24", letterSpacing: 1, marginBottom: ".9rem" }}>★★★★★</div>
            <p style={{ color: "#e2e8f0", fontSize: ".98rem", lineHeight: 1.6, marginBottom: "1.3rem" }}>“{t.q}”</p>
            <div style={{ display: "flex", alignItems: "center", gap: ".7rem" }}>
              <div style={{ width: 38, height: 38, borderRadius: "50%", background: `linear-gradient(135deg, ${t.c}, ${t.c}88)` }} />
              <div>
                <div style={{ color: C.white, fontWeight: 700, fontSize: ".92rem" }}>{t.n}</div>
                <div style={{ color: C.textDim, fontSize: ".82rem" }}>{t.r}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </Section>
);

// ─── Pricing / Buy ──────────────────────────────────────────
const INCLUDES = ["30-day Zoomind supply", "Personalized reset plan", "Daily focus protocol", "Progress tracker", `${OFFER.guarantee} money-back guarantee`, "Free shipping"];
const PricingSection = () => (
  <Section id="buy" style={{ padding: "7rem 1.5rem", background: `linear-gradient(180deg, ${C.bg} 0%, ${C.bg2} 100%)` }}>
    <div style={{ maxWidth: 560, margin: "0 auto", textAlign: "center" }}>
      <h2 style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 900, color: C.white, letterSpacing: "-0.02em", marginBottom: ".9rem" }}>
        Ready to <span className="zd-grad">start now?</span>
      </h2>
      <p style={{ color: C.text, fontSize: "1.1rem", margin: "0 auto 2.5rem" }}>Skip the quiz and get the full reset. Backed by a {OFFER.guarantee} guarantee.</p>

      <div className="zd-card" style={{ padding: "2.2rem", textAlign: "left", border: "1px solid rgba(79,142,247,0.25)", boxShadow: "0 0 50px rgba(79,142,247,0.18)" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: ".7rem", marginBottom: "1.4rem" }}>
          <span style={{ fontSize: "2.6rem", fontWeight: 900, color: "#fff" }}>{OFFER.price}</span>
          <span style={{ fontSize: "1.1rem", color: C.textDim, textDecoration: "line-through" }}>{OFFER.was}</span>
          <span style={{ fontSize: ".75rem", fontWeight: 700, color: "#34d399", background: "rgba(52,211,153,.12)", border: "1px solid rgba(52,211,153,.3)", padding: ".25rem .6rem", borderRadius: 999 }}>SAVE {OFFER.save}</span>
        </div>
        <div style={{ display: "grid", gap: ".7rem", marginBottom: "1.8rem" }}>
          {INCLUDES.map((it) => (
            <div key={it} style={{ display: "flex", alignItems: "center", gap: ".6rem", color: "#cbd5e1", fontSize: ".95rem" }}>
              <span style={{ color: C.blue, fontWeight: 900 }}>✓</span> {it}
            </div>
          ))}
        </div>
        <a href={CHECKOUT_URL} style={{ display: "block", textAlign: "center", fontWeight: 800, color: "#fff", borderRadius: 14, padding: "1rem", fontSize: "1.1rem", textDecoration: "none", background: `linear-gradient(135deg, ${C.blue}, ${C.blueDeep})`, boxShadow: "0 0 40px rgba(79,142,247,0.4)" }}>
          Buy now — {OFFER.price} →
        </a>
        <p style={{ textAlign: "center", marginTop: "1rem", fontSize: ".82rem", color: C.textDim }}>
          Not sure yet? <a href={QUIZ_URL} className="zd-link" style={{ color: "#93c5fd", fontWeight: 700 }}>Take the free quiz first →</a>
        </p>
      </div>
    </div>
  </Section>
);

// ─── FAQ ────────────────────────────────────────────────────
const FAQS = [
  { q: "Do I have to buy anything to take the quiz?", a: "No. The diagnostic is completely free and you can start without entering an email. You'll get your focus type at the end." },
  { q: "How long does the quiz take?", a: `About ${STATS.minutes} minutes — ${STATS.questions} short questions, no long forms.` },
  { q: "What is Zoomind?", a: "A daily focus supplement paired with a 30-day reset program. The quiz matches the right protocol to your focus type." },
  { q: "What if it doesn't work for me?", a: `Every purchase is backed by a ${OFFER.guarantee} money-back guarantee. If it's not for you, you get a full refund.` },
];
const FAQSection = () => (
  <Section style={{ padding: "7rem 1.5rem", background: C.bg2 }}>
    <div style={{ maxWidth: 720, margin: "0 auto" }}>
      <h2 style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 900, color: C.white, letterSpacing: "-0.02em", marginBottom: "2.5rem", textAlign: "center" }}>
        Common <span className="zd-grad">questions</span>
      </h2>
      <div style={{ display: "grid", gap: "1rem" }}>
        {FAQS.map((f) => (
          <div key={f.q} className="zd-card" style={{ padding: "1.4rem 1.6rem" }}>
            <div style={{ color: C.white, fontWeight: 700, fontSize: "1.05rem", marginBottom: ".5rem" }}>{f.q}</div>
            <div style={{ color: C.text, fontSize: ".95rem", lineHeight: 1.6 }}>{f.a}</div>
          </div>
        ))}
      </div>
    </div>
  </Section>
);

// ─── Final CTA ──────────────────────────────────────────────
const FinalCTA = () => (
  <Section style={{ padding: "9rem 1.5rem", textAlign: "center", background: `radial-gradient(ellipse at 50% 10%, rgba(79,142,247,0.22) 0%, ${C.bg} 65%)` }}>
    <Orbs />
    <div style={{ position: "relative", zIndex: 10, maxWidth: 720, margin: "0 auto" }}>
      <div style={{ fontSize: "3.5rem", marginBottom: "1.5rem" }}>🧠</div>
      <h2 style={{ fontSize: "clamp(2.2rem,5vw,3.6rem)", fontWeight: 900, color: C.white, letterSpacing: "-0.02em", marginBottom: "1.2rem", lineHeight: 1.1 }}>
        Your brain isn't broken.<br /><span className="zd-grad">Find out what to reset.</span>
      </h2>
      <p style={{ fontSize: "1.2rem", color: C.text, maxWidth: 480, margin: "0 auto 2.4rem" }}>
        Two minutes to your focus type. No email to start, no commitment.
      </p>
      <a href={QUIZ_URL} style={{ display: "inline-block", fontWeight: 800, color: "#fff", borderRadius: 999, padding: "1.1rem 2.6rem", fontSize: "1.2rem", textDecoration: "none", background: `linear-gradient(135deg, ${C.blue}, ${C.blueDeep})`, boxShadow: "0 0 70px rgba(79,142,247,0.5)" }}>
        Diagnose your focus type →
      </a>
      <p style={{ marginTop: "1.3rem", fontSize: ".85rem", color: C.textDim }}>
        or <a href={CHECKOUT_URL} className="zd-link" style={{ color: "#93c5fd", fontWeight: 700 }}>buy Zoomind now for {OFFER.price}</a>
      </p>
    </div>
  </Section>
);

// ─── Footer ─────────────────────────────────────────────────
const Footer = () => (
  <footer style={{ padding: "3rem 1.5rem", textAlign: "center", background: C.bg3, borderTop: `1px solid ${C.border}` }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: ".5rem", marginBottom: "1.2rem" }}>
      <div style={{ width: 24, height: 24, borderRadius: "50%", background: `linear-gradient(135deg, ${C.blue}, ${C.purple})` }} />
      <span style={{ color: C.white, fontWeight: 900, fontSize: "1.1rem" }}>Zoomind</span>
    </div>
    <p style={{ fontSize: ".78rem", maxWidth: 440, margin: "0 auto", lineHeight: 1.6, color: C.textDim }}>
      The Zoomind Focus Reset is a wellness and habit-building program. It is not a medical treatment, therapy, or clinical intervention. Results may vary. Always consult a healthcare professional for medical concerns.
    </p>
    <div style={{ marginTop: "1.8rem", display: "flex", justifyContent: "center", gap: "2rem", fontSize: ".8rem" }}>
      <a href="/privacy" className="zd-link">Privacy</a>
      <a href="/terms" className="zd-link">Terms</a>
      <a href={CHECKOUT_URL} className="zd-link">Buy Zoomind →</a>
    </div>
    <p style={{ marginTop: "1.4rem", fontSize: ".75rem", color: "#1e293b" }}>© 2026 Zoomind. All rights reserved.</p>
  </footer>
);

// ─── Sticky mobile CTA ──────────────────────────────────────
const StickyCTA = () => (
  <div className="zd-sticky" style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 50, padding: "1rem", background: "rgba(8,12,24,0.95)", backdropFilter: "blur(20px)", borderTop: `1px solid ${C.border}` }}>
    <a href={QUIZ_URL} style={{ display: "block", width: "100%", padding: "1rem", borderRadius: 12, color: "#fff", fontWeight: 800, textAlign: "center", fontSize: "1rem", textDecoration: "none", background: `linear-gradient(135deg, ${C.blue}, ${C.blueDeep})`, boxShadow: GLOW }}>
      Take the free quiz →
    </a>
  </div>
);

// ─── Page export ────────────────────────────────────────────
export default function FocusDiagnosticLP() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";

    // particles
    const pc = document.getElementById("zd-particles");
    if (pc && !pc.childNodes.length) {
      for (let i = 0; i < 22; i++) {
        const s = document.createElement("span");
        s.style.left = Math.random() * 100 + "%";
        s.style.bottom = "-10px";
        const dur = 8 + Math.random() * 10;
        s.style.animationDuration = dur + "s";
        s.style.animationDelay = -Math.random() * dur + "s";
        s.style.opacity = String(0.15 + Math.random() * 0.35);
        const sz = 2 + Math.random() * 2;
        s.style.width = s.style.height = sz + "px";
        pc.appendChild(s);
      }
    }

    // cursor parallax on orbs
    const hero = document.getElementById("hero");
    const orbs = Array.from(document.querySelectorAll(".zd-orb"));
    const onMove = (e) => {
      const cx = e.clientX / window.innerWidth - 0.5;
      const cy = e.clientY / window.innerHeight - 0.5;
      orbs.forEach((o) => {
        const d = parseFloat(o.dataset.depth || "0.05") * 100;
        o.style.transform = `translate(${cx * d}px,${cy * d}px)`;
      });
    };
    hero && hero.addEventListener("mousemove", onMove);

    // magnetic cards
    const cleanups = [];
    const magnetic = (el, strength) => {
      if (!el) return;
      const mm = (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${x * strength}px,${y * strength}px) translateY(-4px)`;
      };
      const ml = () => { el.style.transform = ""; };
      el.addEventListener("mousemove", mm);
      el.addEventListener("mouseleave", ml);
      cleanups.push(() => { el.removeEventListener("mousemove", mm); el.removeEventListener("mouseleave", ml); });
    };
    magnetic(document.getElementById("zd-quiz"), 0.06);
    magnetic(document.getElementById("zd-buy"), 0.05);

    // click ripple
    const ripple = (host, e) => {
      const r = host.getBoundingClientRect();
      const s = document.createElement("span");
      s.className = "zd-ripple";
      s.style.left = e.clientX - r.left + "px";
      s.style.top = e.clientY - r.top + "px";
      s.style.width = s.style.height = "8px";
      host.appendChild(s);
      setTimeout(() => s.remove(), 600);
    };
    const quizInner = document.querySelector("#zd-quiz .zd-quiz-inner");
    const buy = document.getElementById("zd-buy");
    const onQuizClick = (e) => quizInner && ripple(quizInner, e);
    const onBuyClick = (e) => buy && ripple(buy, e);
    const quizEl = document.getElementById("zd-quiz");
    quizEl && quizEl.addEventListener("click", onQuizClick);
    buy && buy.addEventListener("click", onBuyClick);

    return () => {
      hero && hero.removeEventListener("mousemove", onMove);
      cleanups.forEach((c) => c());
      quizEl && quizEl.removeEventListener("click", onQuizClick);
      buy && buy.removeEventListener("click", onBuyClick);
    };
  }, []);

  return (
    <div className="zd" style={{ background: C.bg, minHeight: "100vh", fontFamily: "'Inter', system-ui, -apple-system, sans-serif", color: C.text }}>
      <style>{STYLES}</style>
      <Nav />
      <Hero />
      <ProblemSection />
      <HowItWorksSection />
      <BenefitsSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <FinalCTA />
      <Footer />
      <StickyCTA />
    </div>
  );
}
