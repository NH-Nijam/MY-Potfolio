'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import {
  X,
  Printer,
  Download,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';
import {
  generateTailoredCV,
  VERIFIED_PROJECTS,
  type TailoredRole,
  type TailoredCVResult,
} from '@/lib/cvTailorEngine';
import { downloadTailoredCVAsPDF } from '@/lib/cvPdfGenerator';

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

interface GeneratedCVEntry {
  id: string;
  label: string;
  jobText: string;
  data: TailoredCVResult;
}

const defaultProjects = VERIFIED_PROJECTS.filter((p) => p.id !== 'gymstick-pro');

const presetCVs: Record<
  'frontend' | 'fullstack',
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

function SectionHeading({ title }: { title: string }) {
  return (
    <h2 className="text-[13.5px] font-extrabold text-[#0f2744] uppercase tracking-[0.07em] border-b border-slate-300 pb-[3px] mb-[6px]">
      {title}
    </h2>
  );
}

export function CVProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string>('frontend');
  const [showGenerator, setShowGenerator] = useState(false);
  const [jobText, setJobText] = useState('');
  const [roleOverride, setRoleOverride] = useState<'auto' | TailoredRole>('auto');
  const [generatedCVs, setGeneratedCVs] = useState<GeneratedCVEntry[]>([]);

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

  const activeGenerated = generatedCVs.find((item) => item.id === selectedId) ?? null;

  const activeData = activeGenerated
    ? {
        headline: activeGenerated.data.headline,
        summary: activeGenerated.data.summary,
        skills: activeGenerated.data.skills,
        roleTitle: activeGenerated.data.roleTitle,
        bullets: activeGenerated.data.bullets,
        projects: activeGenerated.data.projects,
        fileBase: activeGenerated.data.fileSlug,
        staticPdfPath: '',
        isGenerated: true,
      }
    : {
        ...(selectedId === 'fullstack' ? presetCVs.fullstack : presetCVs.frontend),
        projects: defaultProjects,
        fileBase: (selectedId === 'fullstack'
          ? presetCVs.fullstack
          : presetCVs.frontend
        ).fileName.replace(/\.pdf$/i, ''),
        staticPdfPath: (selectedId === 'fullstack' ? presetCVs.fullstack : presetCVs.frontend)
          .pdfPath,
        isGenerated: false,
      };

  const handlePrint = () => {
    const previousTitle = document.title;
    document.title = activeData.fileBase;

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

  const handleGenerateFromJD = () => {
    if (!jobText.trim()) return;
    const result = generateTailoredCV(
      jobText,
      roleOverride === 'auto' ? undefined : roleOverride
    );
    const shortTitle =
      result.headline === 'Full-Stack Developer'
        ? 'Full-Stack'
        : result.headline === 'Frontend Developer'
          ? 'Frontend'
          : 'Combined';
    const nextNumber = generatedCVs.length + 1;
    const newId = `generated-${Date.now()}`;
    const entry: GeneratedCVEntry = {
      id: newId,
      label: `Generated #${nextNumber} (${shortTitle})`,
      jobText: jobText.trim(),
      data: result,
    };

    setGeneratedCVs((prev) => [...prev, entry]);
    setSelectedId(newId);
    setShowGenerator(false);
  };

  const handleRemoveGenerated = (idToRemove: string) => {
    setGeneratedCVs((prev) => prev.filter((item) => item.id !== idToRemove));
    if (selectedId === idToRemove) {
      setSelectedId('frontend');
    }
  };

  const handleResetJD = () => {
    setJobText('');
    setRoleOverride('auto');
  };

  const handleDownloadGeneratedPDF = () => {
    if (!activeGenerated) return;
    downloadTailoredCVAsPDF(activeGenerated.data);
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
                      MD Nijam Hossen — {activeData.headline} CV
                    </p>
                    <p className="text-[11px] text-slate-400 truncate">
                      1-Page ATS Resume • Print, Download PDF, or Tailor to Any Job Requirement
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

                  {activeData.isGenerated ? (
                    <button
                      type="button"
                      onClick={handleDownloadGeneratedPDF}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <Download size={14} />
                      <span>Download PDF</span>
                    </button>
                  ) : (
                    <a
                      href={activeData.staticPdfPath}
                      download={`${activeData.fileBase}.pdf`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <Download size={14} />
                      <span>Download PDF</span>
                    </a>
                  )}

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

              {/* CV Selector: 2 Presets + Separate Generated CV Options + Generator Toggle */}
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
                <span className="text-[11px] font-medium text-slate-400">Select CV:</span>
                {(['frontend', 'fullstack'] as const).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setSelectedId(key);
                      setShowGenerator(false);
                    }}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      selectedId === key
                        ? 'bg-blue-600 text-white'
                        : 'bg-white/5 hover:bg-white/10 text-slate-300'
                    }`}
                  >
                    {presetCVs[key].label}
                  </button>
                ))}

                {/* Separate option pill(s) for each generated CV */}
                {generatedCVs.map((entry) => {
                  const isActive = selectedId === entry.id;
                  return (
                    <div
                      key={entry.id}
                      className={`inline-flex items-center rounded-lg overflow-hidden transition-colors ${
                        isActive
                          ? 'bg-emerald-600 text-white'
                          : 'bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedId(entry.id);
                          setShowGenerator(false);
                        }}
                        className="inline-flex items-center gap-1.5 pl-3 pr-2 py-1 text-xs font-semibold cursor-pointer"
                      >
                        <Sparkles size={12} />
                        <span>{entry.label}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveGenerated(entry.id)}
                        aria-label={`Remove ${entry.label}`}
                        className="px-1.5 py-1 hover:bg-black/20 transition-colors cursor-pointer"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  );
                })}

                <button
                  type="button"
                  onClick={() => setShowGenerator((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    showGenerator
                      ? 'bg-white/15 border-white/25 text-white'
                      : 'bg-transparent border-emerald-500/40 hover:bg-emerald-500/10 text-emerald-300'
                  }`}
                >
                  <Sparkles size={13} />
                  <span>{showGenerator ? 'Hide Generator' : '+ Generate from Job Post'}</span>
                </button>
              </div>
            </div>

            {/* Active Generated CV ATS Info Strip (compact badge row above CV, hidden on Print) */}
            {activeGenerated && !showGenerator && (
              <div
                className="no-print w-full max-w-[820px] mx-auto mb-3 rounded-xl bg-[#0b1120]/95 border border-emerald-500/30 px-4 py-2.5 space-y-1.5 text-xs"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-semibold">
                      <CheckCircle2 size={12} />
                      <span>
                        {activeGenerated.label} — ATS Match: {activeGenerated.data.matchPercent}%
                      </span>
                    </span>
                    {activeGenerated.data.matchedKeywords.length > 0 && (
                      <span className="text-slate-300">
                        Prioritized:{' '}
                        <strong className="text-white">
                          {activeGenerated.data.matchedKeywords.join(', ')}
                        </strong>
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setJobText(activeGenerated.jobText);
                      setShowGenerator(true);
                    }}
                    className="text-[11px] font-semibold text-emerald-300 hover:text-emerald-200 underline underline-offset-2 cursor-pointer"
                  >
                    Generate Another / Edit
                  </button>
                </div>

                {activeGenerated.data.unmatchedSuggestions.length > 0 && (
                  <p className="flex items-start gap-1.5 text-[11px] text-amber-300/90">
                    <AlertCircle size={13} className="shrink-0 mt-0.5" />
                    <span>
                      In job post but omitted to stay 100% factual:{' '}
                      <strong>{activeGenerated.data.unmatchedSuggestions.join(', ')}</strong>
                    </span>
                  </p>
                )}
              </div>
            )}

            {/* Job Requirement Input Panel (toggles open cleanly without cluttering generated option view) */}
            {showGenerator && (
              <div
                className="no-print w-full max-w-[820px] mx-auto mb-4 rounded-xl bg-[#0b1120] border border-emerald-500/30 p-4 sm:p-5 space-y-3"
                onClick={(e) => e.stopPropagation()}
              >
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Sparkles size={15} className="text-emerald-400" />
                    <span>Paste Job Requirement to Generate a Separate Tailored CV Option</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Generated CVs appear as separate options above alongside Frontend Developer and
                    Full-Stack Developer.
                  </p>
                </div>

                <textarea
                  value={jobText}
                  onChange={(e) => setJobText(e.target.value)}
                  rows={4}
                  placeholder="Paste the job requirement / job description here (e.g. React.js, Next.js, TypeScript, Tailwind CSS, Ant Design, REST API, NestJS, MongoDB, SaaS Dashboard)..."
                  className="w-full rounded-lg bg-[#060913] border border-white/15 focus:border-emerald-500/60 focus:outline-none px-3.5 py-2.5 text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 resize-y"
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] text-slate-400 mr-1">Target Headline:</span>
                    {(
                      [
                        'auto',
                        'Frontend Developer',
                        'Full-Stack Developer',
                        'Frontend Developer | Full-Stack Developer',
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setRoleOverride(opt)}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                          roleOverride === opt
                            ? 'bg-emerald-600/90 text-white'
                            : 'bg-white/5 hover:bg-white/10 text-slate-300'
                        }`}
                      >
                        {opt === 'auto' ? 'Auto Detect' : opt}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleResetJD}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <RotateCcw size={13} />
                      <span>Clear</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleGenerateFromJD}
                      disabled={!jobText.trim()}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-45 disabled:cursor-not-allowed text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <Sparkles size={13} />
                      <span>Generate Tailored CV</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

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
                  {activeData.headline}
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
                <p className="text-[12.5px] text-slate-700 leading-[1.48]">{activeData.summary}</p>
              </section>

              {/* Technical Skills */}
              <section>
                <SectionHeading title="Technical Skills" />
                <div className="space-y-1 text-[12.5px] text-slate-700">
                  {activeData.skills.map((skill) => (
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
                  <h3 className="text-[13.8px] font-bold text-slate-900">
                    {activeData.roleTitle}
                  </h3>
                  <span className="text-[12px] font-semibold text-slate-600">
                    January 2024 – Present
                  </span>
                </div>
                <p className="text-[12.6px] font-semibold text-[#1e3a5f] mb-1.5">
                  AppStick Limited — Khulna, Bangladesh
                </p>
                <ul className="list-disc pl-4 space-y-1 text-[12.3px] text-slate-700 leading-[1.42]">
                  {activeData.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </section>

              {/* Professional Projects */}
              <section>
                <SectionHeading title="Professional Projects" />
                <div className="cv-projects-list flex flex-col gap-2">
                  {activeData.projects.map((project) => (
                    <div
                      key={project.id}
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
