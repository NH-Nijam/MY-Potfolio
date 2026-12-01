'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { FadeIn } from '@/components/MotionPrimitives';

import 'swiper/css';
import 'swiper/css/pagination';

const ProjectsData = [
  {
    id: 3,
    img: '/projectImg/gymstick.png',
    category: 'MERN SaaS',
    title: 'Gymstick',
    subtitle: 'Gym Management System',
    description:
      'Multi-panel fitness platform with public site, Trainer Panel, and Admin Dashboard.',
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
      'Role-based legal practice suite with User, Attorney, and Admin dashboards.',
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
      'Vehicle rental platform supporting User bookings, Vendor fleet, and Admin control.',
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
      'Responsive food blog and recipe showcase built with React, Next.js, and Firebase.',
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
      'Personal web engineering portfolio showcasing production work and printable CV.',
    techno: 'React.js, Next.js, Tailwind CSS',
    live: 'https://nijam.mrlegent99.xyz/',
  },
];

export default function Projects() {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section
      id="projects"
      className="relative overflow-x-hidden scroll-mt-14 md:scroll-mt-16 py-8 md:py-16"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 md:px-8 w-full relative z-10">
        {/* Header with Slider Controls */}
        <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 md:mb-10">
          <div className="flex flex-col items-start text-left">
            <span className="text-[11px] md:text-xs font-semibold uppercase tracking-widest text-blue-400 mb-1">
              Selected Work
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white mb-2">
              Featured Projects
            </h2>
            <div className="w-12 md:w-14 h-1 bg-blue-500 rounded-full" />
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2">
            <span className="sm:hidden text-xs text-slate-400">
              Swipe or tap arrows
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Previous project"
                className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-[#0b1120]/90 hover:bg-blue-600 text-slate-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Next project"
                className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-[#0b1120]/90 hover:bg-blue-600 text-slate-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </FadeIn>

        {/* Clean Responsive Project Slider */}
        <FadeIn delay={0.08}>
          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            modules={[Navigation, Pagination, Autoplay]}
            slidesPerView={1.18}
            spaceBetween={14}
            rewind={true}
            grabCursor={true}
            autoplay={{
              delay: 4500,
              disableOnInteraction: true,
              pauseOnMouseEnter: true,
            }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 18 },
              1024: { slidesPerView: 3, spaceBetween: 20 },
              1280: { slidesPerView: 4, spaceBetween: 20 },
            }}
            className="projects-swiper !pb-10"
          >
            {ProjectsData.map((project) => (
              <SwiperSlide key={project.id} className="!h-auto flex">
                <article className="group w-full h-full bg-[#0b1120] hover:bg-[#10182d] rounded-xl overflow-hidden flex flex-col transition-colors duration-200">
                  {/* Compact Thumbnail */}
                  <div className="relative w-full h-36 sm:h-40 overflow-hidden bg-zinc-950">
                    <Image
                      src={project.img}
                      width={800}
                      height={480}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0b1120]/80 to-transparent pointer-events-none" />
                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-[#060913]/85 backdrop-blur-md text-[10px] font-semibold text-blue-300 tracking-wide">
                      {project.category}
                    </span>
                  </div>

                  {/* Compact Content Body */}
                  <div className="p-4 flex flex-col flex-1">
                    <div className="mb-2">
                      <h3 className="text-sm sm:text-base font-bold text-white leading-tight">
                        {project.title}
                      </h3>
                      <p className="text-[11px] text-sky-400 font-medium mt-0.5">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed line-clamp-2 mb-4">
                      {project.description}
                    </p>

                    <div className="mt-auto">
                      <div className="flex flex-wrap gap-1.5 mb-3.5">
                        {project.techno.split(', ').map((tech) => (
                          <span
                            key={tech}
                            className="text-[10px] px-2 py-0.5 bg-blue-500/10 text-sky-200 rounded font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="pt-2 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          Live App
                        </span>
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <span>Live Preview</span>
                          <ArrowUpRight size={13} />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </FadeIn>
      </div>
    </section>
  );
}
