'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Navbar from './components/Navbar'

/* ─── Scroll-reveal hook ─── */
function useReveal() {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible')
        }),
      { threshold: 0.08 }
    )
    el.querySelectorAll('.reveal').forEach((c) => observer.observe(c))
    return () => observer.disconnect()
  }, [])
  return ref
}

/* ─── DATA ─── */
const services = [
  {
    icon: '📬',
    title: 'Inbox & Email Management',
    desc: 'Zero inbox chaos. I filter, respond, organize, and flag what truly needs your attention — nothing else.',
    tags: ['Gmail', 'Outlook', 'Filtering', 'Templates'],
  },
  {
    icon: '🗓️',
    title: 'Calendar & Scheduling',
    desc: 'Never miss a beat. I manage appointments, coordinate time zones, send reminders, and protect your focus time.',
    tags: ['Calendly', 'Google Cal', 'Time Zones'],
  },
  {
    icon: '📊',
    title: 'Data Entry & Research',
    desc: 'Accurate, fast, and thorough. From spreadsheets to deep-dive competitor research, I have it covered.',
    tags: ['Excel', 'Airtable', 'Notion', 'Google Sheets'],
  },
  {
    icon: '✈️',
    title: 'Travel Coordination',
    desc: 'Flights, hotels, itineraries, and visa documents — I handle the logistics so you just pack and go.',
    tags: ['Booking', 'Itineraries', 'Expense Reports'],
  },
  {
    icon: '📝',
    title: 'Document & Report Prep',
    desc: 'Polished presentations, formatted docs, and meeting notes that are actually a pleasure to read.',
    tags: ['Google Docs', 'PowerPoint', 'Canva'],
  },
  {
    icon: '💬',
    title: 'Social Media Support',
    desc: 'Scheduling posts, responding to DMs, and light content assistance to keep your presence consistently on point.',
    tags: ['Buffer', 'Later', 'Instagram', 'LinkedIn'],
  },
]

const whyItems = [
  {
    icon: '⚡',
    title: 'Fast Turnaround',
    desc: 'Response within 2 hours during business hours, with tasks delivered ahead of every deadline.',
  },
  {
    icon: '🔒',
    title: '100% Confidential',
    desc: 'Your business data is safe with me. I sign NDAs and handle sensitive information with total discretion.',
  },
  {
    icon: '🎯',
    title: 'Detail Obsessed',
    desc: 'Nothing slips through the cracks. I triple-check, proofread, and verify so you never have to.',
  },
  {
    icon: '💡',
    title: 'Proactively Helpful',
    desc: "I don't wait to be told — I anticipate your needs and act before you even realize you need to ask.",
  },
]

const timeline = [
  {
    period: 'October 2025 – Present',
    role: 'Administrative Staff',
    company: 'Jubilation Home Village East',
    desc: 'Some details blah blah blah blah blah blah blah blah blah blah blah blah blah blah.',
  },
  {
    period: 'January 2025 – September 2025',
    role: 'Administrative Staff',
    company: 'Jubilation Enclave',
    desc: 'Some details blah blah blah blah blah blah blah blah blah blah blah blah blah blah.',
  },
  {
    period: 'August 2023 – January 2024',
    role: 'Call Center Agent',
    company: 'Optum',
    desc: 'Some details blah blah blah blah blah blah blah blah blah blah blah blah blah blah.',
  },
]

const tools = [
  { emoji: '📧', name: 'Gmail' },
  { emoji: '📅', name: 'Calendly' },
  { emoji: '🗂️', name: 'Notion' },
  { emoji: '📊', name: 'Airtable' },
  { emoji: '💬', name: 'Slack' },
  { emoji: '📹', name: 'Zoom' },
  { emoji: '🎨', name: 'Canva' },
  { emoji: '📁', name: 'Google Drive' },
  { emoji: '✅', name: 'Asana' },
  { emoji: '💳', name: 'QuickBooks' },
  { emoji: '📝', name: 'Trello' },
  { emoji: '🤝', name: 'HubSpot' },
]

