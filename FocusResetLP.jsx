// ============================================================
// ZOOMIND — 30-Day Focus Reset Landing Page
// Stack: React + Tailwind (Lovable / Vite)
// Drop this into your Lovable project as a page component.
// Form is webhook-ready — swap the console.log in handleSubmit
// for your n8n / GoHighLevel / WhatsApp webhook endpoint.
// ============================================================

import { useState, useEffect } from "react";

// ─── Design tokens ─────────────────────────────────────────
const C = {
  bg:       "#080c18",
  bg2:      "#0d1628",
  bg3:      "#060a14",
  blue:     "#4f8ef7",
  blueDeep: "#1d4ed8",
  purple:   "#7c3aed",
  card:     "rgba(255,255,255,0.05)",
  border:   "rgba(255,255,255,0.08)",
  borderBlue: "rgba(79,142,247,0.25)",
  text:     "#94a3b8",
  textDim:  "#64748b",
  white:    "#ffffff",
};

const GLOW   = `0 0 30px rgba(79,142,247,0.25)`;
const GLOW_L = `0 0 50px rgba(79,142,247,0.4)`;

// ─── Shared components ──────────────────────────────────────
const Glass = ({ children, className = "", style = {}, onClick }) => (
  <div
    onClick={onClick}
    className={`rounded-2xl ${className}`}
    style={{
      background: C.card,
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      border: `1px solid ${C.border}`,
      ...style,
    }}
  >
    {children}
  </div>
);

const Badge = ({ children }) => (
  <div
    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6"
    style={{ background: "rgba(79,142,247,0.12)", border: `1px solid rgba(79,142,247,0.3)`, color: "#93c5fd" }}
  >
    {children}
  </div>
);

const GradientText = ({ children }) => (
  <span
    style={{
      background: `linear-gradient(135deg, ${C.blue}, #a78bfa)`,
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    }}
  >
    {children}
  </span>
);

const BlueBtn = ({ href, children, large = false, className = "" }) => (
  <a
    href={href}
    className={`inline-block font-bold text-white rounded-full transition-all hover:scale-105 hover:opacity-95 ${large ? "px-10 py-5 text-xl" : "px-7 py-3.5 text-base"} ${className}`}
    style={{
      background: `linear-gradient(135deg, ${C.blue}, ${C.blueDeep})`,
      boxShadow: large ? `0 0 60px rgba(79,142,247,0.45)` : GLOW,
    }}
  >
    {children}
  </a>
);

const GhostBtn = ({ href, children }) => (
  <a
    href={href}
    className="inline-block font-semibold rounded-full px-7 py-3.5 text-base transition-all hover:opacity-80"
    style={{ background: C.card, border: `1px solid ${C.border}`, color: "#cbd5e1" }}
  >
    {children}
  </a>
);

// ─── Background orbs ────────────────────────────────────────
const Orbs = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    <div
      className="absolute rounded-full"
      style={{
        top: "15%", left: "20%",
        width: 500, height: 500,
        background: `radial-gradient(circle, rgba(79,142,247,0.18), transparent 70%)`,
        filter: "blur(60px)",
      }}
    />
    <div
      className="absolute rounded-full"
      style={{
        bottom: "20%", right: "15%",
        width: 400, height: 400,
        background: `radial-gradient(circle, rgba(124,58,237,0.12), transparent 70%)`,
        filter: "blur(80px)",
      }}
    />
  </div>
);

