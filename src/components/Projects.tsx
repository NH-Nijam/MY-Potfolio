import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { FadeIn } from '@/components/MotionPrimitives';

const ProjectsData = [
  {
    id: 3,
    img: '/projectImg/gymstick.png',
    category: 'MERN SaaS',
    title: 'Gymstick',
    subtitle: 'Gym Management System',
    description:
      'Multi-panel fitness platform with public site, Trainer Panel, and Admin Dashboard for memberships and operations.',
    techno: 'Next.js, Tailwind CSS, Express.js, MongoDB',
    live: 'https://nextjs.gymstick.appstick.com.bd/',
  },
  {
    id: 4,
    img: '/projectImg/lawstick.png',
    category: 'MERN SaaS',
    title: 'Lawstick',
    subtitle: 'Law Firm Management',
    description:
      'Role-based legal practice suite featuring dedicated User, Attorney, and Admin dashboards on Next.js & MERN.',
    techno: 'Next.js, Tailwind CSS, Express.js, MongoDB',
    live: 'https://lawfirm.appstick.com.bd/',
  },
  {
    id: 5,
    img: '/projectImg/gostick.png',
    category: 'MERN Platform',
    title: 'Gostick',
    subtitle: 'Car Rental Platform',
    description:
      'Full-stack vehicle rental system supporting User bookings, Vendor fleet control, and Admin oversight.',
    techno: 'Next.js, Tailwind CSS, Express.js, MongoDB',
    live: 'https://gostick.appstick.com.bd/',
  },
  {
    id: 2,
    img: '/projectImg/foodblogger.png',
    category: 'Web App',
    title: 'Food Blogger',
    subtitle: 'Culinary & Recipe Platform',
    description:
      'Responsive food blog and recipe showcase web application built with React, Next.js, Tailwind CSS, and Firebase.',
    techno: 'React.js, Next.js, Tailwind CSS, Firebase',
    live: 'https://food-blogger-lejr.vercel.app/',
  },
  {
    id: 1,
    img: '/projectImg/nijam.png',
    category: 'Portfolio',
    title: 'Developer Portfolio',
    subtitle: 'Personal Showcase',
    description:
      'Personal software engineering portfolio highlighting production work, technical stack, and CV preview.',
    techno: 'React.js, Next.js, Tailwind CSS',
    live: 'https://nijam.mrlegent99.xyz/',
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-x-hidden scroll-mt-14 md:scroll-mt-16 py-8 md:py-16 border-t border-white/5 bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.06),transparent_55%)]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 md:px-8 w-full relative z-10">
        <FadeIn className="flex flex-col items-center mb-5 md:mb-10">
          <span className="text-[11px] md:text-xs font-semibold uppercase tracking-widest text-blue-400 mb-1">
            Selected Work
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-center text-white mb-2.5 md:mb-3">
            Featured Projects
          </h2>
          <div className="w-14 h-1 bg-blue-500 rounded-full" />
          <p className="md:hidden text-xs text-zinc-400 mt-2">
            Swipe horizontally to browse projects →
          </p>
        </FadeIn>

        {/* Compact Swipe Cards on Mobile, 4-Column Compact Grid inside 1320px Container on Desktop */}
        <div className="flex md:grid overflow-x-auto md:overflow-visible snap-x snap-mandatory gap-4 md:gap-5 pb-3 md:pb-0 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 no-scrollbar">
          {ProjectsData.map((project, idx) => (
            <FadeIn
              key={project.id}
              delay={idx * 0.06}
              className="w-[74vw] max-w-[275px] shrink-0 snap-center md:w-auto md:max-w-none flex"
            >
              <article className="group w-full bg-[#0b1120] border border-white/10 hover:border-blue-400/40 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 shadow-[0_10px_28px_rgba(0,0,0,0.35)]">
              {/* Compact Thumbnail */}
              <div className="relative w-full h-36 sm:h-40 overflow-hidden bg-zinc-950 border-b border-white/10">
                <Image
                  src={project.img}
                  width={800}
                  height={480}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0b1120]/80 to-transparent pointer-events-none" />
                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-[#060913]/85 backdrop-blur-md border border-white/15 text-[10px] font-semibold text-blue-300 tracking-wide">
                  {project.category}
                </span>
              </div>

              {/* Compact Content Body */}
              <div className="p-4 flex flex-col flex-1">
                <div className="mb-2">
                  <h3 className="text-sm sm:text-base font-bold text-white leading-tight">
                    {project.title}
                  </h3>
                  <p className="text-[11px] text-blue-400 font-medium mt-0.5">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2 mb-3 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-3.5">
                  {project.techno.split(', ').map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] px-2 py-0.5 bg-white/[0.04] text-zinc-300 rounded border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-white/[0.08] mt-auto flex items-center justify-between gap-2">
                  <span className="text-[11px] text-zinc-500 font-medium">
                    Production Build
                  </span>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-600/15 hover:bg-blue-600 text-blue-400 hover:text-white border border-blue-500/30 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <span>Live Preview</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
