'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { X, Printer, Download, ExternalLink } from 'lucide-react';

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

type CVVariantKey = 'frontend' | 'fullstack';

const cvVariants: Record<
  CVVariantKey,
  {
    label: string;
    headline: string;
    pdfPath: string;
    fileName: string;
    summary: string;
    skills: { group: string; items: string }[];
    roleTitle: string;
    bullets: string[];
  }
> = {
  frontend: {
    label: 'Frontend Developer',
    headline: 'Frontend Developer',
    pdfPath: '/MD_Nijam_Hossen_Frontend_Developer_Resume.pdf',
    fileName: 'MD_Nijam_Hossen_Frontend_Developer_Resume.pdf',
    summary:
      'Frontend Developer with 3+ years of industry experience building responsive web applications and multi-panel SaaS platforms. Specialized in React.js, Next.js, JavaScript (ES6+), TypeScript, Tailwind CSS, Shadcn UI, and Ant Design, with practical experience in REST API integration, JWT authentication, RBAC, Node.js, Express.js, NestJS, and MongoDB.',
    skills: [
      {
        group: 'Frontend',
        items: 'React.js, Next.js, JavaScript (ES6+), TypeScript, HTML5, CSS3',
      },
      {
        group: 'UI & Styling',
        items: 'Tailwind CSS, Shadcn UI, Ant Design, SCSS, Framer Motion, Swiper.js',
      },
      {
        group: 'API & Tools',
        items: 'REST APIs, Swagger, Axios, Fetch, Postman, Git, GitHub, VS Code, Vercel',
      },
      {
        group: 'Backend (Working Knowledge)',
        items: 'Node.js, Express.js, NestJS, MongoDB, Mongoose, JWT, RBAC',
      },
    ],
    roleTitle: 'Frontend Developer',
    bullets: [
      'Develop production web applications and modular, reusable React & Next.js component systems using TypeScript.',
      'Build responsive multi-panel SaaS dashboards for User, Vendor, Trainer, Attorney, and Admin roles with Tailwind CSS, Shadcn UI, and Ant Design.',
      'Integrate REST APIs using Axios and Fetch while collaborating closely with backend engineers on Swagger schemas and debugging.',
      'Support practical backend workflows including CRUD endpoints, JWT authentication, and RBAC across Node.js, Express.js, NestJS, and MongoDB.',
    ],
  },
  fullstack: {
    label: 'Full-Stack Developer',
    headline: 'Full-Stack Developer',
    pdfPath: '/MD_Nijam_Hossen_Full_Stack_Developer_Resume.pdf',
    fileName: 'MD_Nijam_Hossen_Full_Stack_Developer_Resume.pdf',
    summary:
      'Full-Stack Developer with 3+ years of industry experience building scalable web applications and multi-panel SaaS platforms. Strong frontend expertise in React.js, Next.js, JavaScript (ES6+), TypeScript, Tailwind CSS, Shadcn UI, and Ant Design, paired with practical backend experience in Node.js, Express.js, NestJS, MongoDB, REST APIs, JWT authentication, and RBAC.',
    skills: [
      {
        group: 'Frontend',
        items: 'React.js, Next.js, JavaScript (ES6+), TypeScript, HTML5, CSS3',
      },
      {
        group: 'UI & Styling',
        items: 'Tailwind CSS, Shadcn UI, Ant Design, SCSS, Framer Motion, Swiper.js',
      },
      {
        group: 'Backend',
        items: 'Node.js, Express.js, NestJS, MongoDB, Mongoose, JWT Authentication, RBAC',
      },
      {
        group: 'API & Tools',
        items: 'REST APIs, Swagger, Axios, Fetch, Postman, Git, GitHub, VS Code, Vercel',
      },
    ],
    roleTitle: 'Full-Stack Developer',
    bullets: [
      'Develop end-to-end features across production SaaS platforms with primary ownership of React.js, Next.js, and TypeScript frontends.',
      'Architect reusable UI components and multi-panel dashboards tailored for User, Vendor, Trainer, Attorney, and Admin roles.',
      'Contribute practical backend services, CRUD endpoints, JWT authentication, and RBAC logic using Node.js, Express.js, NestJS, and MongoDB.',
      'Integrate REST APIs via Axios and Fetch while collaborating closely with engineers using Swagger documentation and Postman.',
    ],
  },
};

