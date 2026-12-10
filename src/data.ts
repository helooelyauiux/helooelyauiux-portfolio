export type Accent = 'pink' | 'purple' | 'teal' | 'amber' | 'indigo'
export type ProjectType = 'ui-ux' | 'web' | 'photo'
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
  { id: 'services', label: 'SERVICES' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'toolkit', label: 'TOOLKIT' },
  { id: 'resume', label: 'RESUME' },
  { id: 'contact', label: 'CONTACT' },
]

export const services: { n: string; title: string; text: string; filter: Filter; accent: Accent; icon: 'code' | 'layout' | 'layers' | 'camera' }[] = [
  { n: '01', title: 'Web Development', text: 'Responsive, accessible sites and apps built with modern code.', filter: 'web', accent: 'teal', icon: 'code' },
  { n: '02', title: 'UI/UX Design', text: 'Interfaces rooted in clarity, empathy and a little delight.', filter: 'ui-ux', accent: 'purple', icon: 'layout' },
  { n: '03', title: 'Product Design', text: 'From early flows to polished systems ready to scale.', filter: 'all', accent: 'pink', icon: 'layers' },
  { n: '04', title: 'Photography', text: 'A creative hobby: capturing everyday moments and light.', filter: 'photo', accent: 'amber', icon: 'camera' },
]

export const education = [
  { tag: 'DEGREE', title: 'BSIT Web Development', text: 'Holy Angel University · Angeles City' },
  { tag: 'UI/UX DESIGN', title: 'App interfaces and Wireframing', text: 'Exploring app layouts, screen organization, and user-friendly interface design.' },
  { tag: 'INTEREST', title: 'Photography', text: 'Documenting moments and telling stories through the lens.' },
]

export const skills: [string, string[]][] = [
  ['Design', ['FIGMA', 'WIREFRAMING', 'PROTOTYPING']],
  ['Frontend', ['HTML', 'CSS', 'JAVASCRIPT', 'REACT']],
  ['Backend & Tools', ['NODEJS', 'EXPRESS', 'MONGODB', 'PYTHON']],
]

export type Project = {
  id: string
  type: ProjectType
  also?: ProjectType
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
    also: 'ui-ux',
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
    also: 'ui-ux',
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
    id: 'golden', type: 'photo', title: 'Golden Hour Series', category: 'Photography · Light & Street', accent: 'amber',
    tags: ['Lightroom', 'Street', 'Editorial'],
    overview: 'A personal photo series on how late afternoon light changes ordinary streets, shot over several weekends.',
    role: 'Photographer and editor: concept, shooting, selection and grading.',
    tools: ['Camera', 'Lightroom'],
    process: ['Scouted locations and tracked sunset times.', 'Shot in short windows to catch the best light.', 'Selected a cohesive set from hundreds of frames.', 'Graded for a consistent warm tone.'],
    result: 'A curated series that informs the warmth and mood of my interface work.',
  },
  {
    id: 'campus', type: 'web', title: 'Campus Hub', category: 'Web · React', accent: 'indigo',
    tags: ['React', 'Tailwind', 'A11y'],
    overview: 'A student-life portal concept that gathers events, announcements and resources into one searchable, accessible interface.',
    role: 'Front-end developer and designer.',
    tools: ['React', 'Tailwind CSS', 'Vite'],
    process: ['Audited existing campus sites for friction.', 'Designed a card-based information architecture.', 'Built reusable components with keyboard and screen reader support.', 'Optimised for performance on slow connections.'],
    result: 'A fast, accessible front end with consistent components across every page.',
  },
]