// ─── SECTION 0 — Nav ────────────────────────────────────────
const Nav = () => (
  <nav
    className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4"
    style={{
      background: "rgba(8,12,24,0.85)",
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      borderBottom: `1px solid ${C.border}`,
    }}
  >
    <div className="flex items-center gap-2">
      <div
        className="w-8 h-8 rounded-full flex-shrink-0"
        style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.purple})` }}
      />
      <span className="text-white font-black text-xl tracking-tight">Zoomind</span>
    </div>
    <div className="hidden md:flex items-center gap-6 text-sm font-medium" style={{ color: C.text }}>
      <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
      <a href="#community"    className="hover:text-white transition-colors">Community</a>
      <a href="#faq"          className="hover:text-white transition-colors">FAQ</a>
    </div>
    <BlueBtn href="#join">Join Free →</BlueBtn>
  </nav>
);

// ─── SECTION 1 — Hero ───────────────────────────────────────
const HeroSection = () => (
  <section
    className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-28 pb-24 overflow-hidden"
    style={{ background: `radial-gradient(ellipse at 50% -10%, rgba(79,142,247,0.18) 0%, ${C.bg} 65%)` }}
  >
    <Orbs />

    {/* Badge */}
    <div className="relative z-10">
      <Badge>⚡ Free 30-Day Community Challenge</Badge>
    </div>

    {/* Headline */}
    <h1
      className="relative z-10 text-5xl sm:text-6xl md:text-7xl font-black leading-[1.05] mb-6 max-w-4xl"
      style={{ color: C.white, letterSpacing: "-0.02em" }}
    >
      Join the{" "}
      <GradientText>30-Day</GradientText>
      <br />Focus Reset
    </h1>

    <p className="relative z-10 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed" style={{ color: C.text }}>
      Build better focus, structure, and daily habits with guided routines,
      nutrition support, accountability, and community.
    </p>

    {/* CTAs */}
    <div className="relative z-10 flex flex-col sm:flex-row gap-4 mb-20">
      <BlueBtn href="#join" large>Join Free Challenge</BlueBtn>
      <GhostBtn href="#how-it-works">See How It Works ↓</GhostBtn>
    </div>

    {/* Floating feature cards */}
    <div className="relative z-10 w-full max-w-3xl grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
      {[
        { icon: "🎯", title: "Daily Missions",         sub: "Short & actionable"   },
        { icon: "👥", title: "Community Pods",         sub: "Accountability first" },
        { icon: "🌅", title: "Morning Reset",          sub: "Guided daily ritual"  },
        { icon: "🔥", title: "Focus Streaks",          sub: "Build momentum"       },
      ].map((card) => (
        <Glass
          key={card.title}
          className="p-4 text-left hover:scale-105 transition-transform"
          style={{ boxShadow: GLOW }}
        >
          <div className="text-2xl mb-2">{card.icon}</div>
          <div className="text-white font-bold text-sm">{card.title}</div>
          <div className="text-xs mt-0.5" style={{ color: C.textDim }}>{card.sub}</div>
        </Glass>
      ))}
    </div>

    {/* Social stats */}
    <div
      className="relative z-10 flex flex-col sm:flex-row gap-10"
      style={{ color: C.text }}
    >
      {[
        { num: "2,400+",  label: "Members joined"        },
        { num: "30 days", label: "Structured challenge"   },
        { num: "5 min",   label: "Minimum per day"        },
      ].map((s) => (
        <div key={s.label} className="text-center">
          <div className="text-3xl font-black text-white">{s.num}</div>
          <div className="text-sm mt-1">{s.label}</div>
        </div>
      ))}
    </div>
  </section>
);

// ─── SECTION 2 — Problem ────────────────────────────────────
const ProblemSection = () => (
  <section className="py-28 px-6" style={{ background: C.bg }}>
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
          Modern life destroys focus.
        </h2>
        <p className="text-xl max-w-xl mx-auto" style={{ color: C.text }}>
          Most people don't lack potential. They lack systems.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {[
          { icon: "🌊", title: "Overwhelm",           desc: "Endless to-do lists and mental noise that never seem to quiet down." },
          { icon: "📱", title: "Constant Distraction", desc: "Notifications and infinite feeds fragment your attention all day long." },
          { icon: "⚡", title: "Dopamine Overload",    desc: "Modern tech hijacks your reward system, making deep focus feel impossible." },
          { icon: "🧩", title: "No Structure",         desc: "Without a system, your day runs on autopilot — not on intention." },
          { icon: "🔄", title: "Inconsistency",        desc: "Starting strong and losing momentum is the default, not the exception." },
          { icon: "🪫", title: "Burnout",              desc: "Running on empty while your potential and goals sit untouched." },
        ].map((p) => (
          <Glass key={p.title} className="p-6 hover:scale-[1.02] transition-transform">
            <div className="text-3xl mb-3">{p.icon}</div>
            <h3 className="text-white font-bold text-lg mb-2">{p.title}</h3>
            <p className="text-sm leading-relaxed" style={{ color: C.textDim }}>{p.desc}</p>
          </Glass>
        ))}
      </div>

      <div className="mt-16 flex justify-center">
        <Glass
          className="px-8 py-7 max-w-2xl text-center"
          style={{ borderColor: C.borderBlue }}
        >
          <p className="text-2xl md:text-3xl font-bold text-white leading-snug">
            "Your brain isn't broken.{" "}
            <span style={{ color: C.blue }}>It's overwhelmed."</span>
          </p>
          <p className="mt-4 text-base" style={{ color: C.text }}>
            The 30-Day Focus Reset gives you the systems, community, and daily structure to change that — one day at a time.
          </p>
        </Glass>
      </div>
    </div>
  </section>
);

// ─── SECTION 3 — What You Get ───────────────────────────────
const WhatYouGetSection = () => (
  <section
    className="py-28 px-6"
    style={{ background: `linear-gradient(180deg, ${C.bg} 0%, ${C.bg2} 100%)` }}
  >
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <Badge>✦ What's included</Badge>
        <h2 className="text-4xl md:text-5xl font-black text-white mt-2">
          Everything you need to reset.
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {[
          {
            icon: "💬", color: "#22c55e",
            title: "Daily WhatsApp Missions",
            desc: "Short, actionable daily habits delivered straight to your phone. One focused action per day — no overwhelm.",
          },
          {
            icon: "👥", color: C.blue,
            title: "Community Accountability",
            desc: "Small, focused pods of 30 like-minded people. Share wins, stay on track, and feel collective momentum.",
          },
          {
            icon: "📅", color: "#a78bfa",
            title: "Weekly Reset Sessions",
            desc: "A structured weekly review to reflect, recharge, and re-align. Build momentum week after week.",
          },
          {
            icon: "🧠", color: "#f59e0b",
            title: "Focus-Friendly Routines",
            desc: "Simple, proven systems designed for overwhelmed minds. No complex schedules — just routines that stick.",
          },
          {
            icon: "🥗", color: "#ec4899",
            title: "Nutrition & Brain Support",
            desc: "Practical nutrition habits to fuel your mind. Plus optional supplementation support as part of your wellness toolkit.",
          },
          {
            icon: "🏆", color: "#06b6d4",
            title: "Progress & Streak Tracking",
            desc: "Celebrate daily wins, track focus streaks, and watch your growth compound across 30 days.",
          },
        ].map((card) => (
          <Glass
            key={card.title}
            className="p-6 group hover:scale-[1.03] transition-transform overflow-hidden"
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-5"
              style={{
                background: `${card.color}1a`,
                boxShadow: `0 0 20px ${card.color}30`,
              }}
            >
              {card.icon}
            </div>
            <h3 className="text-white font-bold text-lg mb-3">{card.title}</h3>
            <p className="text-sm leading-relaxed" style={{ color: C.textDim }}>{card.desc}</p>
            <div
              className="mt-5 h-px w-full opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ background: `linear-gradient(90deg, ${card.color}, transparent)` }}
            />
          </Glass>
        ))}
      </div>
    </div>
  </section>
);

// ─── SECTION 4 — How 30 Days Work ───────────────────────────
const HowItWorksSection = () => (
  <section id="how-it-works" className="py-28 px-6" style={{ background: C.bg2 }}>
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-16">
        <Badge>📆 The 30-Day Journey</Badge>
        <h2 className="text-4xl md:text-5xl font-black text-white mt-2">
          One month. Real change.
        </h2>
        <p className="mt-4 text-lg max-w-xl mx-auto" style={{ color: C.text }}>
          A structured 4-week progression designed to build lasting focus habits.
        </p>
      </div>

      <div className="space-y-5">
        {[
          {
            week: "Week 1", num: "01", color: C.blue,
            theme: "Reduce Overwhelm",
            desc:  "Clear the mental clutter. We start by simplifying — one habit, one mission, one win per day.",
            tags:  ["Morning clarity ritual", "Single daily priority", "Phone-free focus blocks"],
          },
          {
            week: "Week 2", num: "02", color: "#7c3aed",
            theme: "Build Consistency",
            desc:  "Small actions compound. Reinforce routines that work and layer in accountability from your pod.",
            tags:  ["Daily check-ins", "Habit stacking", "Accountability partner sync"],
          },
          {
            week: "Week 3", num: "03", color: "#059669",
            theme: "Improve Focus Systems",
            desc:  "Upgrade your environment and workflows. Feel the difference as your brain adapts to the new rhythm.",
            tags:  ["Deep work blocks", "Energy audit", "Focus environment design"],
          },
          {
            week: "Week 4", num: "04", color: "#d97706",
            theme: "Create Sustainable Momentum",
            desc:  "Lock in what's working. Build the identity and systems that carry you well beyond Day 30.",
            tags:  ["Momentum review", "Identity reframe", "30-day celebration"],
          },
        ].map((w) => (
          <Glass
            key={w.week}
            className="p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start"
          >
            <div className="flex-shrink-0 text-center md:text-left">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-black text-xl"
                style={{
                  background: `linear-gradient(135deg, ${w.color}, ${w.color}88)`,
                  boxShadow: `0 0 28px ${w.color}40`,
                }}
              >
                {w.num}
              </div>
              <div className="mt-2 text-xs font-bold uppercase tracking-widest" style={{ color: w.color }}>
                {w.week}
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-white font-bold text-xl mb-2">{w.theme}</h3>
              <p className="text-sm leading-relaxed mb-4" style={{ color: C.text }}>{w.desc}</p>
              <div className="flex flex-wrap gap-2">
                {w.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-3 py-1 rounded-full font-medium"
                    style={{ background: `${w.color}1a`, color: w.color, border: `1px solid ${w.color}40` }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Glass>
        ))}
      </div>
    </div>
  </section>
);

// ─── SECTION 5 — Social Proof ───────────────────────────────
const SocialProofSection = () => (
  <section className="py-28 px-6" style={{ background: C.bg }}>
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <Badge>❤️ Community wins</Badge>
        <h2 className="text-4xl md:text-5xl font-black text-white mt-2">
          Real people. Real progress.
        </h2>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-5 mb-14">
        {[
          { num: "2,400+", label: "Challenge members" },
          { num: "89%",    label: "Report better routines after 14 days" },
          { num: "Day 12", label: "Average breakthrough moment" },
        ].map((s) => (
          <Glass key={s.label} className="p-6 text-center">
            <div className="text-3xl md:text-4xl font-black mb-2" style={{ color: C.blue }}>{s.num}</div>
            <div className="text-xs md:text-sm leading-snug" style={{ color: C.textDim }}>{s.label}</div>
          </Glass>
        ))}
      </div>

      {/* Testimonials */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {[
          { name: "Sarah M.",  role: "Designer · London",          avatar: "SM", color: C.blue,    text: "Day 12 and I finally feel structured again. The daily missions are short enough that I actually do them." },
          { name: "James K.",  role: "Freelancer · Dublin",         avatar: "JK", color: C.purple,  text: "I've tried so many productivity apps. This is different because of the community. You actually feel accountable." },
          { name: "Priya T.",  role: "Marketing Manager",           avatar: "PT", color: "#059669", text: "Week 3 hit different. My mornings are completely transformed. I wake up knowing exactly what to do." },
          { name: "Alex R.",   role: "Entrepreneur",                avatar: "AR", color: "#d97706", text: "The WhatsApp missions are genius. One task per day. No overwhelm. Just momentum." },
          { name: "Emma L.",   role: "Teacher · Manchester",        avatar: "EL", color: "#ec4899", text: "I was skeptical. By Day 7 I had the best week of focus I've had in years. Genuinely surprised." },
          { name: "Tom B.",    role: "Software Dev",                avatar: "TB", color: "#06b6d4", text: "The accountability pod made all the difference. Knowing others check in keeps you honest." },
        ].map((t) => (
          <Glass key={t.name} className="p-6 hover:scale-[1.02] transition-transform">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}88)` }}
              >
                {t.avatar}
              </div>
              <div>
                <div className="text-white font-semibold text-sm">{t.name}</div>
                <div className="text-xs" style={{ color: C.textDim }}>{t.role}</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "#cbd5e1" }}>"{t.text}"</p>
            <div className="mt-4 flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <span key={i} style={{ color: "#f59e0b" }}>★</span>
              ))}
            </div>
          </Glass>
        ))}
      </div>
    </div>
  </section>
);

