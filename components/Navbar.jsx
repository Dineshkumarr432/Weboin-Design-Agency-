'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  const navLinks = ['Services', 'Portfolio', 'Contact']

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[var(--cream)] border-b border-[var(--sand)] backdrop-blur-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="font-display text-xl font-bold tracking-widest uppercase text-[var(--rust)]">
          Forma<span className="text-[var(--rust)]">.</span>
        </a>

        
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm tracking-widest uppercase font-body text-[var(--ink)] opacity-60 hover:opacity-100 hover:text-[var(--rust)] transition-all duration-200"
            >
              {link}
            </a>
          ))}

         
          <button
            onClick={() => setDark(!dark)}
            aria-label="Toggle dark mode"
            className="w-10 h-5 rounded-full border border-[var(--sand)] relative flex items-center px-0.5 transition-colors duration-300"
            style={{ background: dark ? '#C84B31' : 'transparent' }}
          >
            <span
              className={`w-4 h-4 rounded-full transition-all duration-300 ${
                dark ? 'translate-x-5 bg-[var(--cream)]' : 'translate-x-0 bg-[var(--ink)]'
              }`}
            />
          </button>
        </nav>


        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Open menu"
        >
          <span className={`block h-px w-6 bg-[var(--ink)] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block h-px w-6 bg-[var(--ink)] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-px w-6 bg-[var(--ink)] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>


      {menuOpen && (
        <div className="md:hidden bg-[var(--cream)] border-t border-[var(--sand)] px-6 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="text-sm tracking-widest uppercase font-body text-[var(--ink)] opacity-70 hover:opacity-100 hover:text-[var(--rust)] transition-all"
            >
              {link}
            </a>
          ))}
          <button
            onClick={() => setDark(!dark)}
            className="text-sm tracking-widest uppercase text-left opacity-60 hover:opacity-100"
          >
            {dark ? '☀ Light Mode' : '☾ Dark Mode'}
          </button>
        </div>
      )}
    </header>
  )
}


