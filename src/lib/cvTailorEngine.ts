export type TailoredRole =
  | 'Frontend Developer'
  | 'Full-Stack Developer'
  | 'Frontend Developer | Full-Stack Developer';

export interface VerifiedProject {
  id: string;
  title: string;
  description: string;
  stack: string;
  link: string;
  keywords: string[];
}

export interface TailoredCVResult {
  headline: TailoredRole;
  roleTitle: TailoredRole;
  summary: string;
  skills: { group: string; items: string }[];
  bullets: string[];
  projects: VerifiedProject[];
  matchedKeywords: string[];
  unmatchedSuggestions: string[];
  matchPercent: number;
  fileSlug: string;
}

interface SkillRule {
  label: string;
  group: 'frontend' | 'styling' | 'backend' | 'tools';
  patterns: RegExp[];
}

const VERIFIED_SKILLS: SkillRule[] = [
  // Frontend
  { label: 'React.js', group: 'frontend', patterns: [/\breact(\.js|js)?\b/i] },
  { label: 'Next.js', group: 'frontend', patterns: [/\bnext(\.js|js)?\b/i] },
  { label: 'TypeScript', group: 'frontend', patterns: [/\b(typescript|ts)\b/i] },
  { label: 'JavaScript (ES6+)', group: 'frontend', patterns: [/\b(javascript|js|es6)\b/i] },
  { label: 'HTML5', group: 'frontend', patterns: [/\bhtml5?\b/i] },
  { label: 'CSS3', group: 'frontend', patterns: [/\bcss3?\b/i] },

  // UI & Styling
  { label: 'Tailwind CSS', group: 'styling', patterns: [/\btailwind(\s*css)?\b/i] },
  { label: 'Shadcn UI', group: 'styling', patterns: [/\bshadcn(\/ui|\s*ui)?\b/i] },
  { label: 'Ant Design', group: 'styling', patterns: [/\bant\s*design|antd\b/i] },
  { label: 'SCSS', group: 'styling', patterns: [/\b(scss|sass)\b/i] },
  { label: 'Framer Motion', group: 'styling', patterns: [/\bframer\s*motion\b/i] },
  { label: 'Swiper.js', group: 'styling', patterns: [/\bswiper(\.js)?\b/i] },

  // Backend
  { label: 'Node.js', group: 'backend', patterns: [/\bnode(\.js|js)?\b/i] },
  { label: 'Express.js', group: 'backend', patterns: [/\bexpress(\.js|js)?\b/i] },
  { label: 'NestJS', group: 'backend', patterns: [/\bnest(\.js|js)?\b/i] },
  { label: 'MongoDB', group: 'backend', patterns: [/\bmongo(db)?\b/i] },
  { label: 'Mongoose', group: 'backend', patterns: [/\bmongoose\b/i] },
  { label: 'JWT Authentication', group: 'backend', patterns: [/\b(jwt|json web token|auth(entication)?)\b/i] },
  { label: 'RBAC', group: 'backend', patterns: [/\b(rbac|role[-\s]*based|authorization|permissions?)\b/i] },

  // API & Tools
  { label: 'REST APIs', group: 'tools', patterns: [/\brest(ful)?\s*api?s?|\bapi\s*integration\b/i] },
  { label: 'Swagger', group: 'tools', patterns: [/\b(swagger|openapi)\b/i] },
  { label: 'Axios', group: 'tools', patterns: [/\baxios\b/i] },
  { label: 'Fetch', group: 'tools', patterns: [/\bfetch\b/i] },
  { label: 'Postman', group: 'tools', patterns: [/\bpostman\b/i] },
  { label: 'Git', group: 'tools', patterns: [/\bgit\b/i] },
  { label: 'GitHub', group: 'tools', patterns: [/\bgithub\b/i] },
  { label: 'VS Code', group: 'tools', patterns: [/\bvs\s*code\b/i] },
  { label: 'Vercel', group: 'tools', patterns: [/\bvercel\b/i] },
];

