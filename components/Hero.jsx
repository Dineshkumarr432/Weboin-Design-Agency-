'use client'

import { useEffect, useRef } from 'react'

// Words that cycle in the headline
const ROTATING_WORDS = ['Brands', 'Ideas', 'Vision', 'Stories']

export default function Hero() {
  const wordRef = useRef(null)
  const indexRef = useRef(0)

  useEffect(() => {
    const el = wordRef.current
    if (!el) return

    const cycle = () => {
      el.style.opacity = '0'
      el.style.transform = 'translateY(12px)'

      setTimeout(() => {
        indexRef.current = (indexRef.current + 1) % ROTATING_WORDS.length
        el.textContent = ROTATING_WORDS[indexRef.current]
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      }, 400)
    }

    const timer = setInterval(cycle, 2400)
    return () => clearInterval(timer)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[var(--ink)]"
    >
      {/* Background geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large rust circle */}
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-[var(--rust)] opacity-10 blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(var(--cream) 1px, transparent 1px), linear-gradient(90deg, var(--cream) 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
          }}
        />
        {/* Floating accent shapes */}
        <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-[var(--rust)] rounded-full animate-float opacity-60" />
        <div className="absolute bottom-1/3 left-1/4 w-1 h-1 bg-[var(--sand)] rounded-full animate-float opacity-40" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/6 w-3 h-3 border border-[var(--rust)] rotate-45 animate-float opacity-30" style={{ animationDelay: '1s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        {/* Eyebrow label */}
        <p className="font-body text-xs tracking-[0.3em] uppercase text-[var(--rust)] mb-8 animate-fade-in">
          Creative Design Studio
        </p>

        {/* Main headline */}
        <h1 className="font-display text-[clamp(3rem,10vw,8rem)] leading-[0.92] text-[var(--cream)] font-bold mb-8">
          We Design
          <br />
          <span
            ref={wordRef}
            className="text-[var(--rust)] italic"
            style={{
              transition: 'opacity 0.35s ease, transform 0.35s ease',
              display: 'inline-block',
            }}
          >
            Brands
          </span>
          <br />
          That Move.
        </h1>

        {/* Tagline */}
        <p
          className="font-body text-lg text-[var(--sand)] max-w-xl leading-relaxed mb-12 animate-fade-up"
          style={{ animationDelay: '0.2s' }}
        >
          FORMA is a boutique design studio helping startups and companies craft
          digital experiences people actually remember.
        </p>

        {/* CTA buttons */}
        <div
          className="flex flex-wrap gap-4 animate-fade-up"
          style={{ animationDelay: '0.4s' }}
        >
          <a
            href="#portfolio"
            className="group relative px-8 py-4 bg-[var(--rust)] text-[var(--cream)] font-body text-sm tracking-widest uppercase font-medium overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(200,75,49,0.4)]"
          >
            <span className="relative z-10">View Our Work</span>
            <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </a>

          <a
            href="#contact"
            className="px-8 py-4 border border-[var(--cream)] border-opacity-20 text-[var(--cream)] font-body text-sm tracking-widest uppercase hover:border-[var(--rust)] hover:text-[var(--rust)] transition-all duration-300"
          >
            Get In Touch
          </a>
        </div>

        {/* Stat strip */}
        <div className="mt-20 pt-10 border-t border-white/10 grid grid-cols-3 gap-8 max-w-lg">
          {[
            { number: '80+', label: 'Projects Done' },
            { number: '5yr', label: 'In Business' },
            { number: '40+', label: 'Happy Clients' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-3xl font-bold text-[var(--cream)]">{stat.number}</p>
              <p className="font-body text-xs tracking-widest uppercase text-[var(--sand)] mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: '1s' }}>
        <span className="font-body text-xs tracking-widest uppercase text-[var(--sand)] opacity-50">Scroll</span>
        <div className="w-px h-10 bg-[var(--sand)] opacity-30 animate-pulse" />
      </div>

      {/* Scrolling marquee */}
      <div className="absolute bottom-0 left-0 right-0 bg-[var(--rust)] py-3 overflow-hidden">
        <div className="marquee-track flex gap-12 whitespace-nowrap w-[200%]">
          {Array(12).fill(['UI Design', 'Branding', 'Web Dev', 'Motion', 'Strategy', '✦']).flat().map((item, i) => (
            <span key={i} className="font-body text-xs tracking-widest uppercase text-[var(--cream)] opacity-80">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
