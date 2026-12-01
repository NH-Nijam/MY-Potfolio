import Image from 'next/image';
import {
  Briefcase,
  Terminal,
  Database,
  Server,
  FileText,
  MapPin,
  ExternalLink,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { PreviewCVButton } from '@/components/CVModal';
import { FadeIn } from '@/components/MotionPrimitives';

const experiencePoints = [
  'Architected multi-panel production platforms (User, Vendor/Trainer/Attorney, and Admin dashboards).',
  'Built secure RESTful APIs with Express.js, JWT authentication, and role-based access control.',
  'Delivered responsive, SEO-friendly interfaces using Next.js, TypeScript, and Tailwind CSS.',
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-x-hidden scroll-mt-14 md:scroll-mt-16 py-8 md:py-16"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 md:px-8 w-full relative z-10">
        <FadeIn className="flex flex-col items-start text-left mb-6 md:mb-10">
          <span className="text-[11px] md:text-xs font-semibold uppercase tracking-widest text-blue-400 mb-1">
            About Me
          </span>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-left text-white mb-2">
            Professional Background
          </h2>
          <div className="w-12 md:w-14 h-1 bg-blue-500 rounded-full" />
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] xl:grid-cols-[330px_1fr] gap-6 md:gap-10 items-start">
          {/* Left Column: Full nijam2.png in Unified Executive Frame */}
          <FadeIn delay={0.06} className="flex justify-center lg:justify-start">
            <div className="w-full max-w-[260px] sm:max-w-[300px] lg:max-w-full rounded-3xl overflow-hidden bg-transparent flex flex-col">
              {/* Transparent Portrait Stage */}
              <div className="relative w-full aspect-[2/2.85] pt-4 px-3 bg-[radial-gradient(circle_at_50%_42%,rgba(59,130,246,0.15),transparent_70%)] flex items-end justify-center">
                <Image
                  src="/nijam2.png"
                  alt="MD Nijam Hossen - Professional Portrait"
                  width={1024}
                  height={1536}
                  className="w-full h-full object-contain object-bottom"
                />
              </div>

              {/* Integrated Executive Nameplate */}
              <div className="bg-[#0b1120]/95 backdrop-blur-md px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm sm:text-base font-bold text-white leading-tight truncate">
                    MD Nijam Hossen
                  </p>
                  <p className="text-[11px] sm:text-xs text-zinc-400 mt-1 flex items-center gap-1 truncate">
                    <MapPin size={12} className="text-blue-400 shrink-0" />
                    <span>Khulna, Bangladesh</span>
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-blue-500/15 text-blue-300 text-xs font-semibold shrink-0">
                  <Briefcase size={13} className="text-blue-400 shrink-0" />
                  <span>3+ Yrs</span>
                </span>
              </div>
            </div>
          </FadeIn>

          {/* Right Column: Executive Bio, Metrics, Experience & Pillars */}
          <div className="flex flex-col gap-5">
            <FadeIn delay={0.1}>
              <div className="rounded-2xl bg-[#0b1120]/90 p-5 sm:p-7 md:p-8">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-3 leading-snug">
                Engineering Scalable, Business-Ready Web Platforms
              </h3>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-5">
                I am <strong className="text-white font-semibold">MD Nijam Hossen</strong>, a Full-Stack &amp; MERN Stack Web Developer with over 3 years of professional office experience. I partner with cross-functional engineering and product teams to ship reliable, maintainable web applications—from clean TypeScript interfaces to secure, scalable backend APIs.
              </p>

              {/* Executive Focus Metrics */}
              <div className="grid grid-cols-3 gap-2 sm:gap-4 rounded-xl bg-white/[0.03] p-3.5 sm:p-4 mb-5">
                <div>
                  <p className="text-sm sm:text-base font-bold text-white">Full-Stack</p>
                  <p className="text-[11px] sm:text-xs text-zinc-400">MERN &amp; Next.js</p>
                </div>
                <div className="px-2.5 sm:px-4">
                  <p className="text-sm sm:text-base font-bold text-white">Multi-Panel</p>
                  <p className="text-[11px] sm:text-xs text-zinc-400">SaaS &amp; Admin</p>
                </div>
                <div className="pl-1 sm:pl-2">
                  <p className="text-sm sm:text-base font-bold text-white">End-to-End</p>
                  <p className="text-[11px] sm:text-xs text-zinc-400">UI, API &amp; DB</p>
                </div>
              </div>

              {/* Key Deliverables */}
              <div className="space-y-2.5 pt-2 mb-6">
                <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-2">
                  Core Office Deliverables
                </p>
                {experiencePoints.map((point) => (
                  <div key={point} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                    <CheckCircle2 size={15} className="text-blue-400 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              {/* Action Row with CV Preview & Business Link */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <PreviewCVButton className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold transition-colors">
                  <FileText size={15} />
                  <span>Preview CV</span>
                </PreviewCVButton>
                <a
                  href="https://nhsoft.mrlegent99.xyz/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-200 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  <ExternalLink size={14} className="text-blue-400" />
                  <span>My Business (NH Soft)</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-200 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>Contact Me</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
            </FadeIn>

            {/* 3 Core Engineering Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
              <FadeIn delay={0.14}>
                <div className="h-full bg-[#0b1120]/90 hover:bg-[#111930] rounded-xl p-4 md:p-5 transition-all duration-200 hover:-translate-y-1">
                  <div className="w-9 h-9 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 mb-3">
                    <Terminal className="w-4 h-4" />
                  </div>
                  <h4 className="text-sm md:text-base font-bold text-white mb-1">
                    Frontend Engineering
                  </h4>
                  <p className="text-xs md:text-sm text-zinc-400 leading-relaxed">
                    React.js, Next.js, TypeScript, Tailwind CSS
                  </p>
                </div>
              </FadeIn>
              <FadeIn delay={0.2}>
                <div className="h-full bg-[#0b1120]/90 hover:bg-[#111930] rounded-xl p-4 md:p-5 transition-all duration-200 hover:-translate-y-1">
                  <div className="w-9 h-9 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 mb-3">
                    <Server className="w-4 h-4" />
                  </div>
                  <h4 className="text-sm md:text-base font-bold text-white mb-1">
                    Backend Architecture
                  </h4>
                  <p className="text-xs md:text-sm text-zinc-400 leading-relaxed">
                    Node.js, Express.js, REST APIs, JWT Auth
                  </p>
                </div>
              </FadeIn>
              <FadeIn delay={0.26}>
                <div className="h-full bg-[#0b1120]/90 hover:bg-[#111930] rounded-xl p-4 md:p-5 transition-all duration-200 hover:-translate-y-1">
                  <div className="w-9 h-9 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 mb-3">
                    <Database className="w-4 h-4" />
                  </div>
                  <h4 className="text-sm md:text-base font-bold text-white mb-1">
                    Database Systems
                  </h4>
                  <p className="text-xs md:text-sm text-zinc-400 leading-relaxed">
                    MongoDB, Mongoose, Aggregations, Firebase
                  </p>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