// Real unverified keywords sometimes seen in JDs — tracked purely to inform the user without fabricating them
const EXTERNAL_TECH_CHECKS: { label: string; pattern: RegExp }[] = [
  { label: 'PostgreSQL', pattern: /\bpostgres(ql)?\b/i },
  { label: 'MySQL', pattern: /\bmysql\b/i },
  { label: 'GraphQL', pattern: /\bgraphql\b/i },
  { label: 'Redux', pattern: /\bredux\b/i },
  { label: 'Docker', pattern: /\bdocker\b/i },
  { label: 'AWS', pattern: /\baws\b/i },
  { label: 'Vue.js', pattern: /\bvue(\.js)?\b/i },
  { label: 'Angular', pattern: /\bangular\b/i },
  { label: 'Python', pattern: /\bpython\b/i },
  { label: 'PHP / Laravel', pattern: /\b(php|laravel)\b/i },
  { label: 'React Native', pattern: /\breact\s*native\b/i },
];

interface VerifiedBullet {
  text: string;
  roleBias: 'frontend' | 'fullstack' | 'both';
  keywords: RegExp[];
}

const VERIFIED_BULLETS: VerifiedBullet[] = [
  {
    text: 'Develop production web applications and modular, reusable React.js & Next.js component systems using TypeScript and modern ES6+ JavaScript.',
    roleBias: 'frontend',
    keywords: [/react/i, /next/i, /typescript/i, /component/i, /reusable/i, /scalable/i, /frontend/i],
  },
  {
    text: 'Build responsive, multi-panel SaaS dashboards tailored for User, Vendor, Trainer, Attorney, and Admin roles with Tailwind CSS, Shadcn UI, and Ant Design.',
    roleBias: 'both',
    keywords: [/saas/i, /dashboard/i, /multi[-\s]*panel/i, /tailwind/i, /shadcn/i, /ant\s*design/i, /responsive/i, /ui/i],
  },
  {
    text: 'Integrate RESTful APIs using Axios and Fetch while collaborating closely with engineering teams on Swagger contracts, error handling, and debugging.',
    roleBias: 'both',
    keywords: [/rest/i, /api/i, /axios/i, /fetch/i, /swagger/i, /postman/i, /debug/i, /collaborat/i],
  },
  {
    text: 'Implement accessible, cross-browser UI workflows and interactive motion experiences utilizing SCSS, Framer Motion, and Swiper.js.',
    roleBias: 'frontend',
    keywords: [/scss/i, /sass/i, /framer/i, /animation/i, /swiper/i, /css/i, /html/i, /seo/i, /accessibility/i],
  },
  {
    text: 'Contribute practical backend services, CRUD endpoints, JWT authentication, and role-based access control (RBAC) across Node.js, Express.js, NestJS, and MongoDB.',
    roleBias: 'fullstack',
    keywords: [/node/i, /express/i, /nest/i, /mongo/i, /mongoose/i, /jwt/i, /rbac/i, /auth/i, /crud/i, /backend/i],
  },
  {
    text: 'Deliver end-to-end features across production client platforms while maintaining clean code organization with Git, GitHub, and Vercel deployments.',
    roleBias: 'fullstack',
    keywords: [/end[-\s]*to[-\s]*end/i, /full[-\s]*stack/i, /git/i, /github/i, /vercel/i, /production/i],
  },
];