/* ─── CONTACT FORM ─── */
function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  if (sent) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-6">🌸</div>
        <h3 className="font-display text-2xl text-white mb-3">Message received!</h3>
        <p className="text-bluegrey-200 text-sm">I'll get back to you within 24 hours. Can't wait to connect!</p>
        <button
          onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }) }}
          className="mt-8 px-6 py-3 rounded-full border border-white/20 text-white text-sm hover:bg-white/10 transition-colors"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="text" required placeholder="Your Name"
          value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="bg-white/8 border border-white/15 rounded-2xl px-5 py-3.5 text-white text-sm placeholder:text-bluegrey-300 focus:outline-none focus:border-pink-400 transition-colors w-full"
        />
        <input
          type="email" required placeholder="Email Address"
          value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="bg-white/8 border border-white/15 rounded-2xl px-5 py-3.5 text-white text-sm placeholder:text-bluegrey-300 focus:outline-none focus:border-pink-400 transition-colors w-full"
        />
      </div>
      <input
        type="text" required placeholder="Subject / Services Needed"
        value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}
        className="bg-white/8 border border-white/15 rounded-2xl px-5 py-3.5 text-white text-sm placeholder:text-bluegrey-300 focus:outline-none focus:border-pink-400 transition-colors"
      />
      <textarea
        rows={5} required placeholder="Tell me about your needs — don't hold back!"
        value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
        className="bg-white/8 border border-white/15 rounded-2xl px-5 py-3.5 text-white text-sm placeholder:text-bluegrey-300 focus:outline-none focus:border-pink-400 transition-colors resize-none"
      />
      <button
        type="submit"
        className="self-center mt-2 px-10 py-3.5 rounded-full bg-pink-500 hover:bg-pink-600 text-white font-medium text-sm transition-colors duration-200 shadow-lg shadow-pink-900/30"
      >
        Send Message ✦
      </button>
    </form>
  )
}

