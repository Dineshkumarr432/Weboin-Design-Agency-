'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'

// Using Unsplash for project thumbnails — swap these with real project images
const projects = [
  {
    id: 1,
    title: 'Oaken — Brand Identity',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',
    span: 'md:col-span-2',
  },
  {
    id: 2,
    title: 'Flux Dashboard',
    category: 'UI / UX',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    span: '',
  },
  {
    id: 3,
    title: 'Verda App',
    category: 'Web Development',
    image: 'https://images.unsplash.com/photo-1555421689-d68471e189f2?w=800&q=80',
    span: '',
  },
  {
    id: 4,
    title: 'Soleil — E-commerce',
    category: 'Web Development',
    image: 'https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=800&q=80',
    span: '',
  },
  {
    id: 5,
    title: 'Norde Campaign',
    category: 'Digital Marketing',
    image: 'https://images.unsplash.com/photo-1504270997636-07ddfbd48945?w=800&q=80',
    span: 'md:col-span-2',
  },
]

export default function Portfolio() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.1 }
    )
    const reveals = sectionRef.current?.querySelectorAll('.reveal')
    reveals?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="portfolio" ref={sectionRef} className="py-32 bg-[var(--mist)]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-[var(--rust)] mb-3 reveal">
            Selected Work
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2
              className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-tight text-[var(--ink)] font-bold reveal"
              style={{ transitionDelay: '0.1s' }}
            >
              Work We're
              <br />
              Proud Of.
            </h2>
            <a
              href="#contact"
              className="reveal self-start md:self-end font-body text-sm tracking-widest uppercase text-[var(--ink)] border-b border-[var(--rust)] pb-0.5 hover:text-[var(--rust)] transition-colors"
              style={{ transitionDelay: '0.2s' }}
            >
              Start a project →
            </a>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {projects.map((project, i) => (
            <div
              key={project.id}
              className={`reveal group relative overflow-hidden bg-[var(--sand)] aspect-[4/3] ${project.span}`}
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              {/* Thumbnail */}
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[var(--ink)] opacity-0 group-hover:opacity-80 transition-opacity duration-400" />

              {/* Hover text */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-all duration-400 translate-y-4 group-hover:translate-y-0">
                <span className="font-body text-xs tracking-widest uppercase text-[var(--rust)] mb-2">
                  {project.category}
                </span>
                <h3 className="font-display text-2xl font-bold text-[var(--cream)]">
                  {project.title}
                </h3>
                <span className="mt-4 font-body text-xs tracking-widest uppercase text-[var(--cream)] opacity-50 flex items-center gap-2">
                  View Case Study
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>

              {/* Always-visible category badge */}
              <div className="absolute top-4 left-4 bg-[var(--cream)] px-3 py-1 group-hover:opacity-0 transition-opacity duration-300">
                <span className="font-body text-xs tracking-widest uppercase text-[var(--ink)]">
                  {project.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
