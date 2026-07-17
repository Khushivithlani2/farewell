import { useState } from "react";
import { X } from "lucide-react";

type Stage = "closed" | "opening" | "open";

export function Envelope({
  recipient,
  letter,
  stamp,
  stickies,
}: {
  recipient: string;
  letter: string;
  stamp?: string;
  stickies: { from: string; text: string; tone: "sage" | "cream" | "kraft" }[];
}) {
  const [stage, setStage] = useState<Stage>("closed");

  const open = () => {
    if (stage !== "closed") return;
    setStage("opening");
    setTimeout(() => setStage("open"), 700);
  };
  const close = () => {
    setStage("opening");
    setTimeout(() => setStage("closed"), 500);
  };

  const flapOpen = stage !== "closed";
  const letterOut = stage === "open";

  return (
    <div className="relative w-full flex flex-col items-center">
      {/* Envelope */}
      <div
        className="relative"
        style={{ perspective: "1400px" }}
      >
        <button
          type="button"
          onClick={open}
          aria-label="Open the farewell letter"
          className="group relative block cursor-pointer bg-transparent border-0 p-0"
          style={{ width: "min(88vw, 460px)", aspectRatio: "1.6 / 1" }}
        >
          {/* Envelope body */}
          <div
            className="absolute inset-0 rounded-md shadow-[0_20px_40px_-24px_oklch(0.3_0.04_140_/_0.5)] kraft-texture overflow-hidden transition-transform duration-500"
            style={{
              transform: letterOut ? "scale(0.92) translateY(18px)" : "scale(1)",
            }}
          >
            {/* diagonal seams (bottom triangle) */}
            <svg viewBox="0 0 160 100" className="absolute inset-0 h-full w-full text-kraft-deep" preserveAspectRatio="none">
              <path d="M0 100 L80 55 L160 100 Z" fill="currentColor" opacity="0.18" />
              <path d="M0 0 L80 55 L0 100" fill="none" stroke="currentColor" strokeWidth="0.3" opacity="0.4" />
              <path d="M160 0 L80 55 L160 100" fill="none" stroke="currentColor" strokeWidth="0.3" opacity="0.4" />
            </svg>

            {/* Postage stamp */}
            <div className="absolute top-3 right-3 sm:top-4 sm:right-4">
              <div
                className="relative bg-cream p-1.5 shadow-sm"
                style={{
                  filter:
                    "drop-shadow(0 0 0 var(--kraft-deep))",
                  maskImage:
                    "radial-gradient(circle at 3px 3px, transparent 2px, black 2.5px) 0 0 / 6px 6px",
                  WebkitMaskImage:
                    "radial-gradient(circle at 3px 3px, transparent 2px, black 2.5px) 0 0 / 6px 6px",
                }}
              >
                <div className="w-14 h-16 sm:w-16 sm:h-20 border border-brass/60 flex items-center justify-center bg-sage/20 relative overflow-hidden">
                  {stamp ? (
                    <img src={stamp} alt="Postage stamp" className="w-full h-full object-cover" />
                  ) : (
                    <svg viewBox="0 0 40 50" className="w-full h-full text-moss" fill="none" stroke="currentColor" strokeWidth="1">
                      <path d="M20 8 Q30 20 20 42 Q10 20 20 8 Z" fill="currentColor" opacity="0.25" />
                      <path d="M20 8 V42" />
                      <text x="20" y="47" textAnchor="middle" fontSize="4" fill="currentColor" fontFamily="serif">DUBLIN</text>
                    </svg>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Flap (top triangle) */}
          <div
            className="absolute left-0 right-0 top-0 origin-top transition-transform duration-[600ms] ease-out"
            style={{
              height: "62%",
              transform: flapOpen
                ? "rotateX(-172deg)"
                : "rotateX(0deg)",
              transformStyle: "preserve-3d",
              zIndex: letterOut ? 1 : 20,
            }}
          >
            <svg viewBox="0 0 160 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="flapGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.88 0.045 78)" />
                  <stop offset="100%" stopColor="oklch(0.78 0.05 74)" />
                </linearGradient>
              </defs>
              <path d="M0 0 L160 0 L80 96 Z" fill="url(#flapGrad)" stroke="oklch(0.6 0.05 66)" strokeWidth="0.4" />
              <path d="M0 0 L80 96 L160 0" fill="none" stroke="oklch(0.55 0.05 66 / 0.4)" strokeWidth="0.3" />
            </svg>

            {/* Wax seal */}
            <div
              className={`absolute left-1/2 -translate-x-1/2 top-[38%] -translate-y-1/2 transition-all duration-500 ${
                flapOpen ? "opacity-0 scale-75" : "opacity-100 seal-pulse"
              }`}
            >
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center"
                style={{
                  background: "radial-gradient(circle at 35% 30%, oklch(0.55 0.08 148), oklch(0.32 0.05 145) 70%)",
                  boxShadow: "inset 0 -6px 10px oklch(0.2 0.03 140 / 0.5), inset 0 4px 6px oklch(0.85 0.05 148 / 0.35)",
                }}
              >
                <svg viewBox="0 0 40 40" className="w-8 h-8 sm:w-10 sm:h-10 text-cream" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
                  <path d="M20 8 Q26 18 20 32 Q14 18 20 8 Z" fill="currentColor" opacity="0.3" />
                  <path d="M20 8 V32" />
                  <circle cx="14" cy="14" r="0.9" fill="currentColor" />
                  <circle cx="26" cy="14" r="0.9" fill="currentColor" />
                  <circle cx="20" cy="26" r="0.9" fill="currentColor" />
                  <path d="M14 14 L20 26 M26 14 L20 26" strokeWidth="0.4" opacity="0.8" />
                </svg>
              </div>
            </div>
          </div>

          {/* Letter peeking / rising */}
          <div
            className="absolute left-1/2 -translate-x-1/2 pointer-events-none transition-all duration-[700ms] ease-out"
            style={{
              width: "86%",
              aspectRatio: "1.35 / 1",
              bottom: letterOut ? "auto" : "10%",
              top: letterOut ? "-30%" : "auto",
              transform: letterOut ? "scale(1.05)" : "translateY(30%) scale(0.94)",
              opacity: flapOpen ? 1 : 0,
              zIndex: 10,
            }}
          >
            <div className="paper-texture w-full h-full rounded-sm shadow-[0_18px_30px_-18px_oklch(0.3_0.04_140_/_0.4)] border border-kraft/50" />
          </div>
        </button>

        <p className={`mt-6 text-center text-sm text-muted-foreground italic transition-opacity duration-300 ${flapOpen ? "opacity-0" : "opacity-100"}`}>
          Click to open
        </p>
      </div>

      {/* Full letter modal */}
      {stage === "open" && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-500"
          style={{ background: "oklch(0.2 0.03 140 / 0.55)" }}
          onClick={close}
        >
          <div
            className="relative w-full max-w-2xl paper-texture rounded-sm shadow-2xl border border-kraft/60 p-8 sm:p-14 animate-in zoom-in-95 slide-in-from-bottom-4 duration-500"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={close}
              aria-label="Tuck it back in"
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-cream/80 hover:bg-cream border border-kraft/50 flex items-center justify-center text-moss transition"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="mb-4 flex items-center gap-2 text-sage-deep text-xs uppercase tracking-[0.2em]">
              <span className="h-px w-8 bg-sage-deep/50" />
              A note for {recipient}
            </div>

            <div className="font-hand text-2xl sm:text-3xl leading-relaxed text-moss whitespace-pre-line" style={{ fontFamily: "var(--font-hand)" }}>
              {letter}
            </div>

            <div className="mt-8 text-right font-serif italic text-xl text-moss">— The Team</div>

            <button
              onClick={close}
              className="mt-8 text-xs uppercase tracking-[0.2em] text-sage-deep hover:text-moss underline underline-offset-4"
            >
              Tuck it back in
            </button>

            {/* stickies */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {stickies.map((s, i) => (
                <div
                  key={i}
                  className={`p-3 text-sm shadow-md rounded-[2px] ${
                    s.tone === "sage" ? "bg-sage/40" : s.tone === "cream" ? "bg-cream" : "bg-kraft/60"
                  }`}
                  style={{ transform: `rotate(${(i % 2 === 0 ? -1 : 1) * (1.5 + (i % 3))}deg)` }}
                >
                  <div className="font-hand text-lg text-moss leading-snug">{s.text}</div>
                  <div className="mt-1 text-[10px] uppercase tracking-widest text-sage-deep">— {s.from}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
