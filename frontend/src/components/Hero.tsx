import { workshop } from '../data/workshop';

interface HeroProps {
  onEnrollClick: () => void;
}

const weeks = [
  { n: '01', label: 'AI Foundations' },
  { n: '02', label: 'Build the Bot' },
  { n: '03', label: 'Code & Sensors' },
  { n: '04', label: 'Final Project' },
];

export default function Hero({ onEnrollClick }: HeroProps) {
  return (
    <section id="top" className="relative overflow-hidden bg-midnight text-paper">
      {/* ambient circuit dots */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(0,217,255,0.5) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 sm:pt-20">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">
          Kidrove · Summer Program
        </p>

        <h1 className="mt-4 max-w-2xl font-display text-4xl font-bold leading-tight sm:text-5xl">
          {workshop.title}
        </h1>

        <p className="mt-3 max-w-xl text-base text-paper/70 sm:text-lg">
          {workshop.tagline}
        </p>

        <p className="mt-5 max-w-xl text-sm leading-relaxed text-paper/60 sm:text-base">
          {workshop.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            onClick={onEnrollClick}
            className="rounded-full bg-amber px-7 py-3 font-display text-sm font-semibold text-midnight shadow-[0_8px_30px_rgba(255,182,39,0.35)] transition hover:bg-amber/90 active:scale-95 sm:text-base"
          >
            Enroll Now — {workshop.fee}
          </button>
          <span className="font-mono text-xs text-paper/50 sm:text-sm">
            Starts {workshop.startDate} · Ages {workshop.ageGroup}
          </span>
        </div>

        {/* circuit path: the 4-week journey */}
        <div className="mt-14 hidden sm:block">
          <div className="relative flex items-center justify-between">
            <div
              aria-hidden
              className="absolute left-0 right-0 top-4 h-px bg-[repeating-linear-gradient(to_right,rgba(0,217,255,0.6)_0,rgba(0,217,255,0.6)_6px,transparent_6px,transparent_12px)]"
            />
            {weeks.map((w) => (
              <div key={w.n} className="relative z-10 flex flex-col items-center gap-2 text-center">
                <span className="grid h-8 w-8 place-items-center rounded-full border border-cyan/60 bg-midnight font-mono text-xs text-cyan">
                  {w.n}
                </span>
                <span className="w-24 font-mono text-[11px] uppercase tracking-wide text-paper/55">
                  {w.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