export const VERIFIED_PROJECTS: VerifiedProject[] = [
  {
    id: 'shopstick',
    title: 'Shopstick – POS & E-commerce SaaS Platform',
    description:
      'Multi-module SaaS platform covering HRM, SMS Marketing, Sales Representative workflows, and e-commerce operations.',
    stack: 'Next.js, Tailwind CSS, Express.js, MongoDB',
    link: 'https://shopstick.com.bd/',
    keywords: ['saas', 'pos', 'ecommerce', 'e-commerce', 'hrm', 'crm', 'next', 'tailwind', 'express', 'mongodb', 'dashboard', 'fullstack'],
  },
  {
    id: 'gymstick',
    title: 'Gymstick – Gym & SaaS Management Platform',
    description:
      'Multi-panel fitness SaaS platform with member portals, trainer scheduling dashboards, and administrative controls.',
    stack: 'React.js, Next.js, Tailwind CSS, Ant Design, Framer Motion',
    link: 'https://nextjs.gymstick.appstick.com.bd/',
    keywords: ['react', 'next', 'tailwind', 'ant design', 'antd', 'framer', 'animation', 'saas', 'dashboard', 'frontend', 'ui'],
  },
  {
    id: 'gymstick-pro',
    title: 'Gymstick-pro – Multi-Tenant SaaS Platform',
    description:
      'Multi-tenant SaaS gym solution featuring modular dashboards, smooth UI animations, and responsive member portals.',
    stack: 'React.js, Next.js, Tailwind CSS, Ant Design, Framer Motion',
    link: 'https://gymstickpro.appstick.com.bd/',
    keywords: ['multi-tenant', 'tenant', 'saas', 'react', 'next', 'tailwind', 'ant design', 'framer', 'frontend', 'modular'],
  },
  {
    id: 'lawstick',
    title: 'Lawstick – Legal Management Platform',
    description:
      'Role-based legal practice suite connecting client appointments, attorney case portals, and admin workflows.',
    stack: 'Next.js, Tailwind CSS, Ant Design, Node.js, Express.js, MongoDB',
    link: 'https://lawfirm.appstick.com.bd/',
    keywords: ['rbac', 'role', 'node', 'express', 'mongodb', 'next', 'tailwind', 'ant design', 'fullstack', 'portal', 'admin'],
  },
  {
    id: 'gostick',
    title: 'Gostick – Vehicle Rental Platform',
    description:
      'Multi-role rental platform uniting customer bookings, vendor fleet management, and administrative oversight.',
    stack: 'Next.js, Tailwind CSS, Express.js, MongoDB',
    link: 'https://gostick.appstick.com.bd/',
    keywords: ['booking', 'rental', 'vendor', 'multi-role', 'next', 'tailwind', 'express', 'mongodb', 'fullstack'],
  },
  {
    id: 'roofstick',
    title: 'Roofstick – Real Estate Management Platform',
    description:
      'Full-stack real estate platform built for property listings, client inquiries, and operational dashboards.',
    stack: 'Next.js, Tailwind CSS, Ant Design, Node.js, Express.js, MongoDB',
    link: 'https://roofstick.appstick.com.bd/',
    keywords: ['real estate', 'property', 'listing', 'node', 'express', 'mongodb', 'next', 'ant design', 'fullstack', 'dashboard'],
  },
];

function detectRole(jdText: string, explicitRole?: TailoredRole): TailoredRole {
  if (explicitRole) return explicitRole;

  const frontendHits = (
    jdText.match(/\b(front[-\s]*end|react|next\.js|tailwind|shadcn|ant\s*design|ui\s*(developer|engineer)|css|framer)\b/gi) || []
  ).length;
  const fullStackHits = (
    jdText.match(/\b(full[-\s]*stack|back[-\s]*end|node\.js|express|nestjs|mongodb|mongoose|database|jwt|rbac|server)\b/gi) || []
  ).length;

  const hasExplicitFullStackTitle = /\bfull[-\s]*stack\b/i.test(jdText);
  const hasExplicitFrontendTitle = /\bfront[-\s]*end\b/i.test(jdText);

  if (hasExplicitFullStackTitle && hasExplicitFrontendTitle) {
    return 'Frontend Developer | Full-Stack Developer';
  }
  if (hasExplicitFullStackTitle || fullStackHits > frontendHits + 1) {
    return 'Full-Stack Developer';
  }
  if (hasExplicitFrontendTitle || frontendHits >= fullStackHits) {
    return 'Frontend Developer';
  }
  return 'Frontend Developer | Full-Stack Developer';
}

