import Image from 'next/image';
import { ArrowRight, Briefcase, Code2, FileText, Mail, ShieldCheck } from 'lucide-react';
import { PreviewCVButton } from '@/components/CVModal';
import { HeroEntrance } from '@/components/MotionPrimitives';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-x-clip scroll-mt-14 md:scroll-mt-16 pt-16 pb-7 sm:pt-20 sm:pb-10 md:pt-24 md:pb-14 lg:pt-24 lg:pb-16 bg-[radial-gradient(circle_at_75%_30%,rgba(59,130,246,0.12),transparent_55%),radial-gradient(circle_at_15%_75%,rgba(37,99,235,0.08),transparent_50%)]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 md:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 md:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start order-2 lg:order-1">
            <HeroEntrance delay={0}>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/25 rounded-full text-xs md:text-sm font-medium mb-2.5 sm:mb-3.5 md:mb-5">
                <Code2 size={15} />
                <span>Professional Web Developer • 3+ Years Experience</span>
              </div>
            </HeroEntrance>

            <HeroEntrance delay={0.06}>
              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold leading-[1.12] tracking-tight mb-2 md:mb-3.5 text-white">
                Hi, I&apos;m <span className="text-blue-400">MD Nijam Hossen</span>
              </h1>
            </HeroEntrance>

            <HeroEntrance delay={0.1}>
              <p className="text-base sm:text-xl font-semibold text-zinc-200 mb-2 md:mb-3.5">
                Full-Stack &amp; MERN Stack Software Engineer
              </p>

              <p className="text-sm sm:text-base md:text-lg text-zinc-400 max-w-[600px] mb-4 md:mb-6 leading-relaxed">
                With over 3 years of hands-on experience in professional office environments, I architect and deliver scalable, production-grade web applications using React, Next.js, Node.js, and MongoDB.
              </p>
            </HeroEntrance>

            {/* Key Experience Highlights */}
            <HeroEntrance delay={0.15} className="w-full max-w-[540px]">
              <div className="grid grid-cols-3 gap-2 sm:gap-6 w-full py-2.5 px-3 sm:py-4 sm:px-6 mb-4 md:mb-6 rounded-2xl bg-[#0c1222]/90 border border-white/10 shadow-lg">
                <div className="text-center lg:text-left">
                  <div className="text-base sm:text-2xl font-bold text-white">3+ Years</div>
                  <div className="text-[11px] sm:text-sm text-zinc-400">Office Exp.</div>
                </div>
                <div className="text-center lg:text-left border-x border-white/10 px-1.5 sm:px-5">
                  <div className="text-base sm:text-2xl font-bold text-white">MERN</div>
                  <div className="text-[11px] sm:text-sm text-zinc-400">Next.js &amp; Node</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-base sm:text-2xl font-bold text-white">Full-Stack</div>
                  <div className="text-[11px] sm:text-sm text-zinc-400">Production Apps</div>
                </div>
              </div>
            </HeroEntrance>

            {/* Action Buttons: App-style 2-col row on mobile, inline on desktop */}
            <HeroEntrance delay={0.2} className="w-full sm:w-auto max-w-[440px] sm:max-w-none">
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:flex-row gap-3 w-full sm:w-auto">
                <a
                  href="#projects"
                  className="justify-center inline-flex items-center gap-1.5 sm:gap-2 px-4 py-3 sm:px-6 sm:py-3.5 rounded-xl text-xs sm:text-base font-semibold transition-all duration-200 bg-blue-600 hover:bg-blue-500 hover:-translate-y-0.5 active:scale-[0.98] text-white shadow-[0_8px_24px_rgba(37,99,235,0.3)] cursor-pointer"
                >
                  <span>View Projects</span>
                  <ArrowRight size={16} />
                </a>
                <PreviewCVButton className="justify-center inline-flex items-center gap-1.5 sm:gap-2 px-4 py-3 sm:px-6 sm:py-3.5 rounded-xl text-xs sm:text-base font-semibold transition-all duration-200 bg-[#0c1222] text-white border border-blue-400/30 hover:bg-blue-500/10 hover:-translate-y-0.5 active:scale-[0.98]">
                  <FileText size={16} className="text-blue-400" />
                  <span>Preview CV</span>
                </PreviewCVButton>
                <a
                  href="#contact"
                  className="col-span-2 sm:col-span-1 justify-center inline-flex items-center gap-1.5 sm:gap-2 px-4 py-3 sm:px-6 sm:py-3.5 rounded-xl text-xs sm:text-base font-semibold transition-all duration-200 bg-white/5 text-zinc-200 border border-white/15 hover:bg-white/10 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
                >
                  <Mail size={16} />
                  <span>Contact Me</span>
                </a>
              </div>
            </HeroEntrance>
          </div>

          {/* Right Portrait in Shape */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2">
            <HeroEntrance delay={0.1}>
              <div className="relative w-[215px] h-[228px] sm:w-[300px] sm:h-[318px] lg:w-[400px] lg:h-[420px]">
                {/* Subtle ambient glow behind portrait */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.18)_0%,transparent_70%)] blur-xl animate-pulse-soft pointer-events-none"
                />

                {/* Subtle offset decorative back-shape */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-2.5 translate-y-2.5 sm:translate-x-3 sm:translate-y-3 rounded-[38%_62%_52%_48%/42%_40%_60%_58%] border border-blue-500/25 bg-blue-500/5"
                />

                {/* Main clipped organic shape containing nijam.png */}
                <div className="relative w-full h-full rounded-[38%_62%_52%_48%/42%_40%_60%_58%] overflow-hidden border-2 border-blue-400/35 bg-[radial-gradient(circle_at_50%_35%,rgba(59,130,246,0.28),rgba(12,18,34,0.96)_76%)] shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
                  <Image
                    src="/nijam.png"
                    alt="MD Nijam Hossen - Professional Web Developer"
                    width={1295}
                    height={1215}
                    priority
                    className="w-full h-full object-contain object-bottom pt-3 sm:pt-4 scale-[1.03]"
                  />
                </div>

                {/* Role badge anchored cleanly */}
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 sm:left-4 sm:translate-x-0 flex items-center gap-2 sm:gap-2.5 px-3 py-1.5 sm:px-4 sm:py-2.5 rounded-xl bg-[#0c1222]/95 border border-white/15 backdrop-blur-md shadow-xl whitespace-nowrap">
                  <span className="flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-blue-500/15 text-blue-400">
                    <Briefcase size={14} className="sm:w-4 sm:h-4" />
                  </span>
                  <div>
                    <p className="text-[11px] sm:text-xs font-bold text-white leading-tight">
                      3+ Years Exp.
                    </p>
                    <p className="text-[10px] sm:text-[11px] text-zinc-400 leading-tight flex items-center gap-1">
                      <ShieldCheck size={11} className="text-emerald-400" /> Verified Pro
                    </p>
                  </div>
                </div>
              </div>
            </HeroEntrance>
          </div>
        </div>
      </div>
    </section>
  );
}
