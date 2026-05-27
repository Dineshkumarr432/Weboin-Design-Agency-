'use client'

import { useEffect, useRef } from 'react'

const services = [
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <rect x="22" y="4" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <rect x="4" y="22" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="29" cy="29" r="7" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    title: 'UI / UX Design',
    description:
      'Interfaces that feel intuitive before people even read the labels. We design systems, not just screens — with user flows, wireframes, and high-fidelity prototypes.',
    tag: '01',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10" xmlns="http://www.w3.org/2000/svg">
        <polyline points="6,14 14,20 6,26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="18" y1="26" x2="34" y2="26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="4" y="6" width="32" height="28" rx="3" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    title: 'Web Development',
    description:
      'Clean, fast, accessible. We build with Next.js, React, and modern tooling. Every pixel is intentional and every line of code is written to last.',
    tag: '02',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="20" r="14" stroke="currentColor" strokeWidth="1.5" />
        <path d="M20 6 C14 10 14 30 20 34" stroke="currentColor" strokeWidth="1.5" />
        <path d="M20 6 C26 10 26 30 20 34" stroke="currentColor" strokeWidth="1.5" />
        <line x1="6" y1="20" x2="34" y2="20" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    title: 'Branding',
    description:
      'A brand is a promise, made visible. We build brand identities — logos, color systems, typography and tone of voice — that actually hold together under pressure.',
    tag: '03',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 32 L12 20 L18 26 L26 12 L34 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="34" cy="8" r="3" fill="currentColor" />
      </svg>
    ),
    title: 'Digital Marketing',
    description:
      'Strategy-first campaigns that drive results. We handle SEO, paid ads, content strategy, and social — with creative that cuts through the noise.',
    tag: '04',
  },
]

export default function Services() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.12 }
    )

    const reveals = sectionRef.current?.querySelectorAll('.reveal')
    reveals?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" ref={sectionRef} className="py-32 bg-[var(--cream)]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="reveal">
            <p className="font-body text-xs tracking-[0.3em] uppercase text-[var(--rust)] mb-3">
              What We Do
            </p>
            <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-tight text-[var(--ink)] font-bold">
              Services Built
              <br />
              Around You.
            </h2>
          </div>
          <p className="font-body text-base text-[var(--ink)] opacity-50 max-w-xs reveal" style={{ transitionDelay: '0.1s' }}>
            Every engagement starts with listening. We figure out what you actually need, then build it right.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 gap-px bg-[var(--sand)] border border-[var(--sand)]">
          {services.map((service, i) => (
            <div
              key={service.tag}
              className="group reveal bg-[var(--cream)] p-10 flex flex-col gap-6 hover:bg-[var(--ink)] transition-colors duration-500 cursor-default"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Top row */}
              <div className="flex items-start justify-between">
                <span className="text-[var(--rust)] group-hover:text-[var(--rust)] transition-colors">
                  {service.icon}
                </span>
                <span className="font-display text-5xl font-bold text-[var(--ink)] group-hover:text-white/10 transition-colors duration-500">
                  {service.tag}
                </span>
              </div>

              {/* Text */}
              <div>
                <h3 className="font-display text-2xl font-bold text-[var(--ink)] group-hover:text-[var(--cream)] transition-colors duration-500 mb-3">
                  {service.title}
                </h3>
                <p className="font-body text-sm leading-relaxed text-[var(--ink)] opacity-55 group-hover:text-[var(--sand)] group-hover:opacity-80 transition-all duration-500">
                  {service.description}
                </p>
              </div>

              {/* Arrow link */}
              <div className="mt-auto pt-4 border-t border-[var(--sand)] group-hover:border-white/10 transition-colors duration-500">
                <span className="font-body text-xs tracking-widest uppercase text-[var(--rust)] flex items-center gap-2 group-hover:gap-4 transition-all duration-300">
                  Learn more
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