// ─── SECTION 6 — Community ──────────────────────────────────
const CommunitySection = () => (
  <section
    id="community"
    className="py-28 px-6"
    style={{ background: `linear-gradient(180deg, ${C.bg} 0%, ${C.bg2} 100%)` }}
  >
    <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
      {/* Text */}
      <div>
        <Badge>👥 Private Community</Badge>
        <h2 className="text-4xl font-black text-white mb-6">
          You don't do this alone.
        </h2>
        <p className="text-lg mb-8 leading-relaxed" style={{ color: C.text }}>
          Every member is placed in a private WhatsApp pod with 30 focused people.
          Daily check-ins. Real accountability. Genuine support.
        </p>
        <div className="space-y-5">
          {[
            { icon: "📣", title: "Announcement Channel",  desc: "Daily missions & focus resets — high signal, zero noise" },
            { icon: "🤝", title: "Discussion Pods",        desc: "Intimate groups of 30 for real accountability" },
            { icon: "✅", title: "Daily Check-ins",        desc: "Morning mission · Midday reset · Evening win" },
            { icon: "🎉", title: "Win Sharing",            desc: "Celebrate every step of progress, big or small" },
          ].map((f) => (
            <div key={f.title} className="flex gap-4 items-start">
              <div className="text-xl mt-0.5">{f.icon}</div>
              <div>
                <div className="text-white font-semibold">{f.title}</div>
                <div className="text-sm" style={{ color: C.textDim }}>{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* WhatsApp UI Mockup */}
      <div>
        <Glass
          className="p-4 max-w-sm mx-auto"
          style={{ background: "#0a1628", borderColor: C.borderBlue }}
        >
          {/* Header */}
          <div
            className="flex items-center gap-3 p-3 mb-4 rounded-xl"
            style={{ background: "rgba(79,142,247,0.1)" }}
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-sm"
              style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.purple})` }}
            >
              Z
            </div>
            <div>
              <div className="text-white font-semibold text-sm">Focus Reset Pod 🧠</div>
              <div className="text-xs" style={{ color: C.textDim }}>30 members · 8 online</div>
            </div>
          </div>

          {/* Messages */}
          <div className="space-y-3 px-1">
            {[
              { name: "Sarah M.",     msg: "✅ Morning mission done! Felt amazing.",             time: "7:14", mine: false },
              { name: "Alex R.",      msg: "Same! 4-day streak 🔥",                              time: "7:22", mine: false },
              { name: "You",          msg: "Day 8 complete. Best focus session yet.",             time: "7:45", mine: true  },
              { name: "Zoomind 🎯",   msg: "Today's mission: One 90-min deep work block. No notifications. Just flow. You've got this.", time: "8:00", mine: false },
            ].map((msg, i) => (
              <div key={i} className={`flex ${msg.mine ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] px-4 py-3 rounded-2xl ${msg.mine ? "rounded-tr-md" : "rounded-tl-md"}`}
                  style={{
                    background: msg.mine
                      ? `linear-gradient(135deg, ${C.blue}, ${C.blueDeep})`
                      : "rgba(255,255,255,0.07)",
                  }}
                >
                  {!msg.mine && (
                    <div className="text-xs font-bold mb-1" style={{ color: C.blue }}>{msg.name}</div>
                  )}
                  <div className="text-white text-xs leading-relaxed">{msg.msg}</div>
                  <div className="text-right text-xs mt-1" style={{ color: "rgba(255,255,255,0.35)" }}>
                    {msg.time}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Input bar */}
          <div
            className="flex items-center gap-2 mt-4 px-3 py-2.5 rounded-full"
            style={{ background: "rgba(255,255,255,0.05)", border: `1px solid ${C.border}` }}
          >
            <span className="text-xs flex-1" style={{ color: C.textDim }}>Write a message…</span>
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs"
              style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.blueDeep})` }}
            >
              ↑
            </div>
          </div>
        </Glass>
      </div>
    </div>
  </section>
);

