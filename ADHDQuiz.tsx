import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

import { ArrowRight, ArrowLeft, Brain, Shield, CheckCircle, Lock, Clock } from "lucide-react";
import SEOHead from "@/components/SEOHead";

// ──────────────────────────────────────────────────────────────────────────────
// Quiz spec
// Q1 segment + Q2 age (NOT scored). Then 3 modules:
//   Brain Patterns: Q3, Q4, Q5   (0–9 raw, capped at 8)
//   Nutrition:      Q6, Q7, Q8   (0–9)
//   Movement:       Q9, Q10, Q11 (0–9)
// Total max score = 8 + 9 + 9 = 26
// ──────────────────────────────────────────────────────────────────────────────

type Segment = "self" | "child";

type Option = { label: string; score: number };

type Question = {
  id: string;
  module: "intake" | "brain" | "nutrition" | "movement";
  scored: boolean;
  text: { self: string; child: string };
  options: { self: Option[]; child: Option[] };
};

const QUESTIONS: Question[] = [
  // ── Intake (not scored) ──
  {
    id: "q2_age",
    module: "intake",
    scored: false,
    text: {
      self: "How old are you?",
      child: "How old is your child?",
    },
    options: {
      self: [
        { label: "Under 18", score: 0 },
        { label: "18–30", score: 0 },
        { label: "31–45", score: 0 },
        { label: "46+", score: 0 },
      ],
      child: [
        { label: "Under 8", score: 0 },
        { label: "8–12", score: 0 },
        { label: "13–17", score: 0 },
        { label: "18+", score: 0 },
      ],
    },
  },

  // ── Brain Patterns (0–8 cap) ──
  {
    id: "q3_finish",
    module: "brain",
    scored: true,
    text: {
      self: "How often do you start tasks but lose focus before finishing?",
      child: "How often does your child start tasks but lose focus before finishing?",
    },
    options: {
      self: [
        { label: "Rarely", score: 3 },
        { label: "Sometimes", score: 2 },
        { label: "Often", score: 1 },
        { label: "Almost always", score: 0 },
      ],
      child: [
        { label: "Rarely", score: 3 },
        { label: "Sometimes", score: 2 },
        { label: "Often", score: 1 },
        { label: "Almost always", score: 0 },
      ],
    },
  },
  {
    id: "q4_pressure",
    module: "brain",
    scored: true,
    text: {
      self: "How do you perform under pressure or tight deadlines?",
      child: "How does your child perform under pressure — like tests or homework deadlines?",
    },
    options: {
      self: [
        { label: "I thrive — pressure helps me focus", score: 3 },
        { label: "Same as usual", score: 2 },
        { label: "I struggle more than most", score: 1 },
        { label: "I completely shut down", score: 0 },
      ],
      child: [
        { label: "They thrive — pressure helps them focus", score: 3 },
        { label: "Same as usual", score: 2 },
        { label: "They struggle more than most", score: 1 },
        { label: "They completely shut down", score: 0 },
      ],
    },
  },
  {
    id: "q5_hyperfocus",
    module: "brain",
    scored: true,
    text: {
      self: "How often do you lose track of time or get locked into one thing for hours?",
      child: "How often does your child get so absorbed in something they lose all track of time?",
    },
    options: {
      self: [
        { label: "Rarely", score: 3 },
        { label: "Sometimes", score: 2 },
        { label: "Often — it's hard to switch", score: 1 },
        { label: "It defines my day", score: 0 },
      ],
      child: [
        { label: "Rarely", score: 3 },
        { label: "Sometimes", score: 2 },
        { label: "Often — it's hard to switch", score: 1 },
        { label: "It defines their day", score: 0 },
      ],
    },
  },

  // ── Nutrition (0–9) ──
  {
    id: "q6_breakfast",
    module: "nutrition",
    scored: true,
    text: {
      self: "What does a typical morning meal look like for you?",
      child: "What does a typical breakfast look like for your child?",
    },
    options: {
      self: [
        { label: "I skip it", score: 0 },
        { label: "Just coffee or tea", score: 1 },
        { label: "Cereal, toast, or something sugary", score: 1 },
        { label: "Protein-rich meal", score: 3 },
      ],
      child: [
        { label: "They skip it", score: 0 },
        { label: "Just juice or milk", score: 1 },
        { label: "Cereal, toast, or something sugary", score: 1 },
        { label: "Protein-rich meal", score: 3 },
      ],
    },
  },
  {
    id: "q7_processed",
    module: "nutrition",
    scored: true,
    text: {
      self: "How often do you eat processed or fast food in a week?",
      child: "How often does your child eat processed or fast food in a week?",
    },
    options: {
      self: [
        { label: "Daily", score: 0 },
        { label: "3–5 times", score: 1 },
        { label: "1–2 times", score: 2 },
        { label: "Rarely", score: 3 },
      ],
      child: [
        { label: "Daily", score: 0 },
        { label: "3–5 times", score: 1 },
        { label: "1–2 times", score: 2 },
        { label: "Rarely", score: 3 },
      ],
    },
  },
  {
    id: "q8_omega",
    module: "nutrition",
    scored: true,
    text: {
      self: "Do you take Omega-3 (fish oil) or a brain-focused supplement regularly?",
      child: "Does your child take Omega-3 or a brain-focused supplement regularly?",
    },
    options: {
      self: [
        { label: "Yes, consistently", score: 3 },
        { label: "Sometimes", score: 2 },
        { label: "No", score: 1 },
        { label: "I'm not sure what that is", score: 0 },
      ],
      child: [
        { label: "Yes, consistently", score: 3 },
        { label: "Sometimes", score: 2 },
        { label: "No", score: 1 },
        { label: "I'm not sure what that is", score: 0 },
      ],
    },
  },

  // ── Movement & Recovery (0–9) ──
  {
    id: "q9_exercise",
    module: "movement",
    scored: true,
    text: {
      self: "How many days per week do you exercise?",
      child: "How many days per week does your child do physical activity or sport?",
    },
    options: {
      self: [
        { label: "5 or more", score: 3 },
        { label: "3–4 days", score: 2 },
        { label: "1–2 days", score: 1 },
        { label: "I don't exercise", score: 0 },
      ],
      child: [
        { label: "5 or more", score: 3 },
        { label: "3–4 days", score: 2 },
        { label: "1–2 days", score: 1 },
        { label: "They don't exercise", score: 0 },
      ],
    },
  },
  {
    id: "q10_sleep",
    module: "movement",
    scored: true,
    text: {
      self: "How many hours of sleep do you get on a typical night?",
      child: "How many hours of sleep does your child get on a typical school night?",
    },
    options: {
      self: [
        { label: "8 or more", score: 3 },
        { label: "7–8 hours", score: 2 },
        { label: "5–6 hours", score: 1 },
        { label: "Under 5 hours", score: 0 },
      ],
      child: [
        { label: "10 or more", score: 3 },
        { label: "8–9 hours", score: 2 },
        { label: "6–7 hours", score: 1 },
        { label: "Under 6 hours", score: 0 },
      ],
    },
  },
  {
    id: "q11_midday",
    module: "movement",
    scored: true,
    text: {
      self: "How is your energy and focus by midday on a typical day?",
      child: "How is your child's energy and focus by the middle of the school day?",
    },
    options: {
      self: [
        { label: "Strong and consistent", score: 3 },
        { label: "Unpredictable — spikes and crashes", score: 2 },
        { label: "Fading fast", score: 1 },
        { label: "Crashed completely", score: 0 },
      ],
      child: [
        { label: "Strong and consistent", score: 3 },
        { label: "Unpredictable — spikes and crashes", score: 2 },
        { label: "Fading fast", score: 1 },
        { label: "Crashed completely", score: 0 },
      ],
    },
  },
];

