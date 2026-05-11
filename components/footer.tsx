export function Footer() {
  return (
    <footer className="border-t border-white/[0.05] px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 text-xs text-muted md:flex-row md:items-center md:justify-between">
        <div>
          © {new Date().getFullYear()} WorthWise. Built for FidHacks — empowering the next
          generation of women.
        </div>
        <div className="flex gap-6">
          <span>Made with care, not condescension.</span>
        </div>
      </div>
    </footer>
  );
}
