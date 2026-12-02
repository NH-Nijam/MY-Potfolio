'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import {
  X,
  Printer,
  Download,
  Mail,
  Phone,
  MapPin,
  Link2,
  ExternalLink,
  Globe,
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

const technicalSkills = [
  {
    group: 'Frontend',
    items: ['React.js', 'Next.js', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3'],
  },
  {
    group: 'Styling & UI',
    items: ['Tailwind CSS', 'Shadcn UI', 'Ant Design', 'SCSS', 'Framer Motion', 'Swiper.js'],
  },
  {
    group: 'Backend',
    items: ['Node.js', 'Express.js', 'NestJS', 'MongoDB', 'Mongoose', 'CRUD', 'JWT', 'RBAC'],
  },
  {
    group: 'API & Tools',
    items: ['REST APIs', 'Swagger', 'Axios', 'Fetch', 'Postman', 'Git', 'GitHub', 'VS Code', 'Vercel'],
  },
];

const coreCompetencies = [
  'Multi-Panel SaaS & Admin Dashboards',
  'Role-Based Access Control (RBAC) & JWT',
  'Reusable Component Architecture',
  'REST API & Swagger Integration',
  'Responsive, SEO-Friendly Web UI',
];

const experienceHighlights = [
  'Architected multi-panel production platforms across User, Vendor, Trainer, Attorney, and Admin dashboards.',
  'Built secure RESTful APIs and structured documentation using Node.js, Express.js, NestJS, Swagger, JWT, and RBAC.',
  'Delivered responsive, accessible, SEO-ready interfaces with React.js, Next.js, TypeScript, Tailwind CSS, Shadcn UI, and Ant Design.',
];

type CVRoleKey = 'web' | 'frontend' | 'mern';

const cvRoleOptions: Record<
  CVRoleKey,
  {
    label: string;
    title: string;
    fileSlug: string;
    summary: string;
  }
> = {
  web: {
    label: 'Web Developer',
    title: 'Web Developer',
    fileSlug: 'MD_Nijam_Hossen_Web_Developer_CV',
    summary:
      'Web Developer with over 3 years of professional office experience building responsive, business-ready web applications. Skilled in React.js, Next.js, JavaScript (ES6+), TypeScript, Tailwind CSS, Shadcn UI, Ant Design, and REST API integration. Experienced in reusable component architecture, multi-panel SaaS UI implementation, and frontend debugging, with backend expertise in Node.js, Express.js, NestJS, Swagger, and MongoDB.',
  },
  frontend: {
    label: 'Frontend Developer',
    title: 'Frontend Developer',
    fileSlug: 'MD_Nijam_Hossen_Frontend_Developer_CV',
    summary:
      'Frontend Developer with over 3 years of professional office experience crafting responsive, high-performance web applications. Skilled in React.js, Next.js, JavaScript (ES6+), TypeScript, Tailwind CSS, Shadcn UI, Ant Design, and REST API integration. Experienced in reusable component architecture, multi-panel SaaS UI systems, and frontend optimization, alongside working knowledge of Node.js, Express.js, NestJS, Swagger, and MongoDB.',
  },
  mern: {
    label: 'MERN Developer',
    title: 'MERN Developer',
    fileSlug: 'MD_Nijam_Hossen_MERN_Developer_CV',
    summary:
      'MERN Developer with over 3 years of professional office experience building end-to-end, scalable full-stack web applications. Skilled in MongoDB, Express.js, React.js, Next.js, Node.js, NestJS, TypeScript, Tailwind CSS, Shadcn UI, and Ant Design. Experienced in multi-panel SaaS architecture, secure REST APIs with JWT & RBAC, Swagger documentation, and modern responsive frontend delivery.',
  },
};

const cvProjects = [
  {
    title: 'Shopstick',
    tag: 'POS & E-Commerce',
    description:
      'POS & E-commerce Management System — Engineered multiple business modules including HRM (Human Resource Management), SMS Marketing, Sales Representative (SR) Management, and E-commerce workflows.',
    stack: 'Next.js, Tailwind CSS, Express.js, MongoDB',
    link: 'https://shopstick.com.bd/',
  },
  {
    title: 'Gymstick',
    tag: 'Frontend Developer',
    description:
      'Comprehensive gym management platform featuring public landing pages, member/trainer workflows, and an administrative management dashboard.',
    stack: 'React.js, Next.js, Tailwind CSS, Ant Design, Framer Motion',
    link: 'https://nextjs.gymstick.appstick.com.bd/',
  },
  {
    title: 'Gymstick-pro',
    tag: 'SaaS Platform',
    description:
      'Multi-tenant SaaS gym management platform engineered with modular dashboard views, schedule tools, and smooth motion interactions.',
    stack: 'React.js, Next.js, Tailwind CSS, Ant Design, Framer Motion',
    link: 'https://gymstickpro.appstick.com.bd/',
  },
  {
    title: 'Lawstick / Law firm',
    tag: 'Full Stack',
    description:
      'Role-based legal practice suite supporting User appointments, Attorney portals, case tracking, and Admin operational control.',
    stack: 'Next.js, Tailwind CSS, Ant Design, MERN Stack',
    link: 'https://lawfirm.appstick.com.bd/',
  },
  {
    title: 'Gostick',
    tag: 'MERN Platform',
    description:
      'Vehicle rental platform supporting customer vehicle bookings, Vendor fleet inventory management, and Admin oversight.',
    stack: 'Next.js, Tailwind CSS, Express.js, MongoDB',
    link: 'https://gostick.appstick.com.bd/',
  },
  {
    title: 'Roofstick (Real Estate)',
    tag: 'Full Stack',
    description:
      'Real Estate management system with property listings, client inquiry tracking, and full-stack dashboard operations.',
    stack: 'Next.js, Tailwind CSS, Ant Design, MERN Stack',
    link: 'https://roofstick.appstick.com.bd/',
  },
];

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-slate-300 pb-1.5 mb-2.5">
      <span className="w-1.5 h-3.5 rounded-sm bg-slate-800 shrink-0" />
      <h2 className="text-[11px] font-bold tracking-[0.14em] uppercase text-slate-900">
        {title}
      </h2>
    </div>
  );
}