// ─── SECTION 7 — Lead Form ──────────────────────────────────
const LeadFormSection = () => {
  const [form, setForm]         = useState({ name: "", email: "", phone: "", struggle: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]   = useState(false);

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // ── WEBHOOK INTEGRATION POINT ──────────────────────────
    // Replace the URL below with your n8n / GoHighLevel /
    // WhatsApp automation webhook endpoint.
    // The payload is already structured for CRM ingestion.
    // ──────────────────────────────────────────────────────
    try {
      await fetch("YOUR_WEBHOOK_URL_HERE", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          source: "30-day-focus-reset-lp",
          timestamp: new Date().toISOString(),
        }),
      });
    } catch (err) {
      // Log but don't block — still show success to user
      console.error("Webhook error:", err);
    }

    setLoading(false);
    setSubmitted(true);
  };

  const inputStyle = {
    background: "rgba(255,255,255,0.05)",
    border: `1px solid ${C.border}`,
    color: C.white,
    outline: "none",
  };

  return (
    <section id="join" className="py-28 px-6" style={{ background: C.bg2 }}>
      <div className="max-w-md mx-auto">
        <div className="text-center mb-10">
          <Badge>🚀 Get started</Badge>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-2">
            Start Your 30-Day Reset
          </h2>
          <p className="mt-4" style={{ color: C.text }}>
            Free to join. Limited community spaces.
          </p>
        </div>

        {submitted ? (
          <Glass className="p-10 text-center" style={{ borderColor: C.borderBlue }}>
            <div className="text-6xl mb-5">🎉</div>
            <h3 className="text-2xl font-black text-white mb-3">You're in!</h3>
            <p style={{ color: C.text }}>
              Check your messages for your welcome pack and WhatsApp group link.
              Day 1 is about to begin.
            </p>
          </Glass>
        ) : (
          <Glass className="p-8" style={{ borderColor: C.borderBlue }}>
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Text fields */}
              {[
                { key: "name",  label: "Your name",             type: "text",  placeholder: "First name"        },
                { key: "email", label: "Email address",         type: "email", placeholder: "you@email.com"      },
                { key: "phone", label: "Phone (for WhatsApp)",  type: "tel",   placeholder: "+1 555 000 0000"    },
              ].map((f) => (
                <div key={f.key}>
                  <label className="block text-sm font-medium mb-2" style={{ color: C.text }}>
                    {f.label}
                  </label>
                  <input
                    type={f.type}
                    placeholder={f.placeholder}
                    value={form[f.key]}
                    onChange={update(f.key)}
                    required
                    className="w-full px-4 py-3 rounded-xl text-white placeholder-gray-600 transition-colors focus:ring-2 focus:ring-blue-500"
                    style={inputStyle}
                  />
                </div>
              ))}

              {/* Struggle dropdown */}
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: C.text }}>
                  What do you struggle with most?
                </label>
                <select
                  value={form.struggle}
                  onChange={update("struggle")}
                  className="w-full px-4 py-3 rounded-xl transition-colors focus:ring-2 focus:ring-blue-500"
                  style={{ ...inputStyle, color: form.struggle ? C.white : "#4b5563" }}
                >
                  <option value=""                  style={{ background: C.bg2 }}>Select one…</option>
                  {["Staying consistent", "Overwhelm", "Focus", "Routines", "Motivation", "Procrastination"].map((o) => (
                    <option key={o} value={o} style={{ background: C.bg2 }}>{o}</option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl text-white font-bold text-lg transition-all hover:scale-[1.02] disabled:opacity-60"
                style={{
                  background: `linear-gradient(135deg, ${C.blue}, ${C.blueDeep})`,
                  boxShadow: GLOW_L,
                }}
              >
                {loading ? "Saving your spot…" : "Reserve My Spot →"}
              </button>

              <p className="text-center text-xs" style={{ color: C.textDim }}>
                Free to join · No credit card · No spam, ever
              </p>
            </form>
          </Glass>
        )}
      </div>
    </section>
  );
};

