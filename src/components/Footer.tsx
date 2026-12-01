import Image from 'next/image';
import { Mail, Phone, MapPin, FileText, ArrowUpRight, MessageCircle, Globe } from 'lucide-react';
import { PreviewCVButton } from '@/components/CVModal';
import { FadeIn } from '@/components/MotionPrimitives';

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-gradient-to-b from-transparent via-[#050814]/85 to-[#04070f] pt-10 pb-5 md:pt-14 md:pb-8">
      <FadeIn className="max-w-[1320px] mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-10 pb-6 md:pb-10">
          {/* Brand Logo Only & Summary */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" aria-label="NH Home" className="inline-flex items-center cursor-pointer">
              <div className="relative w-14 h-14 mix-blend-screen shrink-0">
                <Image src="/logo-transparent.png" alt="NH Logo" fill className="object-contain" />
              </div>
            </a>

            <p className="text-sm text-zinc-400 leading-relaxed max-w-[380px]">
              Professional Web Developer with 3+ years of office experience building reliable, scalable, and user-focused web applications with Next.js, React, Node.js, and MongoDB.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <PreviewCVButton className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors">
                <FileText size={14} />
                <span>Preview CV</span>
              </PreviewCVButton>
              <a
                href="https://nhsoft.mrlegent99.xyz/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-blue-500/15 text-zinc-200 hover:text-blue-400 text-xs font-semibold transition-colors cursor-pointer"
              >
                <Globe size={14} className="text-blue-400" />
                <span>My Business</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-zinc-400 hover:text-blue-400 transition-colors inline-flex items-center gap-1 cursor-pointer"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Contact Info
            </h3>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li>
                <a
                  href="mailto:nijamhossen64@gmail.com"
                  className="inline-flex items-center gap-2.5 hover:text-blue-400 transition-colors cursor-pointer break-all"
                >
                  <Mail size={15} className="text-blue-400 shrink-0" />
                  <span>nijamhossen64@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:01786469884"
                  className="inline-flex items-center gap-2.5 hover:text-blue-400 transition-colors cursor-pointer"
                >
                  <Phone size={15} className="text-blue-400 shrink-0" />
                  <span>01786469884, 01581880956</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin size={15} className="text-blue-400 shrink-0" />
                <span>Khulna, Bangladesh</span>
              </li>
              <li>
                <a
                  href="https://nhsoft.mrlegent99.xyz/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-blue-400 transition-colors cursor-pointer break-all"
                >
                  <Globe size={15} className="text-blue-400 shrink-0" />
                  <span>nhsoft.mrlegent99.xyz</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links (Facebook, LinkedIn, Instagram, GitHub, WhatsApp) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Social &amp; Connect
            </h3>
            <div className="grid grid-cols-2 gap-2.5 text-xs sm:text-sm">
              <a
                href="https://www.facebook.com/Nijam237112/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 hover:bg-blue-600/20 text-zinc-200 hover:text-blue-400 transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0" aria-hidden="true">
                    <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
                  </svg>
                  Facebook
                </span>
                <ArrowUpRight size={13} />
              </a>

              <a
                href="https://www.linkedin.com/in/md-nijam-hossen-789081264/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 hover:bg-sky-500/20 text-zinc-200 hover:text-sky-400 transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  LinkedIn
                </span>
                <ArrowUpRight size={13} />
              </a>

              <a
                href="https://www.instagram.com/nijamrider420/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 hover:bg-pink-500/20 text-zinc-200 hover:text-pink-400 transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                  </svg>
                  Instagram
                </span>
                <ArrowUpRight size={13} />
              </a>

              <a
                href="https://github.com/NH-Nijam"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 hover:bg-blue-500/15 text-zinc-200 hover:text-blue-400 transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0" aria-hidden="true">
                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.97 10.97 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.73.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                  </svg>
                  GitHub
                </span>
                <ArrowUpRight size={13} />
              </a>

              <a
                href="https://wa.me/8801786469884"
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 inline-flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 hover:bg-emerald-500/15 text-zinc-200 hover:text-emerald-400 transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <MessageCircle size={15} className="shrink-0" />
                  WhatsApp Chat
                </span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-400 text-center sm:text-left">
          <p>© {new Date().getFullYear()} MD Nijam Hossen. All rights reserved.</p>
          <a
            href="https://nhsoft.mrlegent99.xyz/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600/15 hover:bg-blue-600 text-blue-300 hover:text-white font-semibold transition-colors cursor-pointer"
          >
            <Globe size={13} />
            <span>Visit Business Site (NH Soft)</span>
            <ArrowUpRight size={13} />
          </a>
        </div>
      </FadeIn>
    </footer>
  );
}