export function CVProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<CVRoleKey>('web');

  const activeRole = cvRoleOptions[selectedRole];
  const openCV = () => setIsOpen(true);
  const closeCV = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCV();
    };
    document.body.style.overflow = 'hidden';
    document.body.classList.add('cv-print-mode');
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      document.body.classList.remove('cv-print-mode');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handlePrintOrPDF = () => {
    const previousTitle = document.title;
    document.title = activeRole.fileSlug;

    const restoreTitle = () => {
      document.title = previousTitle;
      window.removeEventListener('afterprint', restoreTitle);
    };
    window.addEventListener('afterprint', restoreTitle);
    window.print();

    setTimeout(() => {
      document.title = previousTitle;
    }, 1000);
  };

  return (
    <CVContext.Provider value={{ isOpen, openCV, closeCV }}>
      {children}

      {isOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            id="cv-modal-portal"
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm overflow-y-auto px-2.5 py-4 sm:p-6 md:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="CV Preview"
            onClick={closeCV}
          >
          {/* Sticky Top Action Bar */}
          <div
            className="no-print sticky top-0 z-20 w-full max-w-[820px] mx-auto mb-3 sm:mb-4 flex flex-col gap-2.5 px-3.5 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-[#0b1120]/95 backdrop-blur-md border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-8 h-8 shrink-0">
                  <Image
                    src="/logo-transparent.png"
                    alt="NH Logo"
                    fill
                    unoptimized
                    className="object-contain"
                  />
                </div>
                <div className="h-5 w-px bg-white/15 hidden sm:block shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold text-white truncate">
                    MD Nijam Hossen — 1-Page Executive CV
                  </p>
                  <p className="text-[11px] text-slate-400 truncate">
                    Print &amp; Save as PDF match the exact 1-page A4 layout
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrintOrPDF}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Printer size={14} />
                  <span>Print</span>
                </button>
                <button
                  type="button"
                  onClick={handlePrintOrPDF}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Download size={14} />
                  <span>Download PDF</span>
                </button>
                <button
                  type="button"
                  onClick={closeCV}
                  aria-label="Close CV preview"
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-zinc-200 transition-colors cursor-pointer"
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            {/* 3 Role Options Switcher */}
            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-white/10">
              <span className="text-[11px] font-medium text-slate-400 mr-1">
                CV Role:
              </span>
              {(Object.keys(cvRoleOptions) as CVRoleKey[]).map((key) => {
                const isActive = selectedRole === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedRole(key)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-blue-600 text-white'
                        : 'bg-white/5 hover:bg-white/10 text-slate-300'
                    }`}
                  >
                    {cvRoleOptions[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 1-Page A4 Resume Document (Clean White Header, Full 1-Page Fill) */}
          <div
            id="cv-print-area"
            className="w-full max-w-[820px] md:min-h-[1122px] mx-auto mb-8 bg-white text-slate-900 rounded-xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Clean Colorless Executive White Header */}
            <header className="bg-white text-slate-900 px-6 py-4 sm:px-7 sm:py-4.5 border-b-2 border-slate-900 shrink-0">
              <div className="cv-header-row flex flex-col-reverse sm:flex-row items-center justify-between gap-5">
                <div className="flex-1 text-center sm:text-left min-w-0">
                  <h1 className="text-2xl sm:text-[29px] font-extrabold tracking-tight text-slate-900 leading-tight">
                    MD Nijam Hossen
                  </h1>
                  <p className="text-xs sm:text-[13.5px] font-bold text-slate-700 mt-0.5 tracking-wide uppercase">
                    {activeRole.title}
                  </p>

                  {/* Contact Info Row */}
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-[11px] text-slate-700 mt-2.5">
                    <a
                      href="mailto:nijamhossen64@gmail.com"
                      className="inline-flex items-center gap-1.5 hover:text-slate-950 cursor-pointer"
                    >
                      <Mail size={11.5} className="text-slate-700 shrink-0" />
                      <span>nijamhossen64@gmail.com</span>
                    </a>
                    <a
                      href="tel:01786469884"
                      className="inline-flex items-center gap-1.5 hover:text-slate-950 cursor-pointer"
                    >
                      <Phone size={11.5} className="text-slate-700 shrink-0" />
                      <span>01786469884</span>
                    </a>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={11.5} className="text-slate-700 shrink-0" />
                      <span>Khulna, Bangladesh</span>
                    </span>
                  </div>

                  {/* Links Row */}
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3.5 gap-y-1 text-[10.5px] text-slate-600 mt-2 font-medium">
                    <a
                      href="https://nijam.mrlegent99.xyz/"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:text-slate-950 underline-offset-2 hover:underline cursor-pointer"
                    >
                      <Link2 size={11} className="text-slate-700 shrink-0" />
                      <span>Portfolio</span>
                    </a>
                    <a
                      href="https://nhsoft.mrlegent99.xyz/"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:text-slate-950 underline-offset-2 hover:underline cursor-pointer"
                    >
                      <Globe size={11} className="text-slate-700 shrink-0" />
                      <span>Business (NH Soft)</span>
                    </a>
                    <a
                      href="https://www.linkedin.com/in/md-nijam-hossen-789081264/"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:text-slate-950 underline-offset-2 hover:underline cursor-pointer"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        className="w-[11px] h-[11px] text-slate-700 shrink-0"
                      >
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                      </svg>
                      <span>LinkedIn</span>
                    </a>
                    <a
                      href="https://github.com/NH-Nijam"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:text-slate-950 underline-offset-2 hover:underline cursor-pointer"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        className="w-[11px] h-[11px] text-slate-700 shrink-0"
                      >
                        <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                      </svg>
                      <span>GitHub</span>
                    </a>
                    <a
                      href="https://www.facebook.com/Nijam237112/"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:text-slate-950 underline-offset-2 hover:underline cursor-pointer"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        className="w-[11px] h-[11px] text-slate-700 shrink-0"
                      >
                        <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
                      </svg>
                      <span>Facebook</span>
                    </a>
                  </div>
                </div>

                {/* High-Clarity Studio Headshot */}
                <div className="w-[94px] h-[108px] sm:w-[100px] sm:h-[114px] rounded-lg ring-1 ring-slate-300 overflow-hidden shrink-0 shadow-sm bg-slate-100">
                  <Image
                    src="/nijam-cv-hd.png"
                    alt="MD Nijam Hossen"
                    width={760}
                    height={860}
                    unoptimized
                    priority
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </header>

            {/* Full-Page Balanced 2-Column Body */}
            <div className="cv-two-col grid grid-cols-1 md:grid-cols-[36%_64%] flex-1">
              {/* Left Sidebar */}
              <aside className="cv-sidebar bg-slate-50/90 border-b md:border-b-0 md:border-r border-slate-200 px-5 py-5 sm:px-6 flex flex-col justify-between gap-4">
                <div className="space-y-4">
                  {/* Technical Skills */}
                  <section>
                    <SectionHeading title="Technical Skills" />
                    <div className="space-y-2.5">
                      {technicalSkills.map((skill) => (
                        <div key={skill.group}>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-800 mb-1">
                            {skill.group}
                          </p>
                          <div className="flex flex-wrap gap-1">
                            {skill.items.map((item) => (
                              <span
                                key={item}
                                className="inline-block bg-white border border-slate-200 text-slate-800 px-1.5 py-0.5 rounded-[4px] text-[10px] font-medium leading-tight"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Core Competencies */}
                  <section>
                    <SectionHeading title="Core Competencies" />
                    <ul className="space-y-1.5 text-[10.8px] text-slate-700 leading-snug">
                      {coreCompetencies.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-600 mt-1.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  {/* Professional Certification */}
                  <section>
                    <SectionHeading title="Professional Certification" />
                    <div className="space-y-2.5 text-[11px]">
                      <div className="border-l-2 border-slate-400 pl-2.5">
                        <p className="font-bold text-slate-900 leading-snug">
                          Web Development Course
                        </p>
                        <p className="text-slate-600 text-[10.5px]">Programming Hero</p>
                        <p className="text-slate-500 text-[10px] mt-0.5">
                          Full-Stack MERN, React.js &amp; REST APIs
                        </p>
                      </div>
                      <div className="border-l-2 border-slate-400 pl-2.5">
                        <p className="font-bold text-slate-900 leading-snug">
                          Web Development Intern
                        </p>
                        <p className="text-slate-600 text-[10.5px]">Appstick Limited</p>
                        <p className="text-slate-500 text-[10px] mt-0.5">
                          Production UI, Next.js &amp; Team Collaboration
                        </p>
                      </div>
                    </div>
                  </section>

                  {/* Education Certification */}
                  <section>
                    <SectionHeading title="Education Certification" />
                    <div className="border-l-2 border-slate-400 pl-2.5 text-[11px]">
                      <p className="font-bold text-slate-900 leading-snug">
                        Diploma in Computer Engineering
                      </p>
                      <p className="text-slate-600 text-[10.5px] mt-0.5">
                        Mangrove Institute of Science &amp; Technology
                      </p>
                      <p className="text-slate-500 text-[10px] mt-0.5">Khulna, Bangladesh</p>
                    </div>
                  </section>
                </div>

                {/* Language anchored neatly at bottom of sidebar */}
                <section>
                  <SectionHeading title="Language" />
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <div className="bg-white border border-slate-200 rounded-md px-2.5 py-1.5">
                      <p className="font-bold text-slate-900">Bangla</p>
                      <p className="text-slate-500 text-[10px]">Native</p>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-md px-2.5 py-1.5">
                      <p className="font-bold text-slate-900">English</p>
                      <p className="text-slate-500 text-[10px]">Standard</p>
                    </div>
                  </div>
                </section>
              </aside>

              {/* Right Main Content */}
              <main className="bg-white px-5 py-4 sm:px-7 sm:py-5 flex flex-col justify-between gap-3.5">
                <div className="space-y-3.5">
                  {/* Summary */}
                  <section>
                    <SectionHeading title="Summary" />
                    <p className="border-l-2 border-slate-700 pl-3 text-[11px] sm:text-[11.5px] text-slate-700 leading-[1.55]">
                      {activeRole.summary}
                    </p>
                  </section>

                  {/* Experience & Key Deliverables */}
                  <section>
                    <SectionHeading title="Experience & Deliverables" />
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <h3 className="text-[12px] font-bold text-slate-900">
                          {activeRole.title}
                        </h3>
                        <span className="text-[10px] font-semibold text-slate-700 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded">
                          3+ Years Office &amp; Industry Experience
                        </span>
                      </div>
                      <ul className="space-y-1 text-[10.8px] sm:text-[11px] text-slate-700 leading-[1.45]">
                        {experienceHighlights.map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-700 mt-1.5 shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </section>

                  {/* Professional Projects */}
                  <section>
                    <SectionHeading title="Professional Projects" />
                    <div className="space-y-2">
                      {cvProjects.map((project) => (
                        <div
                          key={project.title}
                          className="pb-2 border-b border-slate-100 last:border-b-0 last:pb-0"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <h3 className="text-[12px] font-bold text-slate-900">
                                {project.title}
                              </h3>
                              <span className="text-[9.5px] font-semibold uppercase tracking-wide text-slate-700 bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded">
                                {project.tag}
                              </span>
                            </div>
                            {project.link && (
                              <a
                                href={project.link}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-800 hover:text-slate-950 underline decoration-slate-400 underline-offset-2 cursor-pointer"
                              >
                                <span>Live Link</span>
                                <ExternalLink size={10} />
                              </a>
                            )}
                          </div>
                          <p className="text-[10.6px] sm:text-[11px] text-slate-700 leading-[1.42] mt-1">
                            {project.description}
                          </p>
                          <p className="text-[10px] text-slate-500 mt-0.5 font-medium">
                            Tech: {project.stack}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              </main>
            </div>
          </div>
        </div>,
          document.body
        )}
    </CVContext.Provider>
  );
}
