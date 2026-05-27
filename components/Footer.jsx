export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[var(--ink)] py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-white/10">
          <span className="font-display text-2xl font-bold text-[var(--cream)] tracking-widest uppercase">
            Forma<span className="text-[var(--rust)]">.</span>
          </span>
          <nav className="flex flex-wrap gap-8">
            {['Services', 'Portfolio', 'Contact'].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="font-body text-xs tracking-widest uppercase text-[var(--cream)] opacity-40 hover:opacity-100 hover:text-[var(--rust)] transition-all"
              >
                {link}
              </a>
            ))}
          </nav>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-8">
          <p className="font-body text-xs text-[var(--cream)] opacity-30">
            © {year} FORMA Studio. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Twitter', 'Dribbble', 'LinkedIn'].map((social) => (
              <a
                key={social}
                href="#"
                className="font-body text-xs tracking-widest uppercase text-[var(--cream)] opacity-30 hover:opacity-80 hover:text-[var(--rust)] transition-all"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
