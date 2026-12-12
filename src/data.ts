export type Accent = 'pink' | 'purple' | 'teal' | 'amber' | 'indigo'
export type ProjectType = 'ui-ux' | 'web' | 'film photography' | 'product design'
export type Filter = 'all' | ProjectType

// Works both locally and when the site is deployed under a sub-folder.
const base = import.meta.env.BASE_URL

export const profile = {
  name: 'elya',
  email: 'helooelyauiux@gmail.com',
  // Replace public/resume.pdf with your own file (keep the name) or point this at another URL.
  resume: `${base}resume.pdf`,
  roles: ['Student', 'UI/UX Designer', 'Web Developer'],
  // Add profile URLs here and the matching icon appears in the hero automatically.
  socials: { figma: '', github: '', linkedin: '' } as Record<'figma' | 'github' | 'linkedin', string>,
}

export const navLinks = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'certifications', label: 'CERTIFICATIONS' },
  { id: 'resume', label: 'RESUME' },
  { id: 'contact', label: 'CONTACT' },
]

export const services: { n: string; title: string; text: string; filter: Filter; accent: Accent; icon: 'code' | 'layout' | 'layers' | 'camera' }[] = [
  { n: '01', title: 'Web Development', text: 'Responsive, accessible sites and apps built with modern code.', filter: 'web', accent: 'teal', icon: 'code' },
  { n: '02', title: 'UI/UX Design', text: 'Interfaces rooted in clarity, empathy and a little delight.', filter: 'ui-ux', accent: 'purple', icon: 'layout' },
  { n: '03', title: 'Product Design', text: 'From early flows to polished systems ready to scale.', filter: 'product design', accent: 'pink', icon: 'layers' },
  { n: '04', title: 'Film Photography', text: 'A creative hobby: capturing everyday moments and light.', filter: 'film photography', accent: 'amber', icon: 'camera' },
]

export const education: { tag: string; title: string; text: string; extra?: string[] }[] = [
  { tag: '2024 – PRESENT', title: 'BSIT, Web Development', text: 'Holy Angel University · Angeles City. Currently in 3rd year.', extra: ['Associate Leader, Internal Communications · CSC-SOC (2026)', 'Executive Staff, Department of Logistics · USC-HAU'] },
  { tag: 'FOCUS', title: 'UI/UX Design', text: 'App interfaces and wireframing: layouts, screen organization and user-friendly design.', extra: ['Figma, wireframing and prototyping', 'Student interviews and information architecture for AngeLINK'] },
  { tag: '2023 – 2024', title: 'Senior High School', text: 'Holy Angel University · Angeles City' },
]

export const skills: [string, string[]][] = [
  ['Design', ['FIGMA', 'WIREFRAMING', 'PROTOTYPING']],
  ['Frontend', ['HTML', 'CSS', 'JAVASCRIPT', 'REACT']],
  ['Backend & Tools', ['NODEJS', 'EXPRESS', 'MONGODB', 'PYTHON']],
]

export type Project = {
  id: string
  type: ProjectType
  also?: ProjectType[]
  title: string
  category: string
  accent: Accent
  tags: string[]
  overview: string
  role: string
  tools: string[]
  process: string[]
  result: string
  live?: string
  cover?: string
  github?: string
}