const cvProjects = [
  {
    title: 'Shopstick – POS & E-commerce SaaS Platform',
    description:
      'Multi-module SaaS platform covering HRM, SMS Marketing, Sales Representative workflows, and e-commerce operations.',
    stack: 'Next.js, Tailwind CSS, Express.js, MongoDB',
    link: 'https://shopstick.com.bd/',
  },
  {
    title: 'Gymstick – Gym & SaaS Management Platform',
    description:
      'Multi-panel fitness SaaS platform with member portals, trainer scheduling dashboards, and administrative controls.',
    stack: 'React.js, Next.js, Tailwind CSS, Ant Design, Framer Motion',
    link: 'https://nextjs.gymstick.appstick.com.bd/',
  },
  {
    title: 'Lawstick – Legal Management Platform',
    description:
      'Role-based legal practice suite connecting client appointments, attorney case portals, and admin workflows.',
    stack: 'Next.js, Tailwind CSS, Ant Design, Node.js, Express.js, MongoDB',
    link: 'https://lawfirm.appstick.com.bd/',
  },
  {
    title: 'Gostick – Vehicle Rental Platform',
    description:
      'Multi-role rental platform uniting customer bookings, vendor fleet management, and administrative oversight.',
    stack: 'Next.js, Tailwind CSS, Express.js, MongoDB',
    link: 'https://gostick.appstick.com.bd/',
  },
  {
    title: 'Roofstick – Real Estate Management Platform',
    description:
      'Full-stack real estate platform built for property listings, client inquiries, and operational dashboards.',
    stack: 'Next.js, Tailwind CSS, Ant Design, Node.js, Express.js, MongoDB',
    link: 'https://roofstick.appstick.com.bd/',
  },
];

function SectionHeading({ title }: { title: string }) {
  return (
    <h2 className="text-[13.5px] font-extrabold text-[#0f2744] uppercase tracking-[0.07em] border-b border-slate-300 pb-[3px] mb-[6px]">
      {title}
    </h2>
  );
}

