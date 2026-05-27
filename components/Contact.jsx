'use client'

import { useState, useRef, useEffect } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') })
      },
      { threshold: 0.1 }
    )
    const reveals = sectionRef.current?.querySelectorAll('.reveal')
    reveals?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!form.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Enter a valid email'
    }
    if (!form.message.trim()) newErrors.message = 'Message is required'
    else if (form.message.trim().length < 20) newErrors.message = 'Tell us a bit more (min 20 chars)'
    return newErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    // Clear error on type
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    setLoading(true)
    // Simulated submit — swap this with a real API call or email service
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1400)
  }

  const inputClasses = (field) =>
    `w-full bg-transparent border-b py-4 font-body text-base text-[var(--ink)] placeholder:text-[var(--ink)] placeholder:opacity-30 outline-none transition-colors duration-300 focus:border-[var(--rust)] ${
      errors[field] ? 'border-red-400' : 'border-[var(--sand)]'
    }`

  return (
    <section id="contact" ref={sectionRef} className="py-32 bg-[var(--cream)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left — copy */}
          <div>
            <p className="font-body text-xs tracking-[0.3em] uppercase text-[var(--rust)] mb-3 reveal">
              Let's Talk
            </p>
            <h2
              className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-tight text-[var(--ink)] font-bold mb-8 reveal"
              style={{ transitionDelay: '0.1s' }}
            >
              Got a Project
              <br />
              In Mind?
            </h2>
            <p
              className="font-body text-base text-[var(--ink)] opacity-50 leading-relaxed mb-12 max-w-sm reveal"
              style={{ transitionDelay: '0.2s' }}
            >
              Drop us a message and we'll get back to you within 24 hours. We'd love to hear what you're building.
            </p>

            {/* Contact details */}
            <div
              className="flex flex-col gap-4 reveal"
              style={{ transitionDelay: '0.3s' }}
            >
              {[
                { label: 'Email', value: 'hello@formastudio.co' },
                { label: 'Location', value: 'Remote — Worldwide' },
                { label: 'Open To', value: 'New Projects' },
              ].map((item) => (
                <div key={item.label} className="flex gap-6">
                  <span className="font-body text-xs tracking-widest uppercase text-[var(--rust)] w-20 pt-0.5">
                    {item.label}
                  </span>
                  <span className="font-body text-sm text-[var(--ink)]">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div
            className="reveal"
            style={{ transitionDelay: '0.2s' }}
          >
            {submitted ? (
              <div className="flex flex-col items-start gap-4 py-16">
                <div className="w-16 h-16 bg-[var(--rust)] flex items-center justify-center mb-2">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <path d="M6 16l7 7 13-13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="font-display text-3xl font-bold text-[var(--ink)]">Got it, thanks!</h3>
                <p className="font-body text-base text-[var(--ink)] opacity-50">
                  We'll be in touch within 24 hours. Talk soon.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }) }}
                  className="mt-4 font-body text-xs tracking-widest uppercase text-[var(--rust)] border-b border-[var(--rust)] pb-0.5"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-8">
                {/* Name */}
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    className={inputClasses('name')}
                  />
                  {errors.name && <p className="font-body text-xs text-red-400 mt-1">{errors.name}</p>}
                </div>

                {/* Email */}
                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email address"
                    value={form.email}
                    onChange={handleChange}
                    className={inputClasses('email')}
                  />
                  {errors.email && <p className="font-body text-xs text-red-400 mt-1">{errors.email}</p>}
                </div>

                {/* Message */}
                <div>
                  <textarea
                    name="message"
                    placeholder="Tell us about your project..."
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    className={`${inputClasses('message')} resize-none`}
                  />
                  {errors.message && <p className="font-body text-xs text-red-400 mt-1">{errors.message}</p>}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="group relative self-start px-10 py-4 bg-[var(--ink)] text-[var(--cream)] font-body text-sm tracking-widest uppercase overflow-hidden hover:bg-[var(--rust)] transition-colors duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="relative z-10">
                    {loading ? 'Sending...' : 'Send Message'}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