// Starter case studies: swap the copy, add `live` / `github` URLs, and they update everywhere.
export const projects: Project[] = [
  {
    id: 'instudy', type: 'web', title: 'Elya - Personal Diary', category: 'Web App · Personal Workspace', accent: 'pink',
    cover: `${base}covers/elya.jpg`,
    tags: ['React', 'TypeScript', 'Tailwind'],
    overview: 'A soft, personal space that keeps journal entries, tasks, schedule, finances and a scrapbook together in one place. Work in progress.',
    role: 'Designer and developer: concept, UI design and front-end build.',
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'Figma'],
    process: ['Planned the sections: Journal, Tasks, Schedule, Finance, Calendar, Vault and Scrapbook.', 'Designed a warm pastel look with handwritten touches and illustrations.', 'Built the dashboard with a card for each area.', 'Still adding features and polishing details.'],
    result: 'In progress. A working dashboard so far, with more pages coming soon.',
  },
  {
    id: 'bloom', type: 'web', title: 'Make a Difference', category: 'Web · Causes & Kindness', accent: 'purple',
    also: ['ui-ux', 'product design'],
    cover: `${base}covers/makeadifference.jpg`,
    tags: ['React', 'TypeScript', 'Tailwind'],
    overview: 'A gentle website that helps people find a cause and show up in their own way. It collects 30 trusted causes in one place, each linking straight to the organization doing the work, plus a News page and a message box.',
    role: 'Designer and developer: concept, illustrated UI design and front-end build.',
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'Figma'],
    process: ['Chose a warm, hand-drawn look to make giving feel friendly, not heavy.', 'Grouped causes into categories (Children & families, Food & water, Women & girls, Crisis relief, Health & wellbeing, Human rights, Animals) with filter chips.', 'Added a “Surprise me” button, a News page and an About page with a message form.', 'Linked every cause to the organization doing the work.'],
    result: 'A friendly, easy-to-browse site for finding a cause. Still being polished.',
    live: 'https://make-a-difference-now.vercel.app/',
  },
  {
    id: 'pocket', type: 'web', title: 'Kanlungan Coffee', category: 'Web · Café Website', accent: 'amber',
    also: ['ui-ux', 'product design'],
    cover: `${base}covers/kanlungan.jpg`,
    tags: ['React', 'TypeScript', 'Tailwind'],
    overview: 'A warm, student-friendly café website: the shop’s story, a filterable menu (coffee, non-coffee and food), a student discount section, customer reviews and a contact form.',
    role: 'Designer and developer: branding, layout and front-end build.',
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'Figma'],
    process: ['Chose a cozy brown and cream palette with a serif and italic headline style to feel like a neighbourhood café.', 'Organised the menu into categories with filter chips and item cards.', 'Added a student discount section, reviews and a contact form.', 'Made the layout responsive for phones and desktop.'],
    result: 'A complete, welcoming café website with a clear path from story to menu to contact.',
    live: 'https://kanlungan-coffee-lae7861b1-elcaffeinated.vercel.app',
  },
  {
    id: 'golden', type: 'film photography', title: 'Captured Moments', category: 'Photography · Film', accent: 'amber',
    cover: `${base}covers/candid.jpg`,
    tags: ['Film', 'Street', 'Candid'],
    overview: 'A personal film photography series capturing the most random moments of my day-to-day life, with a focus on light, color and composition. A mix of street photography, candid portraits and still life.',
    role: 'Photographer: concept, shooting and selection.',
    tools: ['Film camera', 'Lightroom'],
    process: ['Carried a film camera through everyday routines and shot moments as they happened.', 'Paid attention to natural light, color and framing, with a limited number of shots per roll.', 'Had the rolls developed and scanned.', 'Selected a cohesive set from each roll and lightly edited for a consistent tone.'],
    result: 'A curated series that shows the warmth and imperfection of film, and informs the mood of my interface work.',
  },
  {
    id: 'campus', type: 'ui-ux', title: 'AngeLINK Website', category: 'UI-UX · Campus Services', accent: 'teal',
    also: ['product design'],
    cover: `${base}covers/angelink.jpg`,
    tags: ['Figma', 'Research', 'Prototype'],
    overview: 'A website design that helps Holy Angel University students find campus offices and services in one place. It has a searchable directory, a GPS navigation and campus map section, announcements, and a detailed page for each office.',
    role: 'UI/UX designer: user interviews, information architecture, wireframes, visual design and prototype.',
    tools: ['Figma', 'Auto Layout', 'Components'],
    process: ['Interviewed students about how they find offices, requirements and directions on campus.', 'Turned the findings into the main needs: search, clear requirements, schedules and directions.', 'Designed the Home page with search, GPS navigation, pilot offices, announcements and an illustrated campus map.', 'Built an Offices list grouped by building, with filters for building, floor, service and accessibility.', 'Designed the Office Details page with location, schedule, person in charge, services offered and announcements.', 'Used a maroon and gold palette to match the university brand.'],
    result: 'A consistent set of screens (Home, Offices and Office Details) shaped by what students told us, that makes it quick to find where to go and what to bring.',
  },
]

