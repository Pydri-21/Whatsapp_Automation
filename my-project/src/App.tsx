import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  Bot,
  Check,
  Radio,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";
import { VaporCountdown } from "@/components/ui/countdown-vapor-digits";
import { darkRealityAudio } from "@/lib/dark-reality-audio";

// Exact launch date: March 21, 2027 00:00:00 local time
const RELEASE_TARGET = new Date(2027, 2, 21, 0, 0, 0);

export function App() {
  const [audioUnlocked, setAudioUnlocked] = useState(false);
  const [tickPulse, setTickPulse] = useState(0);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const unlockAudio = useCallback(async () => {
    const ok = await darkRealityAudio.unlock();
    if (ok) {
      setAudioUnlocked(true);
      darkRealityAudio.playTick(true, 0.85);
    }
  }, []);

  // Unlock Web Audio on first user gesture
  useEffect(() => {
    if (audioUnlocked) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" && document.activeElement?.tagName !== "INPUT") {
        e.preventDefault();
        void unlockAudio();
      }
    };

    window.addEventListener("pointerdown", unlockAudio, { once: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [audioUnlocked, unlockAudio]);

  const handleTick = useCallback(
    ({ tickIndex }: { remainingSeconds: number; tickIndex: number }) => {
      setTickPulse(tickIndex);
      const played = darkRealityAudio.playTick(tickIndex % 2 === 0, 0.85);
      if (played && !audioUnlocked) {
        setAudioUnlocked(true);
      }
    },
    [audioUnlocked],
  );

  const handleNotify = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  const isEvenTick = tickPulse % 2 === 0;

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background text-foreground">
      {/* Subtle Fly.io / Framer architectural grid + dark reality zenith glow */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_75%_60%_at_50%_30%,#000_45%,transparent_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-[-20%] mx-auto h-[520px] w-[780px] rounded-full bg-emerald-500/[0.06] blur-[130px]"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 bottom-[-25%] mx-auto h-[380px] w-[640px] rounded-full bg-white/[0.03] blur-[120px]"
      />

      {/* Top Navigation Bar */}
      <header className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between border-b border-border/80 px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
            <Zap className="h-3.5 w-3.5" />
          </span>
          <div className="flex flex-col">
            <span className="font-mono text-xs font-medium tracking-[0.18em] text-foreground">
              WHATSAPP AUTOMATION
            </span>
            <span className="font-mono text-[10px] tracking-[0.2em] text-ns-muted">
              RELEASE // 2027.03.21
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-ns-muted sm:flex">
            <span
              key={tickPulse}
              className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-tick-pulse"
            />
            LIVE TELEMETRY
          </div>
        </div>
      </header>

      {/* Main Hero Section */}
      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-6 pt-14 pb-20 text-center sm:pt-20">
        {/* Eyebrow Pill */}
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3.5 py-1 backdrop-blur-sm">
          <Sparkles className="h-3 w-3 text-emerald-400" />
          <span className="font-mono text-[10px] tracking-[0.26em] text-ns-muted">
            WHATSAPP AUTOMATION · LAUNCH WINDOW
          </span>
        </div>

        {/* Framer-style crisp editorial heading */}
        <h1 className="mt-6 max-w-2xl text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
          The next reality of{" "}
          <span className="bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
            WhatsApp Automation
          </span>
        </h1>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
          Autonomous workflows, sub-second AI agents, and resilient broadcast
          pipelines. Going live worldwide on{" "}
          <span className="font-mono text-foreground">March 21, 2027</span>.
        </p>

        {/* Vapor Countdown Centerpiece */}
        <section
          aria-label="Release Countdown"
          className="relative mt-10 flex w-full flex-col items-center justify-center rounded-2xl border border-border/90 bg-card/50 px-4 pt-24 pb-10 shadow-[0_0_80px_-20px_rgba(16,185,129,0.12)] backdrop-blur-md sm:px-10 sm:pt-28 sm:pb-12"
        >
          {/* Corner crosshairs (21st.dev / Fly.io engineering detail) */}
          <span
            aria-hidden
            className="pointer-events-none absolute top-3 left-4 font-mono text-[10px] tracking-[0.24em] text-ns-muted/70"
          >
            T-MINUS // MAR 21 2027
          </span>
          <span
            aria-hidden
            className="pointer-events-none absolute top-3 right-4 font-mono text-[10px] tracking-[0.24em] text-ns-muted/70"
          >
            DD : HH : MM : SS
          </span>

          <VaporCountdown
            targetDate={RELEASE_TARGET}
            showDays
            onTick={handleTick}
          />

          {/* Dark Reality Tick-Tick Audio Visualizer & Prompt */}
          <div className="mt-9 flex flex-col items-center gap-3">
            <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.26em] text-ns-muted">
              <span
                className={`transition-colors duration-200 ${
                  audioUnlocked && isEvenTick
                    ? "text-emerald-400"
                    : "text-ns-muted/50"
                }`}
              >
                TICK
              </span>
              <span className="flex items-center gap-1">
                <span
                  className={`h-1 w-4 rounded-full transition-all duration-200 ${
                    audioUnlocked && isEvenTick
                      ? "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]"
                      : "bg-white/10"
                  }`}
                />
                <span
                  className={`h-1 w-4 rounded-full transition-all duration-200 ${
                    audioUnlocked && !isEvenTick
                      ? "bg-white/80 shadow-[0_0_10px_rgba(255,255,255,0.6)]"
                      : "bg-white/10"
                  }`}
                />
              </span>
              <span
                className={`transition-colors duration-200 ${
                  audioUnlocked && !isEvenTick
                    ? "text-foreground"
                    : "text-ns-muted/50"
                }`}
              >
                TOCK
              </span>
            </div>

            {!audioUnlocked && (
              <button
                type="button"
                onClick={unlockAudio}
                className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 font-mono text-[10px] tracking-[0.16em] text-emerald-300 transition-colors hover:bg-emerald-500/20"
              >
                <Radio className="h-3 w-3 animate-pulse" />
                CLICK ANYWHERE TO ENGAGE DARK REALITY TICK-TICK SOUND
              </button>
            )}
          </div>
        </section>

        {/* Early Access Notification Form */}
        <form
          onSubmit={handleNotify}
          className="mt-8 flex w-full max-w-md flex-col gap-2.5 sm:flex-row"
        >
          {subscribed ? (
            <div className="flex w-full items-center justify-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 font-mono text-xs tracking-[0.1em] text-emerald-300">
              <Check className="h-4 w-4" />
              RESERVED FOR MARCH 21, 2027 LAUNCH
            </div>
          ) : (
            <>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="flex-1 rounded-lg border border-border bg-card/80 px-4 py-2.5 text-sm text-foreground placeholder:text-ns-muted focus:border-emerald-500/50 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-foreground px-5 py-2.5 font-mono text-xs font-medium tracking-[0.12em] text-background transition-opacity hover:opacity-90"
              >
                NOTIFY ME
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </>
          )}
        </form>

        {/* Fly.io / 21st.dev Technical Capability Strip */}
        <section className="mt-16 grid w-full grid-cols-1 gap-4 text-left sm:grid-cols-3">
          <div className="rounded-xl border border-border/80 bg-card/40 p-5 backdrop-blur-sm transition-colors hover:border-white/15">
            <div className="flex items-center justify-between">
              <Workflow className="h-4 w-4 text-emerald-400" />
              <span className="font-mono text-[10px] tracking-[0.2em] text-ns-muted">
                01 // FLOWS
              </span>
            </div>
            <h2 className="mt-4 text-sm font-medium text-foreground">
              Deterministic Flows
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              Visual state machines for WhatsApp webhooks, instant retries, and
              zero dropped messages under spike load.
            </p>
          </div>

          <div className="rounded-xl border border-border/80 bg-card/40 p-5 backdrop-blur-sm transition-colors hover:border-white/15">
            <div className="flex items-center justify-between">
              <Bot className="h-4 w-4 text-emerald-400" />
              <span className="font-mono text-[10px] tracking-[0.2em] text-ns-muted">
                02 // AGENTS
              </span>
            </div>
            <h2 className="mt-4 text-sm font-medium text-foreground">
              Autonomous AI Replies
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              Tool-calling WhatsApp agents with CRM sync, voice-note parsing,
              and seamless human-in-the-loop handoff.
            </p>
          </div>

          <div className="rounded-xl border border-border/80 bg-card/40 p-5 backdrop-blur-sm transition-colors hover:border-white/15">
            <div className="flex items-center justify-between">
              <Radio className="h-4 w-4 text-emerald-400" />
              <span className="font-mono text-[10px] tracking-[0.2em] text-ns-muted">
                03 // SCALE
              </span>
            </div>
            <h2 className="mt-4 text-sm font-medium text-foreground">
              Global Broadcast Engine
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              Official Cloud API rate-shaping, template analytics, and edge
              delivery built for March 21, 2027 launch.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
