interface NavbarProps {
  onEnrollClick: () => void;
}

export default function Navbar({ onEnrollClick }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
        <a href="#top" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-midnight font-display text-sm font-bold text-cyan">
            K
          </span>
          <span className="font-display text-lg font-semibold text-ink">
            kidrove<span className="text-cyan">.</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 font-mono text-[13px] uppercase tracking-wide text-slate md:flex">
          <a href="#details" className="transition hover:text-ink">
            Details
          </a>
          <a href="#outcomes" className="transition hover:text-ink">
            Outcomes
          </a>
          <a href="#faq" className="transition hover:text-ink">
            FAQ
          </a>
        </nav>

        <button
          onClick={onEnrollClick}
          className="rounded-full bg-amber px-5 py-2 font-display text-sm font-semibold text-midnight transition hover:bg-amber/90 active:scale-95"
        >
          Enroll Now
        </button>
      </div>
    </header>
  );
}