export function CVProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [variant, setVariant] = useState<CVVariantKey>('frontend');

  const activeCV = cvVariants[variant];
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

  const handlePrint = () => {
    const previousTitle = document.title;
    document.title = activeCV.fileName.replace(/\.pdf$/i, '');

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
            aria-label="ATS Resume Preview"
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
                      MD Nijam Hossen — {activeCV.headline} CV
                    </p>
                    <p className="text-[11px] text-slate-400 truncate">
                      1-Page ATS Resume • Ready to Print or Download PDF
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <Printer size={14} />
                    <span>Print</span>
                  </button>
                  <a
                    href={activeCV.pdfPath}
                    download={activeCV.fileName}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <Download size={14} />
                    <span>Download PDF</span>
                  </a>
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

              {/* 2 Separate CVs Selector */}
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
                <span className="text-[11px] font-medium text-slate-400">Select CV:</span>
                {(Object.keys(cvVariants) as CVVariantKey[]).map((key) => {
                  const isActive = variant === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setVariant(key)}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-blue-600 text-white'
                          : 'bg-white/5 hover:bg-white/10 text-slate-300'
                      }`}
                    >
                      {cvVariants[key].label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 1-Page A4 ATS Resume Document */}
            <div
              id="cv-print-area"
              className="w-full max-w-[820px] md:min-h-[1080px] mx-auto mb-8 bg-white text-slate-800 rounded-xl shadow-2xl px-5 py-6 sm:px-10 sm:py-8 text-[12.5px] leading-[1.45] flex flex-col justify-between gap-3.5"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <header className="border-b-2 border-[#0f2744] pb-2.5">
                <h1 className="text-[26px] sm:text-[28px] font-extrabold text-[#0f2744] tracking-tight leading-[1.12]">
                  MD Nijam Hossen
                </h1>
                <p className="text-[14.5px] sm:text-[15px] font-bold text-[#1e3a5f] mt-0.5">
                  {activeCV.headline}
                </p>

                <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] text-slate-700">
                  <a
                    href="mailto:nijamhossen64@gmail.com"
                    className="text-blue-700 hover:underline cursor-pointer"
                  >
                    nijamhossen64@gmail.com
                  </a>
                  <span className="text-slate-400">|</span>
                  <a
                    href="tel:+8801786469884"
                    className="text-blue-700 hover:underline cursor-pointer"
                  >
                    01786469884
                  </a>
                  <span className="text-slate-400">|</span>
                  <span>Khulna, Bangladesh</span>
                </div>

                <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] font-medium text-slate-600">
                  <a
                    href="https://nijam.mrlegent99.xyz/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-700 hover:underline cursor-pointer"
                  >
                    Portfolio
                  </a>
                  <span className="text-slate-400">|</span>
                  <a
                    href="https://nhsoft.mrlegent99.xyz/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-700 hover:underline cursor-pointer"
                  >
                    Business (NH Soft)
                  </a>
                  <span className="text-slate-400">|</span>
                  <a
                    href="https://www.linkedin.com/in/md-nijam-hossen-789081264/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-700 hover:underline cursor-pointer"
                  >
                    LinkedIn
                  </a>
                  <span className="text-slate-400">|</span>
                  <a
                    href="https://github.com/NH-Nijam"
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-700 hover:underline cursor-pointer"
                  >
                    GitHub
                  </a>
                </div>
              </header>

              {/* Professional Summary */}
              <section>
                <SectionHeading title="Professional Summary" />
                <p className="text-[12.5px] text-slate-700 leading-[1.48]">{activeCV.summary}</p>
              </section>

              {/* Technical Skills */}
              <section>
                <SectionHeading title="Technical Skills" />
                <div className="space-y-1 text-[12.5px] text-slate-700">
                  {activeCV.skills.map((skill) => (
                    <p key={skill.group} className="leading-[1.42]">
                      <span className="font-bold text-[#0f2744]">{skill.group}:</span>{' '}
                      {skill.items}
                    </p>
                  ))}
                </div>
              </section>

              {/* Professional Experience */}
              <section>
                <SectionHeading title="Professional Experience" />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[13.8px] font-bold text-slate-900">{activeCV.roleTitle}</h3>
                  <span className="text-[12px] font-semibold text-slate-600">
                    January 2024 – Present
                  </span>
                </div>
                <p className="text-[12.6px] font-semibold text-[#1e3a5f] mb-1.5">
                  AppStick Limited — Khulna, Bangladesh
                </p>
                <ul className="list-disc pl-4 space-y-1 text-[12.3px] text-slate-700 leading-[1.42]">
                  {activeCV.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </section>

              {/* Professional Projects */}
              <section>
                <SectionHeading title="Professional Projects" />
                <div className="cv-projects-list flex flex-col gap-2">
                  {cvProjects.map((project) => (
                    <div
                      key={project.title}
                      className="cv-project-item pb-1.5 border-b border-slate-100 last:pb-0 last:border-b-0"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-[13px] font-bold text-slate-900">{project.title}</h3>
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-blue-700 hover:underline cursor-pointer"
                        >
                          <span>Live Link</span>
                          <ExternalLink size={11} />
                        </a>
                      </div>
                      <p className="text-[12.2px] text-slate-700 leading-[1.4] mt-0.5">
                        {project.description}
                      </p>
                      <p className="text-[11.6px] text-slate-600 mt-0.5">
                        <strong className="text-[#1e3a5f]">Tech Stack:</strong> {project.stack}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Education & Certifications */}
              <section>
                <div className="cv-edu-cert-grid grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <SectionHeading title="Education" />
                    <p className="text-[12.6px] font-bold text-slate-900">
                      Diploma in Computer Engineering
                    </p>
                    <p className="text-[12px] text-slate-600 mt-0.5">
                      Mangrove Institute of Science &amp; Technology — Khulna, Bangladesh
                    </p>
                  </div>
                  <div>
                    <SectionHeading title="Certifications" />
                    <div className="space-y-1 text-[12px] text-slate-700">
                      <p>
                        <strong className="text-slate-900">Web Development Course</strong> —
                        Programming Hero
                      </p>
                      <p>
                        <strong className="text-slate-900">Web Development Internship</strong> —
                        AppStick Limited
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>,
          document.body
        )}
    </CVContext.Provider>
  );
}