export const certifications: { title: string; issuer: string; date: string; description: string; image?: string; link?: string }[] = [
  {
    title: 'CCNA: INTRODUCTION TO NETWORKS',
    issuer: 'Cisco Networking Academy',
    date: 'September 16, 2026',
    description: 'Covers how networks are built and how devices communicate, including IP addressing, protocols and basic network setup. Offered through HAU School of Computing.',
    image: `${base}certs/cisco-ccna-intro-networks.jpg`,
    link: `${base}certs/cisco-ccna-intro-networks.pdf`,
  },
  {
    title: 'ENDPOINT SECURITY',
    issuer: 'Cisco Networking Academy',
    date: 'September 14, 2026',
    description: 'Introduces how to protect devices from threats such as malware, and the tools and habits that keep computers, phones and servers secure. Offered through HAU School of Computing.',
    image: `${base}certs/cisco-endpoint-security.jpg`,
    link: `${base}certs/cisco-endpoint-security.pdf`,
  },
  {
    title: 'BACK-END DEVELOPMENT AND APIs V8',
    issuer: 'freeCodeCamp',
    date: 'August 28, 2026',
    description: 'A developer certification of about 300 hours of work on building servers and APIs with Node.js, Express and MongoDB. It gives me the back-end side of my full-stack projects.',
    image: `${base}certs/fcc-backend-apis.jpg`,
    link: 'https://freecodecamp.org/certification/fionaeliahuy/back-end-development-and-apis',
  },
  {
    title: 'LEGACY JAVASCRIPT ALGORITHMS AND DATA STRUCTURES V7',
    issuer: 'freeCodeCamp',
    date: 'August 25, 2026',
    description: 'A developer certification of about 300 hours of work solving problems with JavaScript, from core syntax to algorithms and data structures. A strong base for writing clean front-end code.',
    image: `${base}certs/fcc-javascript-algorithms.jpg`,
    link: 'https://freecodecamp.org/certification/fionaeliahuy/javascript-algorithms-and-data-structures',
  },
  {
    title: 'INTRODUCTION TO GRAPHIC DESIGN; BASICS OF UI/UX',
    issuer: 'Simplilearn SkillUP',
    date: 'August 22, 2026',
    description: 'An online course on the basics of graphic design and UI/UX, including layout, color, typography and how to design with the user in mind.',
    image: `${base}certs/simplilearn-graphic-design-uiux.jpg`,
    link: `${base}certs/simplilearn-graphic-design-uiux.jpg`,
  },
  {
    title: 'WEBSITE UI/UX DESIGNING USING CHATGPT',
    issuer: 'Simplilearn SkillUP',
    date: 'August 20, 2026',
    description: 'An online course on using AI as a design partner for websites, from brainstorming ideas and structure to refining interface and user experience.',
    image: `${base}certs/simplilearn-uiux-chatgpt.jpg`,
    link: `${base}certs/simplilearn-uiux-chatgpt.jpg`,
  },
  {
    title: 'EMAIL MARKETING CERTIFIED',
    issuer: 'HubSpot Academy',
    date: 'August 20, 2026',
    description: 'Certified in building an email marketing strategy, covering segmentation, email design, deliverability and the metrics used to test and improve results.',
    image: `${base}certs/hubspot-email-marketing.jpg`,
    link: `${base}certs/hubspot-email-marketing.jpg`,
  },
  {
    title: 'JAVASCRIPT ESSENTIALS 1',
    issuer: 'Cisco Networking Academy',
    date: 'October 20, 2025',
    description: 'Covers the fundamentals of JavaScript, including variables, functions, control flow and working with data. Offered through HAU School of Computing.',
    image: `${base}certs/cisco-javascript-essentials-1.jpg`,
    link: `${base}certs/cisco-javascript-essentials-1.pdf`,
  },
  {
    title: 'GIT TRAINING',
    issuer: 'Simplilearn SkillUP',
    date: 'September 27, 2025',
    description: 'An online course on version control with Git, including commits, branches and merging, so projects can be tracked and shared with a team.',
    image: `${base}certs/simplilearn-git.jpg`,
    link: `${base}certs/simplilearn-git.jpg`,
  },
  {
    title: 'RESPONSIVE WEB DESIGN',
    issuer: 'freeCodeCamp',
    date: 'September 17, 2025',
    description: 'A developer certification of about 300 hours of work on building web pages with HTML and CSS that look good on any screen size.',
    image: `${base}certs/fcc-responsive-web-design.jpg`,
    link: 'https://freecodecamp.org/certification/fionaeliahuy/responsive-web-design',
  },
  {
    title: 'INTRODUCTION TO FIGMA',
    issuer: 'Simplilearn SkillUP',
    date: 'September 1, 2025',
    description: 'An online course on the basics of Figma, the tool I use for wireframes, interface design and prototypes.',
    image: `${base}certs/simplilearn-figma.jpg`,
    link: `${base}certs/simplilearn-figma.jpg`,
  },
  {
    title: 'WEB 101: A BEGINNER’S GUIDE TO WEB DEVELOPMENT',
    issuer: 'Certificate of Participation',
    date: 'July 11, 2025',
    description: 'Certificate of participation for taking part in a beginner-friendly event on how websites are built, my first step into web development.',
    image: `${base}certs/web-101-participation.jpg`,
    link: `${base}certs/web-101-participation.jpg`,
  },
  {
    title: 'CompTIA ITF+ CERTIFIED',
    issuer: 'CompTIA',
    date: 'March 28, 2025',
    description: 'Foundational IT certification covering computer hardware, software, networking, databases and cybersecurity. A solid base for my web development and UI/UX work.',
    image: `${base}certs/comptia-itf.jpg`,
    link: 'https://verify.CompTIA.org',
  },
]
