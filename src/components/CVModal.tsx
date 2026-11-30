'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import Image from 'next/image';
import {
  X,
  Printer,
  Mail,
  Phone,
  MapPin,
  Globe,
  ExternalLink,
  Briefcase,
  CheckCircle2,
  Code2,
  Layers,
} from 'lucide-react';

interface CVContextValue {
  isOpen: boolean;
  openCV: () => void;
  closeCV: () => void;
}

const CVContext = createContext<CVContextValue>({
  isOpen: false,
  openCV: () => {},
  closeCV: () => {},
});

export function useCV() {
  return useContext(CVContext);
}

export function PreviewCVButton({
  className = '',
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const { openCV } = useCV();
  return (
    <button type="button" onClick={openCV} className={`cursor-pointer ${className}`}>
      {children}
    </button>
  );
}

const skillGroups = [
  {
    label: 'Frontend',
    items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'Redux Toolkit'],
  },
  {
    label: 'Backend',
    items: ['Node.js', 'Express.js', 'RESTful APIs', 'JWT & Role Auth', 'GraphQL'],
  },
  {
    label: 'Database & Workflow',
    items: ['MongoDB', 'Mongoose', 'Firebase', 'Git & GitHub', 'Performance & SEO'],
  },
];

const cvProjects = [
  {
    title: 'Gymstick — Gym Management System',
    stack: 'Next.js • Tailwind CSS • Express.js • MongoDB',
    summary:
      'Multi-role fitness platform featuring public website, Trainer Panel, and Admin Dashboard for membership and schedule management.',
    url: 'https://nextjs.gymstick.appstick.com.bd/',
  },
  {
    title: 'Lawstick — Law Firm Management',
    stack: 'Next.js • Tailwind CSS • Express.js • MongoDB',
    summary:
      'Legal practice platform with dedicated User, Attorney, and Admin dashboards engineered for case and client workflows.',
    url: 'https://lawfirm.appstick.com.bd/',
  },
  {
    title: 'Gostick — Car Rental Platform',
    stack: 'Next.js • Tailwind CSS • Express.js • MongoDB',
    summary:
      'End-to-end car rental system supporting customer bookings, vendor fleet operations, and administrative control.',
    url: 'https://gostick.appstick.com.bd/',
  },
  {
    title: 'Food Blogger Platform',
    stack: 'React.js • Next.js • Tailwind CSS • Firebase',
    summary:
      'Responsive culinary blog and recipe showcase application built with Next.js and Firebase integration.',
    url: 'https://food-blogger-lejr.vercel.app/',
  },
];

