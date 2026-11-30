'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Home, User, Cpu, FolderGit2, Mail, PhoneCall, FileText } from 'lucide-react';
import { useCV } from '@/components/CVModal';

const navLinks = [
  { id: 'home', name: 'Home', href: '#home', icon: Home },
  { id: 'about', name: 'About', href: '#about', icon: User },
  { id: 'skills', name: 'Skills', href: '#skills', icon: Cpu },
  { id: 'projects', name: 'Projects', href: '#projects', icon: FolderGit2 },
  { id: 'contact', name: 'Contact', href: '#contact', icon: Mail },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { openCV } = useCV();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const scrollPosition = window.scrollY + window.innerHeight * 0.35;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const section = document.getElementById(navLinks[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Bar: Clean NH Logo only, no border or shadow on scroll */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-colors duration-200 ${
          scrolled ? 'bg-[#060913]/85 backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 md:px-8 h-14 md:h-16 flex justify-between items-center">
          <a
            href="#home"
            aria-label="NH Home"
            className="flex items-center cursor-pointer hover:opacity-85 transition-opacity"
          >
            <div className="relative w-10 h-10 md:w-12 md:h-12 mix-blend-screen shrink-0">
              <Image src="/logo-transparent.png" alt="NH Logo" fill className="object-contain" />
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'text-blue-400 bg-blue-500/10'
                      : 'text-zinc-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
            <button
              type="button"
              onClick={openCV}
              className="ml-2 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium bg-white/5 hover:bg-white/10 border border-white/15 text-zinc-200 transition-colors cursor-pointer"
            >
              <FileText size={15} className="text-blue-400" />
              <span>Preview CV</span>
            </button>
            <a
              href="#contact"
              className="ml-2 px-4 py-2 rounded-lg text-sm font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-colors cursor-pointer"
            >
              Get in Touch
            </a>
          </nav>

          {/* Mobile App Quick Action Pills */}
          <div className="md:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={openCV}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white/10 active:bg-white/20 border border-white/15 text-white text-xs font-semibold cursor-pointer"
            >
              <FileText size={13} className="text-blue-400" />
              <span>CV</span>
            </button>
            <a
              href="tel:01786469884"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-600/90 active:bg-blue-500 text-white text-xs font-semibold cursor-pointer"
            >
              <PhoneCall size={13} />
              <span>Call</span>
            </a>
          </div>
        </div>
      </header>

      {/* Mobile App Bottom Tab Navigation */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-[#080d1a]/95 backdrop-blur-xl border-t border-white/10 px-1.5 pt-1.5 pb-[max(0.45rem,env(safe-area-inset-bottom))] shadow-[0_-10px_30px_rgba(0,0,0,0.5)]"
      >
        <div className="grid grid-cols-5 items-center gap-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setActiveSection(link.id)}
                className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl transition-colors cursor-pointer active:scale-95 ${
                  isActive
                    ? 'text-blue-400 bg-blue-500/12'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Icon size={18} strokeWidth={isActive ? 2.4 : 1.8} />
                <span className={`text-[10px] leading-none ${isActive ? 'font-semibold' : 'font-medium'}`}>
                  {link.name}
                </span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
