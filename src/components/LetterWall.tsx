import { useEffect, useState } from "react";
import { X } from "lucide-react";

export type Letter = {
  from: string;
  role?: string;
  message: string;
  tone?: "sage" | "cream" | "kraft";
};

const tones = {
  sage: {
    body: "oklch(0.82 0.04 140)",
    flap: ["oklch(0.86 0.04 140)", "oklch(0.72 0.05 145)"],
    edge: "oklch(0.5 0.06 148)",
  },
  cream: {
    body: "oklch(0.94 0.02 88)",
    flap: ["oklch(0.96 0.018 88)", "oklch(0.86 0.03 82)"],
    edge: "oklch(0.6 0.05 66)",
  },
  kraft: {
    body: "oklch(0.86 0.045 78)",
    flap: ["oklch(0.88 0.045 78)", "oklch(0.78 0.05 74)"],
    edge: "oklch(0.55 0.05 66)",
  },
};

function MiniEnvelope({
  letter,
  index,
  onOpen,
}: {
  letter: Letter;
  index: number;
  onOpen: () => void;
}) {
  const tone = tones[letter.tone ?? (["sage", "cream", "kraft"] as const)[index % 3]];
  const rotate = (index % 2 === 0 ? -1 : 1) * (1 + ((index * 1.3) % 3));
  const initials = letter.from
    .split(" ")
    .map((s) => s[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Open letter from ${letter.from}`}
      className="group relative block cursor-pointer bg-transparent border-0 p-0 transition-transform duration-300 hover:-translate-y-2 hover:rotate-0"
      style={{ transform: `rotate(${rotate}deg)`, width: "100%", aspectRatio: "1.55 / 1" }}
    >
      {/* body */}
      <div
        className="absolute inset-0 rounded-[3px] overflow-hidden shadow-[0_14px_28px_-18px_oklch(0.3_0.04_140_/_0.5)] group-hover:shadow-[0_22px_36px_-18px_oklch(0.3_0.04_140_/_0.6)] transition-shadow"
        style={{ background: tone.body }}
      >
        <svg
          viewBox="0 0 160 100"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
        >
          <path d="M0 100 L80 55 L160 100 Z" fill={tone.edge} opacity="0.18" />
          <path
            d="M0 0 L80 55 L0 100"
            fill="none"
            stroke={tone.edge}
            strokeWidth="0.3"
            opacity="0.4"
          />
          <path
            d="M160 0 L80 55 L160 100"
            fill="none"
            stroke={tone.edge}
            strokeWidth="0.3"
            opacity="0.4"
          />
        </svg>
      </div>

      {/* flap */}
      <div
        className="absolute left-0 right-0 top-0 origin-top transition-transform duration-500 group-hover:[transform:rotateX(-30deg)]"
        style={{ height: "62%", transformStyle: "preserve-3d", zIndex: 5 }}
      >
        <svg
          viewBox="0 0 160 100"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id={`flap-${index}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={tone.flap[0]} />
              <stop offset="100%" stopColor={tone.flap[1]} />
            </linearGradient>
          </defs>
          <path
            d="M0 0 L160 0 L80 96 Z"
            fill={`url(#flap-${index})`}
            stroke={tone.edge}
            strokeWidth="0.4"
          />
        </svg>

        {/* wax seal with initials */}
        <div className="absolute left-1/2 -translate-x-1/2 top-[38%] -translate-y-1/2">
          <div
            className="relative w-10 h-10 rounded-full flex items-center justify-center"
            style={{
              background:
                "radial-gradient(circle at 35% 30%, oklch(0.55 0.08 148), oklch(0.32 0.05 145) 70%)",
              boxShadow:
                "inset 0 -3px 6px oklch(0.2 0.03 140 / 0.5), inset 0 2px 3px oklch(0.85 0.05 148 / 0.35)",
            }}
          >
            <span className="font-serif text-cream text-xs tracking-wider">{initials}</span>
          </div>
        </div>
      </div>

      {/* name label */}
      <div className="absolute -bottom-7 left-0 right-0 text-center">
        <div
          className="font-hand text-lg text-moss leading-none"
          style={{ fontFamily: "var(--font-hand)" }}
        >
          {letter.from}
        </div>
        {letter.role && (
          <div className="text-[9px] uppercase tracking-[0.2em] text-sage-deep/70 mt-0.5">
            {letter.role}
          </div>
        )}
      </div>
    </button>
  );
}

export function LetterWall({ letters, recipient }: { letters: Letter[]; recipient: string }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const open = openIdx !== null ? letters[openIdx] : null;

  useEffect(() => {
    if (openIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIdx(null);
      if (e.key === "ArrowRight") setOpenIdx((i) => (i === null ? 0 : (i + 1) % letters.length));
      if (e.key === "ArrowLeft")
        setOpenIdx((i) => (i === null ? 0 : (i - 1 + letters.length) % letters.length));
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openIdx, letters.length]);

  return (
    <div className="relative">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-14 sm:gap-x-10 sm:gap-y-16">
        {letters.map((l, i) => (
          <MiniEnvelope key={i} letter={l} index={i} onOpen={() => setOpenIdx(i)} />
        ))}
      </div>

      {open && openIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-300 "
          style={{ background: "oklch(0.2 0.03 140 / 0.6)" }}
          onClick={() => setOpenIdx(null)}
        >
          <div
            className="relative max-h-[95vh] overflow-auto w-full max-w-2xl paper-texture rounded-sm shadow-2xl border border-kraft/60 p-8 sm:p-14 animate-in zoom-in-95 slide-in-from-bottom-4 duration-500"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setOpenIdx(null)}
              aria-label="Close letter"
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-cream/80 hover:bg-cream border border-kraft/50 flex items-center justify-center text-moss transition"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="mb-4 flex items-center gap-2 text-sage-deep text-xs uppercase tracking-[0.2em]">
              <span className="h-px w-8 bg-sage-deep/50" />
              For {recipient}
              <span className="ml-auto text-[10px] normal-case tracking-widest text-sage-deep/60">
                {openIdx + 1} / {letters.length}
              </span>
            </div>

            <div
              className="font-hand text-2xl sm:text-3xl leading-relaxed text-moss whitespace-pre-line"
              style={{ fontFamily: "var(--font-hand)" }}
            >
              {open.message}
            </div>

            <div className="mt-8 text-right font-serif italic text-xl text-moss">
              — {open.from}
              {open.role && (
                <span className="text-sm text-sage-deep/70 not-italic ml-2">· {open.role}</span>
              )}
            </div>

            {/* nav */}
            <div className="mt-10 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-sage-deep">
              <button
                onClick={() =>
                  setOpenIdx((i) => (i === null ? 0 : (i - 1 + letters.length) % letters.length))
                }
                className="hover:text-moss underline underline-offset-4"
              >
                ← Previous
              </button>
              <button
                onClick={() => setOpenIdx(null)}
                className="hover:text-moss underline underline-offset-4"
              >
                Tuck away
              </button>
              <button
                onClick={() => setOpenIdx((i) => (i === null ? 0 : (i + 1) % letters.length))}
                className="hover:text-moss underline underline-offset-4"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