export function CVProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openCV = () => setIsOpen(true);
  const closeCV = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCV();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <CVContext.Provider value={{ isOpen, openCV, closeCV }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm overflow-y-auto px-2.5 py-4 sm:p-6 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="CV Preview"
          onClick={closeCV}
        >
          {/* Sticky Top Action Bar */}
          <div
            className="no-print sticky top-0 z-20 w-full max-w-[900px] mx-auto mb-3 sm:mb-4 flex items-center justify-between gap-3 px-3.5 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-[#0c1222]/95 border border-white/15 backdrop-blur-md shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-bold text-white truncate">
                Curriculum Vitae — MD Nijam Hossen
              </p>
              <p className="text-[11px] text-zinc-400 truncate">
                Full-Stack &amp; MERN Stack Developer • 3+ Years Exp.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <Printer size={15} />
                <span>Print / Save PDF</span>
              </button>
              <button
                type="button"
                onClick={closeCV}
                aria-label="Close CV preview"
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-zinc-200 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Printable Executive A4 Resume Document */}
          <div
            id="cv-print-area"
            className="w-full max-w-[900px] mx-auto mb-8 bg-white text-slate-900 rounded-xl shadow-2xl overflow-hidden border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Executive Header with nijam3.png */}
            <div className="bg-slate-900 text-white px-5 py-6 sm:px-9 sm:py-7 border-b-4 border-blue-600">
              <div className="flex flex-col sm:flex-row items-center sm:items-center gap-5 sm:gap-6">
                {/* Clean Portrait Frame for nijam3.png */}
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-b from-blue-50 to-slate-200 border-2 border-blue-400/60 overflow-hidden shadow-lg shrink-0">
                  <Image
                    src="/nijam3.png"
                    alt="MD Nijam Hossen"
                    width={1230}
                    height={1278}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Name, Role & Badges */}
                <div className="flex-1 text-center sm:text-left">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-[11px] font-semibold">
                      <Briefcase size={11} /> 3+ Years Office Experience
                    </span>
                  </div>

                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                    MD NIJAM HOSSEN
                  </h1>
                  <p className="text-sm sm:text-base font-semibold text-blue-300 mt-0.5">
                    Full-Stack &amp; MERN Stack Web Developer
                  </p>
                  <p className="text-xs text-slate-300 mt-1.5">
                    React.js • Next.js • TypeScript • Node.js • Express.js • MongoDB
                  </p>
                </div>
              </div>
            </div>

            {/* Two-Column Executive Resume Body */}
            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Left Sidebar */}
              <aside className="md:col-span-4 bg-slate-50 border-b md:border-b-0 md:border-r border-slate-200 p-5 sm:p-7 space-y-6">
                {/* Contact Info */}
                <div>
                  <h2 className="text-[11px] font-extrabold uppercase tracking-widest text-blue-700 border-b border-slate-200 pb-1.5 mb-3">
                    Contact Details
                  </h2>
                  <ul className="space-y-2.5 text-xs text-slate-700">
                    <li className="flex items-start gap-2">
                      <Mail size={14} className="text-blue-700 shrink-0 mt-0.5" />
                      <span className="break-all font-medium">nijamhossen64@gmail.com</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Phone size={14} className="text-blue-700 shrink-0 mt-0.5" />
                      <span className="font-medium">01786469884, 01581880956</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <MapPin size={14} className="text-blue-700 shrink-0 mt-0.5" />
                      <span className="font-medium">Khulna, Bangladesh</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Globe size={14} className="text-blue-700 shrink-0 mt-0.5" />
                      <a
                        href="https://nijam.mrlegent99.xyz/"
                        target="_blank"
                        rel="noreferrer"
                        className="break-all font-medium hover:text-blue-700 hover:underline cursor-pointer"
                      >
                        nijam.mrlegent99.xyz
                      </a>
                    </li>
                    <li className="flex items-start gap-2">
                      <Briefcase size={14} className="text-blue-700 shrink-0 mt-0.5" />
                      <a
                        href="https://nhsoft.mrlegent99.xyz/"
                        target="_blank"
                        rel="noreferrer"
                        className="break-all font-medium hover:text-blue-700 hover:underline cursor-pointer"
                      >
                        nhsoft.mrlegent99.xyz (Business)
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Technical Stack */}
                <div>
                  <h2 className="text-[11px] font-extrabold uppercase tracking-widest text-blue-700 border-b border-slate-200 pb-1.5 mb-3">
                    Technical Stack
                  </h2>
                  <div className="space-y-3.5">
                    {skillGroups.map((group) => (
                      <div key={group.label}>
                        <p className="text-xs font-bold text-slate-900 mb-1.5">{group.label}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {group.items.map((item) => (
                            <span
                              key={item}
                              className="text-[11px] px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700 font-medium"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Professional Links */}
                <div>
                  <h2 className="text-[11px] font-extrabold uppercase tracking-widest text-blue-700 border-b border-slate-200 pb-1.5 mb-3">
                    Profiles &amp; Links
                  </h2>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    <li>
                      <a
                        href="https://nijam.mrlegent99.xyz/"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-blue-700 hover:underline font-medium break-all cursor-pointer"
                      >
                        Portfolio: nijam.mrlegent99.xyz
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://nhsoft.mrlegent99.xyz/"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-blue-700 hover:underline font-medium break-all cursor-pointer"
                      >
                        Business: nhsoft.mrlegent99.xyz
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://github.com/NH-Nijam"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-blue-700 hover:underline font-medium break-all cursor-pointer"
                      >
                        github.com/NH-Nijam
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.linkedin.com/in/md-nijam-hossen-789081264/"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-blue-700 hover:underline font-medium break-all cursor-pointer"
                      >
                        linkedin.com/in/md-nijam-hossen-789081264
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.facebook.com/Nijam237112/"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-blue-700 hover:underline font-medium break-all cursor-pointer"
                      >
                        facebook.com/Nijam237112
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.instagram.com/nijamrider420/"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-blue-700 hover:underline font-medium break-all cursor-pointer"
                      >
                        instagram.com/nijamrider420
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Key Strengths */}
                <div>
                  <h2 className="text-[11px] font-extrabold uppercase tracking-widest text-blue-700 border-b border-slate-200 pb-1.5 mb-3">
                    Core Strengths
                  </h2>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    <li className="flex items-center gap-1.5">
                      <Code2 size={12} className="text-blue-700 shrink-0" />
                      <span>Clean TypeScript &amp; React Code</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Layers size={12} className="text-blue-700 shrink-0" />
                      <span>Multi-Role Dashboard Systems</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 size={12} className="text-blue-700 shrink-0" />
                      <span>Office Team Delivery &amp; Ownership</span>
                    </li>
                  </ul>
                </div>
              </aside>

              {/* Right Main Content */}
              <div className="md:col-span-8 p-5 sm:p-7 md:p-8 space-y-6">
                {/* Summary */}
                <section>
                  <h2 className="text-xs font-extrabold uppercase tracking-widest text-blue-700 border-b border-slate-200 pb-1.5 mb-3">
                    Professional Summary
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    Results-driven Full-Stack &amp; MERN Stack Web Developer with over 3 years of hands-on experience in professional office environments. Proven track record of architecting, developing, and shipping scalable multi-panel web platforms using React.js, Next.js, TypeScript, Node.js, Express.js, and MongoDB—focused on clean code quality, API security, and reliable user experiences.
                  </p>
                </section>

                {/* Experience */}
                <section>
                  <h2 className="text-xs font-extrabold uppercase tracking-widest text-blue-700 border-b border-slate-200 pb-1.5 mb-3">
                    Work Experience
                  </h2>
                  <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-slate-900">
                          Full-Stack &amp; MERN Stack Web Developer
                        </h3>
                        <p className="text-xs font-medium text-slate-500">
                          Collaborative Office &amp; Production Software Delivery
                        </p>
                      </div>
                      <span className="text-[11px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-full w-fit">
                        3+ Years Experience
                      </span>
                    </div>
                    <ul className="list-disc pl-4 space-y-1.5 text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                      <li>
                        Architected and delivered production-grade web applications across User, Vendor/Trainer/Attorney, and Admin panels.
                      </li>
                      <li>
                        Built secure RESTful backend APIs with Node.js, Express.js, MongoDB aggregations, and JWT role-based access control.
                      </li>
                      <li>
                        Developed responsive, accessible, and SEO-optimized frontends with Next.js, TypeScript, Redux Toolkit, and Tailwind CSS.
                      </li>
                      <li>
                        Collaborated within office engineering teams on code reviews, requirement analysis, API integration, and production releases.
                      </li>
                    </ul>
                  </div>
                </section>

                {/* Key Production Projects */}
                <section>
                  <h2 className="text-xs font-extrabold uppercase tracking-widest text-blue-700 border-b border-slate-200 pb-1.5 mb-3">
                    Key Production Projects
                  </h2>
                  <div className="space-y-3">
                    {cvProjects.map((project) => (
                      <div
                        key={project.title}
                        className="border-l-2 border-blue-600 pl-3.5 py-0.5 flex flex-col sm:flex-row sm:items-start justify-between gap-1.5"
                      >
                        <div>
                          <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                            {project.title}
                          </h3>
                          <p className="text-[11px] font-semibold text-blue-700 mb-0.5">
                            {project.stack}
                          </p>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {project.summary}
                          </p>
                        </div>
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noreferrer"
                          className="no-print inline-flex items-center gap-1 text-[11px] font-semibold text-blue-700 hover:underline shrink-0 cursor-pointer"
                        >
                          Live <ExternalLink size={11} />
                        </a>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      )}
    </CVContext.Provider>
  );
}
