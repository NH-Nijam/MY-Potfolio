'use client';

import { useState } from 'react';

const categories = [
  {
    id: 'frontend',
    shortTitle: 'Frontend',
    title: 'Frontend Development',
    skills: [
      { name: 'React.js', level: 95 },
      { name: 'Next.js', level: 92 },
      { name: 'TypeScript', level: 88 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'Redux Toolkit', level: 85 },
    ],
  },
  {
    id: 'backend',
    shortTitle: 'Backend',
    title: 'Backend Development',
    skills: [
      { name: 'Node.js', level: 90 },
      { name: 'Express.js', level: 92 },
      { name: 'RESTful APIs', level: 95 },
      { name: 'JWT & Role-Based Auth', level: 90 },
      { name: 'GraphQL', level: 78 },
    ],
  },
  {
    id: 'database',
    shortTitle: 'Tools & DB',
    title: 'Database & Workflow',
    skills: [
      { name: 'MongoDB & Mongoose', level: 92 },
      { name: 'Firebase', level: 85 },
      { name: 'Git & GitHub', level: 90 },
      { name: 'Performance & SEO', level: 88 },
      { name: 'API Integration & Testing', level: 90 },
    ],
  },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState('frontend');
  const activeCategory = categories.find((c) => c.id === activeTab) ?? categories[0];

  return (
    <section
      id="skills"
      className="relative overflow-x-hidden scroll-mt-14 md:scroll-mt-16 py-8 md:py-16 border-t border-white/5 bg-[radial-gradient(circle_at_100%_0%,rgba(59,130,246,0.06),transparent_50%)]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 md:px-8 w-full relative z-10">
        <div className="flex flex-col items-center mb-5 md:mb-12">
          <span className="text-[11px] md:text-xs font-semibold uppercase tracking-widest text-blue-400 mb-1">
            Core Competencies
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-center text-white mb-2.5 md:mb-3">
            Technical Expertise
          </h2>
          <div className="w-14 md:w-16 h-1 bg-blue-500 rounded-full" />
        </div>

        {/* Mobile App Segmented Control */}
        <div className="md:hidden mb-2">
          <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#0c1222] border border-white/10">
            {categories.map((cat) => {
              const selected = cat.id === activeTab;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveTab(cat.id)}
                  className={`py-2 px-1.5 rounded-lg text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    selected
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {cat.shortTitle}
                </button>
              );
            })}
          </div>

          <div className="mt-4 bg-[#0c1222]/90 border border-white/10 rounded-2xl p-5">
            <h3 className="text-base font-bold text-white mb-4 pb-2.5 border-b border-white/10">
              {activeCategory.title}
            </h3>
            <div className="flex flex-col gap-4">
              {activeCategory.skills.map((skill) => (
                <div key={skill.name} className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-zinc-200 text-sm">{skill.name}</span>
                    <span className="text-blue-400 font-semibold text-xs">{skill.level}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop 3-Column Executive Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <div
              key={category.title}
              className="bg-[#0c1222]/90 border border-white/10 rounded-2xl p-8 transition-colors duration-200 hover:border-blue-500/35"
            >
              <h3 className="text-xl font-bold text-white mb-6 pb-3 border-b border-white/10">
                {category.title}
              </h3>
              <div className="flex flex-col gap-5">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="flex flex-col gap-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-zinc-200 text-base">
                        {skill.name}
                      </span>
                      <span className="text-blue-400 font-semibold text-sm">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500 rounded-full"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