// ── Site palette ──────────────────────────────────────────────────────────────
// Matched to the live zoomind.co design system
const TEAL   = "#2E6EA6";   // primary — matches "Add to Cart" button
const ORANGE = "#F59E0B";   // secondary — matches "Buy on Amazon" button
const NAVY   = "#0D1B2A";   // body / heading text
const BG     = "#F4F6F9";   // page background
const CARD   = "#FFFFFF";   // card surface
const BORDER = "#E2E8F0";   // subtle borders
const MUTED  = "#64748B";   // secondary text

// Module display config — teal palette consistent with site
const MODULE_META: Record<string, { label: string; color: string }> = {
  intake:    { label: "About You",           color: MUTED },
  brain:     { label: "Focus Assessment",    color: TEAL  },
  nutrition: { label: "Nutrition Check",     color: TEAL  },
  movement:  { label: "Movement & Recovery", color: TEAL  },
};

// Analyzing steps
const ANALYSIS_STEPS = [
  "Evaluating focus and attention patterns",
  "Analysing nutrition and energy signals",
  "Calculating movement and recovery score",
  "Building your personalised profile",
];

// Segment CTA options — selecting one starts the quiz immediately
const SEGMENT_OPTIONS = [
  { label: "For myself",               value: "self"  as Segment },
  { label: "For my child",             value: "child" as Segment },
  { label: "For someone I care about", value: "self"  as Segment },
];

