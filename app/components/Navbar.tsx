'use client'

import { useState, useEffect } from 'react'
import ThemeToggle from './ThemeToggle'

const navLinks = [
  { label: 'About',      href: '#about'      },
  { label: 'Services',   href: '#services'   },
  { label: 'Why Me',     href: '#why-me'     },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact',    href: '#contact'    },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`
        fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${scrolled
          ? 'bg-cream-100/90 dark:bg-bluegrey-950/90 backdrop-blur-md shadow-sm border-b border-cream-300 dark:border-bluegrey-800'
          : 'bg-transparent'
        }
      `}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">
        <a href="#" className="font-display text-xl font-semibold text-bluegrey-800 dark:text-cream-100">
          Czyra <span className="text-pink-500 italic">Fenix</span>
        </a>

        <ul className="hidden md:flex gap-8 items-center list-none">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-bluegrey-500 dark:text-bluegrey-300 hover:text-pink-500 dark:hover:text-pink-400 transition-colors duration-200 tracking-wide"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#contact"
            className="px-5 py-2.5 rounded-full bg-pink-500 hover:bg-pink-600 text-white text-sm font-medium transition-colors duration-200 shadow-sm"
          >
            Let's Work Together
          </a>
        </div>

        <button
          className="md:hidden text-bluegrey-700 dark:text-bluegrey-200 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="text-2xl">{menuOpen ? '✕' : '☰'}</span>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-cream-100 dark:bg-bluegrey-950 border-t border-cream-300 dark:border-bluegrey-800 px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-bluegrey-600 dark:text-bluegrey-300 hover:text-pink-500 py-1"
            >
              {link.label}
            </a>
          ))}
          <div className="flex items-center gap-3 pt-2">
            <ThemeToggle />
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="px-5 py-2.5 rounded-full bg-pink-500 text-white text-sm font-medium"
            >
              Let's Work Together
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