export function generateTailoredCV(
  jobRequirementText: string,
  preferredRole?: TailoredRole
): TailoredCVResult {
  const jd = jobRequirementText.trim();
  const jdLower = jd.toLowerCase();
  const role = detectRole(jd, preferredRole);
  const isFullStack = role === 'Full-Stack Developer';

  // 1. Match verified skills and prioritize matched ones first in each group
  const matchedLabels: string[] = [];
  const grouped: Record<'frontend' | 'styling' | 'backend' | 'tools', { matched: string[]; rest: string[] }> = {
    frontend: { matched: [], rest: [] },
    styling: { matched: [], rest: [] },
    backend: { matched: [], rest: [] },
    tools: { matched: [], rest: [] },
  };

  for (const rule of VERIFIED_SKILLS) {
    const isHit = rule.patterns.some((p) => p.test(jd));
    if (isHit) {
      matchedLabels.push(rule.label);
      grouped[rule.group].matched.push(rule.label);
    } else {
      grouped[rule.group].rest.push(rule.label);
    }
  }

  const orderedGroups: Array<{ key: 'frontend' | 'styling' | 'backend' | 'tools'; title: string }> = isFullStack
    ? [
        { key: 'frontend', title: 'Frontend' },
        { key: 'styling', title: 'UI & Styling' },
        { key: 'backend', title: 'Backend' },
        { key: 'tools', title: 'API & Tools' },
      ]
    : [
        { key: 'frontend', title: 'Frontend' },
        { key: 'styling', title: 'UI & Styling' },
        { key: 'tools', title: 'API & Tools' },
        { key: 'backend', title: 'Backend (Working Knowledge)' },
      ];

  const skills = orderedGroups.map(({ key, title }) => ({
    group: title,
    items: [...grouped[key].matched, ...grouped[key].rest].join(', '),
  }));

  // 2. Track unverified requirements transparently so they are never fabricated
  const unmatchedSuggestions = EXTERNAL_TECH_CHECKS.filter((item) => item.pattern.test(jd)).map(
    (item) => item.label
  );

  // 3. Score & select top 4 most relevant verified experience bullets
  const scoredBullets = VERIFIED_BULLETS.map((bullet, idx) => {
    let score = bullet.keywords.reduce((acc, rx) => (rx.test(jd) ? acc + 2 : acc), 0);
    if (isFullStack && bullet.roleBias === 'fullstack') score += 2;
    if (!isFullStack && bullet.roleBias === 'frontend') score += 2;
    if (bullet.roleBias === 'both') score += 1;
    return { text: bullet.text, score, idx };
  })
    .sort((a, b) => b.score - a.score || a.idx - b.idx)
    .slice(0, 4)
    .map((b) => b.text);

  // 4. Score & select top 5 most relevant projects (always keeping 1-page full fill without gymstick duplication)
  const scoredProjects = VERIFIED_PROJECTS.map((project, idx) => {
    const score = project.keywords.reduce(
      (acc, kw) => (jdLower.includes(kw) ? acc + 2 : acc),
      0
    );
    // Keep non-redundant default diversity (avoid both Gymstick & Gymstick-pro unless multi-tenant explicitly mentioned)
    const multiTenantBonus = project.id === 'gymstick-pro' && /multi[-\s]*tenant|saas/i.test(jd) ? 2 : 0;
    const basePreference = project.id === 'gymstick-pro' ? -1 : 0;
    return { project, score: score + multiTenantBonus + basePreference, idx };
  })
    .sort((a, b) => b.score - a.score || a.idx - b.idx)
    .slice(0, 5)
    .map((p) => p.project);

  // 5. Build tailored 3-line executive ATS Summary incorporating matched keywords truthfully
  const topFrontendHighlights = [...grouped.frontend.matched, ...grouped.frontend.rest]
    .slice(0, 4)
    .join(', ');
  const topStylingHighlights = [...grouped.styling.matched, ...grouped.styling.rest]
    .slice(0, 3)
    .join(', ');
  const topBackendHighlights = [...grouped.backend.matched, ...grouped.backend.rest]
    .filter((s) => s !== 'Mongoose')
    .slice(0, 4)
    .join(', ');

  const summary =
    role === 'Full-Stack Developer'
      ? `Full-Stack Developer with 3+ years of industry experience building scalable web applications and multi-panel SaaS platforms. Strong frontend expertise in ${topFrontendHighlights}, ${topStylingHighlights}, paired with practical backend experience in ${topBackendHighlights} and REST API integration.`
      : role === 'Frontend Developer | Full-Stack Developer'
        ? `Frontend Developer and Full-Stack Developer with 3+ years of industry experience building responsive web applications and multi-panel SaaS platforms. Specialized in ${topFrontendHighlights}, ${topStylingHighlights}, with practical backend capabilities in REST API integration, ${topBackendHighlights}.`
        : `Frontend Developer with 3+ years of industry experience building responsive web applications and multi-panel SaaS platforms. Specialized in ${topFrontendHighlights}, ${topStylingHighlights}, with practical experience in REST API integration, ${topBackendHighlights}.`;

  const totalRecognized = matchedLabels.length + unmatchedSuggestions.length;
  const matchPercent =
    totalRecognized > 0
      ? Math.round((matchedLabels.length / totalRecognized) * 100)
      : matchedLabels.length > 0
        ? 100
        : 85;

  const fileSlug =
    role === 'Full-Stack Developer'
      ? 'MD_Nijam_Hossen_Full_Stack_Developer_Tailored_Resume'
      : 'MD_Nijam_Hossen_Frontend_Developer_Tailored_Resume';

  return {
    headline: role,
    roleTitle: role,
    summary,
    skills,
    bullets: scoredBullets,
    projects: scoredProjects,
    matchedKeywords: matchedLabels,
    unmatchedSuggestions,
    matchPercent,
    fileSlug,
  };
}

