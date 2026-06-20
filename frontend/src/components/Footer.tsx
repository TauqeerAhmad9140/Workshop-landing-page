export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto max-w-6xl px-5 text-center font-mono text-xs text-slate sm:px-8">
        © {new Date().getFullYear()} Kidrove — Workshops, camps & courses for kids.
      </div>
    </footer>
  );
}