// ─── SECTION 8 — FAQ ────────────────────────────────────────
const FAQSection = () => {
  const [open, setOpen] = useState(null);

  const faqs = [
    {
      q: "Is this free?",
      a: "Yes, completely free to join. The 30-Day Focus Reset challenge is a community wellness initiative. There are no hidden fees or required purchases.",
    },
    {
      q: "Do I need to buy anything?",
      a: "No. The challenge, daily missions, WhatsApp community, and accountability pods are all free. Supplementation is entirely optional and is never required to participate or complete the challenge.",
    },
    {
      q: "How does the WhatsApp group work?",
      a: "After joining you'll receive a link to an announcement channel (daily missions, tips, resets) and be placed in a private discussion pod with around 30 other members for accountability and daily check-ins.",
    },
    {
      q: "Is this therapy or medical treatment?",
      a: "No. The 30-Day Focus Reset is a community wellness and habit-building program. It is not therapy, medical treatment, or a clinical intervention of any kind. If you have medical or mental health concerns, please consult a qualified healthcare professional.",
    },
    {
      q: "How long does it take each day?",
      a: "As little as 5–10 minutes per day. Each daily mission is intentionally short and actionable. The programme is designed for busy people — not those with hours to spare.",
    },
    {
      q: "When does the challenge start?",
      a: "Challenges run on a rolling basis. Once you sign up you'll receive your Day 1 welcome and can begin your reset immediately or join the next group cohort.",
    },
  ];

  return (
    <section id="faq" className="py-28 px-6" style={{ background: C.bg }}>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-white">Frequently asked questions</h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <Glass key={i} className="overflow-hidden">
              <button
                className="w-full text-left px-6 py-5 flex justify-between items-center gap-4"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-semibold text-white">{faq.q}</span>
                <span
                  className="flex-shrink-0 text-xl font-bold transition-transform duration-200"
                  style={{
                    color: C.blue,
                    transform: open === i ? "rotate(45deg)" : "rotate(0deg)",
                  }}
                >
                  +
                </span>
              </button>
              {open === i && (
                <div className="px-6 pb-5 text-sm leading-relaxed" style={{ color: C.text }}>
                  {faq.a}
                </div>
              )}
            </Glass>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── SECTION 9 — Final CTA ──────────────────────────────────
const FinalCTASection = () => (
  <section
    className="py-36 px-6 text-center relative overflow-hidden"
    style={{
      background: `radial-gradient(ellipse at 50% 10%, rgba(79,142,247,0.22) 0%, ${C.bg} 65%)`,
    }}
  >
    <Orbs />
    <div className="relative z-10 max-w-3xl mx-auto">
      <div className="text-7xl mb-8">🧠</div>
      <h2
        className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight"
        style={{ letterSpacing: "-0.02em" }}
      >
        Your brain isn't broken.{" "}
        <GradientText>Your systems need resetting.</GradientText>
      </h2>
      <p className="text-xl mb-10 max-w-xl mx-auto" style={{ color: C.text }}>
        Join thousands of people building focus, structure, and momentum — one day at a time.
        Free to join. No commitment required.
      </p>
      <BlueBtn href="#join" large>
        Join The Free 30-Day Focus Reset
      </BlueBtn>
      <p className="mt-6 text-sm" style={{ color: C.textDim }}>
        Free · No credit card · Community-first
      </p>
    </div>
  </section>
);

// ─── Footer ─────────────────────────────────────────────────
const Footer = () => (
  <footer
    className="py-12 px-6 text-center"
    style={{ background: C.bg3, borderTop: `1px solid ${C.border}` }}
  >
    <div className="flex items-center justify-center gap-2 mb-5">
      <div
        className="w-6 h-6 rounded-full"
        style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.purple})` }}
      />
      <span className="text-white font-black text-lg">Zoomind</span>
    </div>
    <p className="text-xs max-w-md mx-auto leading-relaxed" style={{ color: C.textDim }}>
      The 30-Day Focus Reset is a wellness and habit-building community programme. It is not a medical
      treatment, therapy, or clinical intervention. Results may vary. Always consult a healthcare
      professional for medical concerns.
    </p>
    <div className="mt-8 flex justify-center gap-8 text-xs" style={{ color: C.textDim }}>
      <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
      <a href="/terms"   className="hover:text-white transition-colors">Terms of Service</a>
      <a href="/product" className="hover:text-white transition-colors">Zoomind Supplement →</a>
    </div>
    <p className="mt-6 text-xs" style={{ color: "#1e293b" }}>© 2026 Zoomind. All rights reserved.</p>
  </footer>
);

// ─── Sticky mobile CTA ──────────────────────────────────────
const StickyCTA = () => (
  <div
    className="fixed bottom-0 left-0 right-0 z-50 p-4 md:hidden"
    style={{
      background: "rgba(8,12,24,0.95)",
      backdropFilter: "blur(20px)",
      borderTop: `1px solid ${C.border}`,
    }}
  >
    <a
      href="#join"
      className="block w-full py-4 rounded-xl text-white font-bold text-center text-base transition-all hover:opacity-90"
      style={{
        background: `linear-gradient(135deg, ${C.blue}, ${C.blueDeep})`,
        boxShadow: GLOW,
      }}
    >
      Join Free Challenge →
    </a>
  </div>
);

// ─── Page export ────────────────────────────────────────────
export default function FocusResetLP() {
  // Smooth scroll polyfill for older mobile browsers
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  return (
    <div
      style={{
        background: C.bg,
        minHeight: "100vh",
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
        color: C.text,
      }}
    >
      <Nav />
      <HeroSection />
      <ProblemSection />
      <WhatYouGetSection />
      <HowItWorksSection />
      <SocialProofSection />
      <CommunitySection />
      <LeadFormSection />
      <FAQSection />
      <FinalCTASection />
      <Footer />
      <StickyCTA />
    </div>
  );
}