/* ─── PAGE ─── */
export default function Home() {
  const heroRef    = useRef<HTMLElement>(null)
  const aboutRef   = useReveal()
  const servRef    = useReveal()
  const whyRef     = useReveal()
  const expRef     = useReveal()
  const contactRef = useReveal()

  return (
    <div className="min-h-screen bg-cream-100 dark:bg-bluegrey-950 text-bluegrey-900 dark:text-cream-100 transition-colors duration-300">
      <Navbar />

      {/* HERO */}
      <section
        ref={heroRef}
        id="hero"
        className="relative min-h-screen flex items-center overflow-hidden pt-20"
      >
        {/* Background decorative blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-pink-50/60 dark:bg-pink-900/10 blur-3xl" />
          <div className="absolute bottom-0 -left-20 w-[400px] h-[400px] rounded-full bg-cream-300/60 dark:bg-bluegrey-800/40 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div className="animate-fade-up">
            {/* Availability badge */}
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-50 dark:bg-pink-900/30 border border-pink-200 dark:border-pink-800 text-pink-600 dark:text-pink-300 text-xs font-semibold tracking-wide mb-8">
              <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse" />
              Currently Available for New Clients
            </span>

            <h1 className="font-display text-5xl lg:text-6xl xl:text-7xl leading-[1.08] mb-6 text-bluegrey-900 dark:text-cream-100">
              Your{' '}
              <em className="not-italic gradient-text">organized</em>
              <br />
              right-hand
              <br />
              woman.
            </h1>

            <p className="text-bluegrey-500 dark:text-bluegrey-300 text-lg leading-relaxed max-w-md mb-10">
              Hi, I'm <strong className="text-bluegrey-700 dark:text-cream-200 font-semibold">Czyra Fenix</strong> — a virtual administrative assistant helping busy entrepreneurs and executives reclaim their time, tame their inbox, and restore their sanity.
            </p>

            <div className="flex flex-wrap gap-4 mb-14">
              <a
                href="#contact"
                className="px-7 py-3.5 rounded-full bg-bluegrey-800 dark:bg-cream-100 text-white dark:text-bluegrey-900 font-medium text-sm hover:bg-bluegrey-700 dark:hover:bg-cream-200 transition-colors shadow-sm"
              >
                Book a Free Consult
              </a>
              <a
                href="#services"
                className="px-7 py-3.5 rounded-full border border-bluegrey-300 dark:border-bluegrey-600 text-bluegrey-600 dark:text-bluegrey-300 font-medium text-sm hover:border-pink-400 hover:text-pink-500 dark:hover:text-pink-400 transition-colors"
              >
                See My Services ↓
              </a>
            </div>

            {/* Stats */}
            <div className="flex gap-10">
              {[
                { num: '3+', label: 'Years of Work Experience'       },
                { num: '500+', label: 'Calls & Cases Handled'       },
                { num: '2K+', label: 'Hours of Admin Work Delivered'       },
              ].map((s) => (
                <div key={s.label}>
                  <div className="font-display text-3xl font-semibold text-bluegrey-800 dark:text-cream-100">{s.num}</div>
                  <div className="text-xs text-bluegrey-400 dark:text-bluegrey-400 uppercase tracking-widest mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - illustration frame + floating cards */}
          <div className="relative flex justify-center items-center animate-fade-in delay-300">
            {/* Main frame */}
            <div className="relative w-72 h-[420px] lg:w-80 lg:h-[460px] rounded-[120px_120px_48px_48px] overflow-hidden bg-gradient-to-br from-cream-300 via-pink-50 to-pink-100 dark:from-bluegrey-800 dark:via-bluegrey-800 dark:to-bluegrey-700 flex flex-col items-center justify-end">
              {/* Placeholder silhouette */}
              <div className="absolute top-10 left-1/2 -translate-x-1/2 w-28 h-28 rounded-full bg-pink-100 dark:bg-bluegrey-600" />
              <div className="w-52 h-36 rounded-t-full bg-cream-200 dark:bg-bluegrey-700 mb-0" />
            </div>

            {/* Floating card - calendar */}
            <div className="absolute -right-4 top-10 lg:right-[-24px] bg-white dark:bg-bluegrey-800 rounded-2xl p-4 shadow-xl border border-cream-200 dark:border-bluegrey-700 animate-float">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-pink-50 dark:bg-pink-900/30 flex items-center justify-center text-xl">📅</div>
                <div>
                  <div className="text-xs font-semibold text-bluegrey-800 dark:text-cream-100">Calendar Synced</div>
                  <div className="text-xs text-bluegrey-400 dark:text-bluegrey-400">3 meetings today</div>
                </div>
              </div>
            </div>

            {/* Floating card - review */}
            <div className="absolute -left-6 bottom-16 lg:left-[-32px] bg-white dark:bg-bluegrey-800 rounded-2xl p-4 shadow-xl border border-cream-200 dark:border-bluegrey-700 animate-float-slow">
              <div className="text-pink-500 text-sm mb-1">★★★★★</div>
              <div className="text-xs font-semibold text-bluegrey-800 dark:text-cream-100">"Best hire I ever made!"</div>
              <div className="text-xs text-bluegrey-400 dark:text-bluegrey-400 mt-1">— Sarah K., Founder</div>
            </div>

            {/* Floating pill - inbox */}
            <div className="absolute top-0 left-8 bg-pink-500 text-white rounded-full px-4 py-2 text-xs font-medium shadow-lg animate-float delay-200">
              ✉️ Inbox: Zero 🎉
            </div>
          </div>
        </div>
      </section>

      {/* - ABOUT - */}
      <section
        id="about"
        ref={aboutRef as React.RefObject<HTMLElement>}
        className="py-24 bg-cream-200 dark:bg-bluegrey-900"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* About — Photo placeholder */}
          <div className="reveal flex justify-center lg:justify-start">
            <div className="relative">

              {/* Decorative blobs behind the frame */}
              <div className="absolute -bottom-6 -left-6 w-64 h-64 rounded-full bg-pink-100 dark:bg-pink-900/20 blur-2xl pointer-events-none" />
              <div className="absolute -top-4 -right-4 w-40 h-40 rounded-full bg-cream-300/80 dark:bg-bluegrey-700/40 blur-xl pointer-events-none" />

              {/* Dashed decorative border offset */}
              <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[48px_48px_80px_48px] border-2 border-dashed border-pink-200 dark:border-pink-800/50 pointer-events-none" />

              {/* Main photo frame */}
              <div className="relative w-72 h-[400px] lg:w-80 lg:h-[440px] rounded-[48px_48px_80px_48px] overflow-hidden bg-gradient-to-br from-cream-300 via-pink-50 to-pink-100 dark:from-bluegrey-800 dark:via-bluegrey-800/80 dark:to-bluegrey-700 shadow-xl shadow-pink-100/60 dark:shadow-black/30 flex flex-col items-center justify-center gap-3">
              
                {/* Camera icon ring */}
                <div className="w-20 h-20 rounded-full border-2 border-dashed border-pink-300 dark:border-pink-700 flex items-center justify-center bg-white/50 dark:bg-bluegrey-700/50 mb-1">
                  <span className="text-3xl">🌸</span>
                </div>

                <p className="text-sm font-semibold text-bluegrey-500 dark:text-bluegrey-300 tracking-wide">
                  <Image src="/photo.jpg" alt="Czyra Fenix" fill className="object-cover object-top" priority />
                </p>

                {/* Subtle grid overlay for depth */}
                <div
                  className="absolute inset-0 opacity-[0.04] pointer-events-none"
                  style={{ backgroundImage: 'repeating-linear-gradient(0deg,#000 0,#000 1px,transparent 1px,transparent 28px),repeating-linear-gradient(90deg,#000 0,#000 1px,transparent 1px,transparent 28px)' }}
                />
              </div>

              {/* Floating accent pill — top right */}
              <div className="absolute -top-3 -right-3 bg-pink-500 text-white text-xs font-semibold px-4 py-2 rounded-full shadow-lg shadow-pink-300/40 dark:shadow-pink-900/40">
                ✦ Available Now
              </div>

              {/* Floating chip — bottom left */}
              <div className="absolute -bottom-3 left-6 bg-white dark:bg-bluegrey-800 border border-cream-300 dark:border-bluegrey-700 rounded-2xl px-4 py-2.5 shadow-lg flex items-center gap-2">
                <span className="text-base">💼</span>
                <div>
                  <div className="text-xs font-semibold text-bluegrey-800 dark:text-cream-100 leading-none">3+ Years</div>
                  <div className="text-[10px] text-bluegrey-400 mt-0.5">Professional Experience</div>
                </div>
              </div>

            </div>
          </div>

          {/* Bio */}
          <div className="reveal delay-200">
            <span className="text-xs font-semibold uppercase tracking-widest text-pink-500 block mb-3">About Me</span>
            <h2 className="font-display text-4xl lg:text-5xl leading-tight mb-6 text-bluegrey-900 dark:text-cream-100">
              The detail-lover<br />behind your business.
            </h2>
            <p className="text-bluegrey-500 dark:text-bluegrey-300 leading-relaxed mb-4">
              Hi! I'm <strong className="text-bluegrey-700 dark:text-cream-200">Czy.</strong> a virtual assistant who specializes in providing administrative support that keeps businesses organized and running seamlessly. I have experience handling administrative responsibilities that require accuracy, structure, and professionalism, including documentation, record management, and client support. 
            </p>
            <p className="text-bluegrey-500 dark:text-bluegrey-300 leading-relaxed mb-8">
              I like to ensure everything is structured and professional, so your operations stay efficient. If you are looking for someone who can manage details carefully and work independently, I aim to be a dependable support for your business operations.
            </p>
            <p className="text-bluegrey-500 dark:text-bluegrey-300 leading-relaxed mb-8">
              When I'm not organizing inboxes or scheduling back-to-back calls, you'll find me playing with my babies (A Siberian Husky, a Boston Terrier, and 6 Colorfur Cats).
            </p>
            <div className="flex flex-wrap gap-2.5">
              {['Email Management', 'Calendar Wizard', 'Project Coordination', 'Travel Planning', 'Data Entry', 'Social Media Support', 'Document Prep', 'Research'].map((skill, i) => (
                <span
                  key={skill}
                  className={`px-4 py-2 rounded-full text-xs font-medium ${
                    i % 3 === 1
                      ? 'bg-pink-50 dark:bg-pink-900/30 text-pink-600 dark:text-pink-300 border border-pink-200 dark:border-pink-800'
                      : 'bg-cream-300 dark:bg-bluegrey-700 text-bluegrey-700 dark:text-bluegrey-200'
                  }`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* - SERVICES - */}
      <section
        id="services"
        ref={servRef as React.RefObject<HTMLElement>}
        className="py-24 bg-bluegrey-800 dark:bg-bluegrey-950"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center max-w-xl mx-auto mb-16 reveal">
            <span className="text-xs font-semibold uppercase tracking-widest text-pink-300 block mb-3">Services Offered</span>
            <h2 className="font-display text-4xl lg:text-5xl leading-tight text-white">
              What I can take<br />off your plate.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <div
                key={svc.title}
                className={`reveal delay-${(i % 3) * 100 + 100} group p-8 rounded-3xl border border-white/10 bg-white/5 hover:bg-white/10 hover:-translate-y-1 transition-all duration-300 cursor-default`}
              >
                <div className="w-14 h-14 rounded-2xl bg-pink-500 flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform duration-200">
                  {svc.icon}
                </div>
                <h3 className="font-display text-xl text-white mb-3">{svc.title}</h3>
                <p className="text-bluegrey-300 text-sm leading-relaxed mb-5">{svc.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {svc.tags.map((t) => (
                    <span key={t} className="px-3 py-1 rounded-full bg-white/8 text-bluegrey-300 text-xs border border-white/10">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* - WHY CHOOSE ME - */}
      <section
        id="why-me"
        ref={whyRef as React.RefObject<HTMLElement>}
        className="py-24 bg-cream-100 dark:bg-bluegrey-900"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center max-w-xl mx-auto mb-16 reveal">
            <span className="text-xs font-semibold uppercase tracking-widest text-pink-500 block mb-3">Why Choose Me</span>
            <h2 className="font-display text-4xl lg:text-5xl leading-tight text-bluegrey-900 dark:text-cream-100">
              Not just an assistant.<br />
              <em className="not-italic gradient-text">A true partner.</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyItems.map((item, i) => (
              <div
                key={item.title}
                className={`reveal delay-${i * 100 + 100} text-center p-8 rounded-3xl border transition-all duration-200 hover:-translate-y-1 ${
                  i % 2 === 1
                    ? 'bg-pink-50 dark:bg-pink-900/20 border-pink-200 dark:border-pink-800/50'
                    : 'bg-cream-200 dark:bg-bluegrey-800 border-cream-300 dark:border-bluegrey-700'
                }`}
              >
                <span className="text-4xl block mb-4">{item.icon}</span>
                <h3 className="font-display text-lg mb-3 text-bluegrey-800 dark:text-cream-100">{item.title}</h3>
                <p className="text-sm text-bluegrey-500 dark:text-bluegrey-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Testimonial strip */}
          <div className="mt-16 reveal rounded-3xl bg-cream-200 dark:bg-bluegrey-800 border border-cream-300 dark:border-bluegrey-700 p-10 text-center">
            <blockquote className="font-display text-2xl lg:text-3xl text-bluegrey-800 dark:text-cream-100 leading-relaxed max-w-3xl mx-auto mb-6">
              "Czyra is the most reliable person I've worked with. She doesn't just complete tasks — she makes the whole business run smoother."
            </blockquote>
            <div className="text-pink-500 text-sm mb-1">★★★★★</div>
            <div className="text-sm text-bluegrey-400">— Maria Santos, CEO at Bloom Studio</div>
          </div>
        </div>
      </section>

      {/* - EXPERIENCE - */}
      <section
        id="experience"
        ref={expRef as React.RefObject<HTMLElement>}
        className="py-24 bg-cream-200 dark:bg-bluegrey-950"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Timeline */}
          <div className="lg:col-span-3 reveal">
            <span className="text-xs font-semibold uppercase tracking-widest text-pink-500 block mb-3">Experience</span>
            <h2 className="font-display text-4xl lg:text-5xl leading-tight mb-12 text-bluegrey-900 dark:text-cream-100">
              My professional<br />journey.
            </h2>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-5 top-2 bottom-2 w-0.5 bg-gradient-to-b from-pink-400 via-pink-300 to-pink-100 dark:to-pink-900" />

              <div className="space-y-12">
                {timeline.map((item, i) => (
                  <div key={i} className={`relative pl-14 reveal delay-${i * 150 + 100}`}>
                    {/* Dot */}
                    <div className="absolute left-[14px] top-1.5 w-3 h-3 rounded-full bg-pink-500 border-2 border-cream-200 dark:border-bluegrey-950 shadow-sm" />
                    <span className="text-xs font-semibold text-pink-500 uppercase tracking-widest">{item.period}</span>
                    <h3 className="font-display text-xl mt-1 mb-0.5 text-bluegrey-800 dark:text-cream-100">{item.role}</h3>
                    <div className="text-sm text-bluegrey-400 dark:text-bluegrey-400 mb-2">{item.company}</div>
                    <p className="text-sm text-bluegrey-500 dark:text-bluegrey-300 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tools */}
          <div className="lg:col-span-2 reveal delay-200">
            <h3 className="font-display text-2xl mb-8 text-bluegrey-800 dark:text-cream-100">Tools & Platforms</h3>
            <div className="grid grid-cols-2 gap-3">
              {tools.map((tool) => (
                <div
                  key={tool.name}
                  className="flex items-center gap-3 bg-cream-100 dark:bg-bluegrey-800 border border-cream-300 dark:border-bluegrey-700 rounded-2xl px-4 py-3 text-sm font-medium text-bluegrey-700 dark:text-bluegrey-200 hover:border-pink-300 dark:hover:border-pink-700 transition-colors"
                >
                  <span className="text-xl">{tool.emoji}</span>
                  {tool.name}
                </div>
              ))}
            </div>

            {/* Resume CTA */}
            <div className="mt-10 p-6 rounded-3xl bg-pink-500 text-white text-center">
              <div className="text-3xl mb-3">📄</div>
              <div className="font-display text-lg mb-2">Want the full picture?</div>
              <div className="text-sm text-pink-100 mb-4">Download my resume for a complete overview of my background.</div>
              <button className="px-6 py-2.5 rounded-full bg-white text-pink-600 text-sm font-medium hover:bg-pink-50 transition-colors">
                Download CV
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* - CONTACT - */}
      <section
        id="contact"
        ref={contactRef as React.RefObject<HTMLElement>}
        className="py-24 bg-bluegrey-900 dark:bg-bluegrey-950"
      >
        <div className="max-w-3xl mx-auto px-6 lg:px-10 text-center reveal">
          <span className="text-xs font-semibold uppercase tracking-widest text-pink-400 block mb-3">Contact</span>
          <h2 className="font-display text-4xl lg:text-5xl text-white mb-4 leading-tight">
            Let's work together.
          </h2>
          <p className="text-bluegrey-300 mb-12 text-lg">
            Ready to get more done in less time? Fill out the form below and I'll get back to you within 24 hours.
          </p>

          <ContactForm />

          {/* Social links */}
          <div className="flex justify-center flex-wrap gap-3 mt-12">
            {[
              { icon: '📧', label: 'Email Me',   href: 'mailto:janeczyra09@gmail.com' },
              { icon: '💼', label: 'LinkedIn',   href: 'https://www.linkedin.com/in/czyra-jane-fenix-4941a8272/' },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/8 border border-white/15 text-white text-sm hover:bg-white/15 hover:border-pink-400 transition-all duration-200"
              >
                <span>{s.icon}</span>
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* - FOOTER - */}
      <footer className="bg-bluegrey-950 py-8 px-6 lg:px-10 border-t border-white/8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-bluegrey-500">
          <div className="font-display text-base text-bluegrey-300">
            Czyra <span className="text-pink-500 italic">Fenix</span>
          </div>
          <div>© 2026 Czyra Fenix · Virtual Administrative Assistant</div>
          <div className="text-bluegrey-600">
            Crafted with <span className="text-pink-500">♡</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