export function buildEditableHtmlFromTailoredCV(cv: TailoredCVResult): string {
  const esc = (s: string) =>
    s
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>MD Nijam Hossen — ${esc(cv.headline)}</title>
    <style>
      @page { size: A4 portrait; margin: 8.5mm 12mm; }
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        font-family: "Inter", "Segoe UI", Arial, Helvetica, sans-serif;
        color: #1e293b; background: #ffffff; font-size: 9.9pt; line-height: 1.46;
        -webkit-print-color-adjust: exact; print-color-adjust: exact;
      }
      .resume-page {
        width: 100%; max-width: 210mm; min-height: 279mm; margin: 0 auto; background: #ffffff;
        display: flex; flex-direction: column; justify-content: space-between;
      }
      .header { border-bottom: 2px solid #0f2744; padding-bottom: 9px; }
      .name { font-size: 22pt; font-weight: 800; color: #0f2744; letter-spacing: -0.02em; line-height: 1.12; }
      .headline { font-size: 11.5pt; font-weight: 700; color: #1e3a5f; margin-top: 2px; }
      .contact-line { margin-top: 6px; font-size: 9.4pt; color: #334155; display: flex; flex-wrap: wrap; gap: 4px 11px; }
      .contact-line a, .links-line a, .project-link { color: #1d4ed8; text-decoration: none; }
      .sep { color: #94a3b8; }
      .links-line { margin-top: 3px; font-size: 9.4pt; color: #475569; display: flex; flex-wrap: wrap; gap: 4px 11px; font-weight: 500; }
      .section-title { font-size: 10.3pt; font-weight: 800; color: #0f2744; text-transform: uppercase; letter-spacing: 0.07em; border-bottom: 1.5px solid #cbd5e1; padding-bottom: 3px; margin-bottom: 6px; }
      .summary-text { font-size: 9.75pt; color: #334155; line-height: 1.48; }
      .skills-list { display: flex; flex-direction: column; gap: 4px; }
      .skill-row { font-size: 9.65pt; color: #334155; line-height: 1.42; }
      .skill-label { font-weight: 700; color: #0f2744; }
      .exp-header { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
      .exp-role { font-size: 10.8pt; font-weight: 700; color: #0f172a; }
      .exp-duration { font-size: 9.4pt; font-weight: 600; color: #475569; white-space: nowrap; }
      .exp-company { font-size: 9.7pt; font-weight: 600; color: #1e3a5f; margin-top: 1px; margin-bottom: 5px; }
      .bullet-list { padding-left: 17px; display: flex; flex-direction: column; gap: 3.5px; }
      .bullet-list li { font-size: 9.6pt; color: #334155; line-height: 1.43; }
      .projects-list { display: flex; flex-direction: column; gap: 7px; }
      .project-item { padding-bottom: 6px; border-bottom: 1px solid #f1f5f9; }
      .project-item:last-child { padding-bottom: 0; border-bottom: none; }
      .project-top { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; }
      .project-title { font-size: 10.1pt; font-weight: 700; color: #0f172a; }
      .project-link { font-size: 9.1pt; font-weight: 600; white-space: nowrap; }
      .project-desc { font-size: 9.45pt; color: #334155; margin-top: 1.5px; line-height: 1.4; }
      .project-tech { font-size: 9pt; color: #475569; margin-top: 2px; }
      .project-tech strong { color: #1e3a5f; }
      .edu-cert-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
      .sub-item-title { font-size: 9.8pt; font-weight: 700; color: #0f172a; }
      .sub-item-meta { font-size: 9.35pt; color: #475569; margin-top: 2px; }
      .cert-list { display: flex; flex-direction: column; gap: 4px; }
      .cert-row { font-size: 9.4pt; color: #334155; }
      .cert-row strong { color: #0f172a; }
    </style>
  </head>
  <body>
    <main class="resume-page">
      <header class="header">
        <h1 class="name">MD Nijam Hossen</h1>
        <p class="headline">${esc(cv.headline)}</p>
        <div class="contact-line">
          <a href="mailto:nijamhossen64@gmail.com">nijamhossen64@gmail.com</a>
          <span class="sep">|</span>
          <a href="tel:+8801786469884">01786469884</a>
          <span class="sep">|</span>
          <span>Khulna, Bangladesh</span>
        </div>
        <div class="links-line">
          <a href="https://nijam.mrlegent99.xyz/" target="_blank" rel="noreferrer">Portfolio</a>
          <span class="sep">|</span>
          <a href="https://nhsoft.mrlegent99.xyz/" target="_blank" rel="noreferrer">Business (NH Soft)</a>
          <span class="sep">|</span>
          <a href="https://www.linkedin.com/in/md-nijam-hossen-789081264/" target="_blank" rel="noreferrer">LinkedIn</a>
          <span class="sep">|</span>
          <a href="https://github.com/NH-Nijam" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </header>
      <section>
        <h2 class="section-title">Professional Summary</h2>
        <p class="summary-text">${esc(cv.summary)}</p>
      </section>
      <section>
        <h2 class="section-title">Technical Skills</h2>
        <div class="skills-list">
          ${cv.skills
            .map(
              (s) =>
                `<p class="skill-row"><span class="skill-label">${esc(s.group)}:</span> ${esc(s.items)}</p>`
            )
            .join('\n          ')}
        </div>
      </section>
      <section>
        <h2 class="section-title">Professional Experience</h2>
        <div class="exp-header">
          <h3 class="exp-role">${esc(cv.roleTitle)}</h3>
          <span class="exp-duration">January 2024 – Present</span>
        </div>
        <p class="exp-company">AppStick Limited — Khulna, Bangladesh</p>
        <ul class="bullet-list">
          ${cv.bullets.map((b) => `<li>${esc(b)}</li>`).join('\n          ')}
        </ul>
      </section>
      <section>
        <h2 class="section-title">Professional Projects</h2>
        <div class="projects-list">
          ${cv.projects
            .map(
              (p) => `<div class="project-item">
            <div class="project-top">
              <h3 class="project-title">${esc(p.title)}</h3>
              <a class="project-link" href="${esc(p.link)}" target="_blank" rel="noreferrer">Live Link &#8599;</a>
            </div>
            <p class="project-desc">${esc(p.description)}</p>
            <p class="project-tech"><strong>Tech Stack:</strong> ${esc(p.stack)}</p>
          </div>`
            )
            .join('\n          ')}
        </div>
      </section>
      <section>
        <div class="edu-cert-grid">
          <div>
            <h2 class="section-title">Education</h2>
            <p class="sub-item-title">Diploma in Computer Engineering</p>
            <p class="sub-item-meta">Mangrove Institute of Science &amp; Technology — Khulna, Bangladesh</p>
          </div>
          <div>
            <h2 class="section-title">Certifications</h2>
            <div class="cert-list">
              <p class="cert-row"><strong>Web Development Course</strong> — Programming Hero</p>
              <p class="cert-row"><strong>Web Development Internship</strong> — AppStick Limited</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  </body>
</html>`;
}