type Phase = "intro" | "questions" | "analyzing";

const ADHDQuiz = () => {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<Phase>("intro");
  const [segment, setSegment] = useState<Segment>("self");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Option>>({});
  const [analysisStep, setAnalysisStep] = useState(0);
  const [analysisProgress, setAnalysisProgress] = useState(0);

  const forChild = segment === "child";
  const totalSteps = QUESTIONS.length;

  const progressValue = useMemo(() => {
    if (phase === "intro") return 0;
    if (phase === "questions") return ((currentQ + 1) / totalSteps) * 100;
    return 100;
  }, [phase, currentQ, totalSteps]);

  const handleSegmentSelect = (seg: Segment) => {
    setSegment(seg);
    setCurrentQ(0);
    setPhase("questions");
  };

  const handleAnswer = (opt: Option) => {
    const q = QUESTIONS[currentQ];
    setAnswers((prev) => ({ ...prev, [q.id]: opt }));
    setTimeout(() => {
      if (currentQ < QUESTIONS.length - 1) {
        setCurrentQ((p) => p + 1);
      } else {
        setPhase("analyzing");
      }
    }, 220);
  };

  const handleBack = () => {
    if (currentQ > 0) setCurrentQ((p) => p - 1);
    else setPhase("intro");
  };

  // Animate analysis steps
  useEffect(() => {
    if (phase !== "analyzing") return;

    let step = 0;
    const stepInterval = setInterval(() => {
      step += 1;
      setAnalysisStep(step);
      if (step >= ANALYSIS_STEPS.length) clearInterval(stepInterval);
    }, 650);

    const progressInterval = setInterval(() => {
      setAnalysisProgress((p) => {
        if (p >= 100) { clearInterval(progressInterval); return 100; }
        return p + 2;
      });
    }, 65);

    return () => {
      clearInterval(stepInterval);
      clearInterval(progressInterval);
    };
  }, [phase]);

  // Navigate to results after analysis
  useEffect(() => {
    if (phase !== "analyzing") return;

    const sumModule = (mod: Question["module"]) =>
      QUESTIONS.filter((q) => q.module === mod && q.scored).reduce(
        (s, q) => s + (answers[q.id]?.score ?? 0),
        0,
      );

    const brain = Math.min(sumModule("brain"), 8);
    const nutrition = sumModule("nutrition");
    const movement = sumModule("movement");
    const computedProfile =
      brain >= 5 && nutrition >= 4 && movement >= 4
        ? "underfueled"
        : brain >= 5 && nutrition >= 4 && movement < 4
        ? "fuel_focused"
        : brain >= 5 && nutrition < 4 && movement >= 4
        ? "movement_focused"
        : "moderate";

    const t = setTimeout(() => {
      const params = new URLSearchParams({
        segment,
        profile: computedProfile,
        brain: String(brain),
        nutrition: String(nutrition),
        movement: String(movement),
      });
      navigate(`/adhd-results?${params.toString()}`);
    }, 3600);

    return () => clearTimeout(t);
  }, [phase, answers, segment, navigate]);

  const q = QUESTIONS[currentQ];
  const qText = q ? (forChild ? q.text.child : q.text.self) : "";
  const qOptions = q ? (forChild ? q.options.child : q.options.self) : [];
  const moduleMeta = q ? MODULE_META[q.module] : null;

  return (
    <main className="min-h-screen flex flex-col" style={{ background: BG, color: NAVY }}>
      <SEOHead
        title="ADHD Focus Assessment Quiz | Zoomind"
        description="Discover your brain, fuel and movement profile in under 3 minutes. Free, instant results."
        path="/adhd-quiz"
        noindex
      />

      {/* ── Header ── */}
      <header
        className="sticky top-0 z-20 backdrop-blur-sm"
        style={{
          background: "rgba(244,246,249,0.92)",
          borderBottom: `1px solid ${BORDER}`,
        }}
      >
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => navigate("/adhd-assessment")}
            className="text-sm font-bold tracking-tight"
            style={{ color: TEAL }}
          >
            Zoomind
          </button>
          <span className="text-xs flex items-center gap-1.5" style={{ color: MUTED }}>
            <Lock className="w-3 h-3" /> Private &amp; confidential
          </span>
        </div>
        {phase !== "intro" && (
          <div className="h-1 w-full" style={{ background: BORDER }}>
            <div
              className="h-full transition-all duration-500 ease-out"
              style={{ width: `${progressValue}%`, background: TEAL }}
            />
          </div>
        )}
      </header>

      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">

          {/* ══════════════════════════════════════════
              INTRO — segment buttons ARE the CTA
          ══════════════════════════════════════════ */}
          {phase === "intro" && (
            <div className="text-center animate-in fade-in slide-in-from-bottom-4 duration-500">

              {/* Social proof badge */}
              <div
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6 text-xs font-medium"
                style={{
                  background: `${TEAL}12`,
                  border: `1px solid ${TEAL}30`,
                  color: TEAL,
                }}
              >
                <span
                  className="w-2 h-2 rounded-full animate-pulse inline-block flex-shrink-0"
                  style={{ background: TEAL }}
                />
                12,400+ brain profiles mapped
              </div>

              {/* Brain icon */}
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
                style={{
                  background: `${TEAL}12`,
                  border: `1px solid ${TEAL}30`,
                }}
              >
                <Brain className="w-8 h-8" style={{ color: TEAL }} />
              </div>

              {/* Headline */}
              <h1
                className="text-3xl md:text-4xl font-bold mb-3 leading-tight"
                style={{ color: NAVY }}
              >
                Map Your Brain Profile
              </h1>
              <p className="mb-6 text-base leading-relaxed" style={{ color: MUTED }}>
                11 questions. Instant results. Understand your focus,{" "}
                <br className="hidden sm:block" />
                fuel &amp; movement patterns.
              </p>

              {/* Trust pills */}
              <div className="flex items-center justify-center gap-2 mb-8 flex-wrap">
                {[
                  { icon: <CheckCircle className="w-3 h-3" />, text: "Science-backed" },
                  { icon: <Clock className="w-3 h-3" />,       text: "3 minutes" },
                  { icon: <Lock className="w-3 h-3" />,        text: "100% private" },
                ].map(({ icon, text }) => (
                  <span
                    key={text}
                    className="flex items-center gap-1.5 text-xs rounded-full px-3 py-1.5 font-medium"
                    style={{
                      color: MUTED,
                      border: `1px solid ${BORDER}`,
                      background: CARD,
                    }}
                  >
                    <span style={{ color: TEAL }}>{icon}</span>
                    {text}
                  </span>
                ))}
              </div>

              {/* What you'll discover */}
              <div
                className="rounded-2xl p-5 mb-8 text-left"
                style={{
                  background: CARD,
                  border: `1px solid ${BORDER}`,
                  boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
                }}
              >
                <p
                  className="text-xs uppercase tracking-wider font-semibold mb-3"
                  style={{ color: TEAL }}
                >
                  What you'll discover
                </p>
                <div className="space-y-2.5">
                  {[
                    "Your personalised Focus, Nutrition & Movement scores",
                    "Which patterns are holding back your brain performance",
                    "A free support plan tailored to your results",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-sm" style={{ color: NAVY }}>
                      <CheckCircle
                        className="w-4 h-4 mt-0.5 flex-shrink-0"
                        style={{ color: TEAL }}
                      />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA — segment buttons */}
              <p
                className="text-xs uppercase tracking-wider font-semibold mb-3"
                style={{ color: MUTED }}
              >
                Who is this for?
              </p>
              <div className="space-y-3">
                {SEGMENT_OPTIONS.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleSegmentSelect(opt.value)}
                    className="w-full flex items-center justify-between px-5 py-4 rounded-xl border-2 transition-all duration-150 text-base font-semibold group"
                    style={{
                      borderColor: i === 0 ? TEAL : BORDER,
                      background: i === 0 ? TEAL : CARD,
                      color: i === 0 ? "#fff" : NAVY,
                      boxShadow: i === 0 ? `0 4px 14px ${TEAL}30` : "0 1px 3px rgba(0,0,0,0.06)",
                    }}
                    onMouseEnter={(e) => {
                      if (i !== 0) {
                        (e.currentTarget as HTMLButtonElement).style.borderColor = TEAL;
                        (e.currentTarget as HTMLButtonElement).style.background = `${TEAL}08`;
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (i !== 0) {
                        (e.currentTarget as HTMLButtonElement).style.borderColor = BORDER;
                        (e.currentTarget as HTMLButtonElement).style.background = CARD;
                      }
                    }}
                  >
                    {opt.label}
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      style={{ color: i === 0 ? "#fff" : TEAL }}
                    />
                  </button>
                ))}
              </div>

              <p className="text-xs mt-5" style={{ color: "#94A3B8" }}>
                Free · No credit card · Educational assessment only
              </p>
            </div>
          )}

          {/* ══════════════════════════════════════════
              QUESTIONS PHASE
          ══════════════════════════════════════════ */}
          {phase === "questions" && q && (
            <div
              key={currentQ}
              className="animate-in fade-in slide-in-from-right-6 duration-300"
            >
              {/* Navigation + counter */}
              <div className="flex items-center justify-between mb-2">
                <button
                  onClick={handleBack}
                  className="text-sm flex items-center gap-1 transition-colors"
                  style={{ color: MUTED }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = NAVY)}
                  onMouseLeave={(e) => (e.currentTarget.style.color = MUTED)}
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <span className="text-xs font-medium" style={{ color: MUTED }}>
                  {currentQ + 1} / {totalSteps}
                </span>
              </div>

              {/* Module label */}
              {moduleMeta && (
                <div className="mb-4 mt-1">
                  <span
                    className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full"
                    style={{
                      color: moduleMeta.color,
                      border: `1px solid ${moduleMeta.color}30`,
                      background: `${moduleMeta.color}10`,
                    }}
                  >
                    {moduleMeta.label}
                  </span>
                </div>
              )}

              {/* Question */}
              <h2
                className="text-xl md:text-2xl font-semibold mb-8 mt-3 leading-snug"
                style={{ color: NAVY }}
              >
                {qText}
              </h2>

              {/* Options */}
              <div className="space-y-3">
                {qOptions.map((opt) => {
                  const isSelected = answers[q.id]?.label === opt.label;
                  return (
                    <button
                      key={opt.label}
                      onClick={() => handleAnswer(opt)}
                      className="w-full text-left px-5 py-4 rounded-xl border-2 transition-all text-base font-medium"
                      style={{
                        borderColor: isSelected ? TEAL : BORDER,
                        background: isSelected ? `${TEAL}08` : CARD,
                        color: NAVY,
                        boxShadow: isSelected
                          ? `0 0 0 3px ${TEAL}20`
                          : "0 1px 3px rgba(0,0,0,0.05)",
                      }}
                      onMouseEnter={(e) => {
                        if (!isSelected) {
                          (e.currentTarget as HTMLButtonElement).style.borderColor = TEAL;
                          (e.currentTarget as HTMLButtonElement).style.background = `${TEAL}06`;
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isSelected) {
                          (e.currentTarget as HTMLButtonElement).style.borderColor = BORDER;
                          (e.currentTarget as HTMLButtonElement).style.background = CARD;
                        }
                      }}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ══════════════════════════════════════════
              ANALYZING PHASE
          ══════════════════════════════════════════ */}
          {phase === "analyzing" && (
            <div className="animate-in fade-in duration-500 text-center">

              {/* Icon */}
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
                style={{
                  background: `${TEAL}12`,
                  border: `1px solid ${TEAL}30`,
                }}
              >
                <Brain className="w-8 h-8" style={{ color: TEAL }} />
              </div>

              <h2 className="text-xl md:text-2xl font-semibold mb-2" style={{ color: NAVY }}>
                Mapping your brain profile
              </h2>
              <p className="text-sm mb-10" style={{ color: MUTED }}>
                Analysing your {QUESTIONS.length} responses across focus, fuel and movement…
              </p>

              {/* Steps */}
              <div
                className="rounded-2xl p-5 mb-8 text-left"
                style={{
                  background: CARD,
                  border: `1px solid ${BORDER}`,
                  boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
                }}
              >
                <div className="space-y-4">
                  {ANALYSIS_STEPS.map((step, i) => {
                    const done   = i < analysisStep;
                    const active = i === analysisStep;
                    return (
                      <div
                        key={i}
                        className="flex items-center gap-3 text-sm transition-all duration-300"
                        style={{
                          color: done
                            ? NAVY
                            : active
                            ? MUTED
                            : "#CBD5E1",
                        }}
                      >
                        {done ? (
                          <CheckCircle
                            className="w-5 h-5 flex-shrink-0"
                            style={{ color: TEAL }}
                          />
                        ) : (
                          <span
                            className="w-5 h-5 flex-shrink-0 rounded-full border flex items-center justify-center text-xs font-bold"
                            style={{
                              borderColor: active ? `${TEAL}60` : BORDER,
                              color: active ? TEAL : "#CBD5E1",
                            }}
                          >
                            {i + 1}
                          </span>
                        )}
                        {step}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Progress bar */}
              <div className="flex items-center justify-between text-xs mb-2" style={{ color: MUTED }}>
                <span>Processing</span>
                <span>{analysisProgress}%</span>
              </div>
              <div
                className="w-full rounded-full overflow-hidden"
                style={{ height: "6px", background: BORDER }}
              >
                <div
                  className="h-full rounded-full transition-all duration-200"
                  style={{ width: `${analysisProgress}%`, background: TEAL }}
                />
              </div>
            </div>
          )}

        </div>
      </div>
    </main>
  );
};

export default ADHDQuiz;
