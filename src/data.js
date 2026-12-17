// ============================================================
//  EDIT THIS FILE to change anything on the site.
//  Items marked "PLACEHOLDER" are sample text: replace with real details.
// ============================================================

export const profile = {
  name: 'Meet Dodiya',
  brand: 'BuildByMeet',
  first: 'MEET',
  last: 'DODIYA',
  role: 'Software Developer',
  location: 'India',
  email: 'buildbymeet@gmail.com',
  phone: '+91 74057 50938',
  phoneHref: 'tel:+917405750938',
  website: 'https://meet-portfolio.buildbymeet.workers.dev/',
  github: '', // intentionally not linked on the site
  linkedin: '', // PLACEHOLDER: e.g. 'https://www.linkedin.com/in/yourname' (hidden while empty)
  instagram: '', // PLACEHOLDER: e.g. 'https://instagram.com/buildbymeet' (hidden while empty)
  // Replace these two files in /public/avatars with your own images (keep names, or change here)
  avatars: ['./avatars/avatar-1.svg', './avatars/avatar-2.svg'],
  roles: [
    'Software Developer',
    'Java & Spring Boot Engineer',
    'React Frontend Builder',
    'ERP & Billing Specialist',
    'Shopify Developer',
    'Flutter App Developer',
    'Software for Any Business',
  ],
}

export const services = [
  {
    icon: 'layers',
    title: 'Custom ERP & Billing',
    text: 'Inventory, sales, purchase, accounts and GST-ready billing systems tailored to retail, jewellery, clinics, schools and more.',
  },
  {
    icon: 'code',
    title: 'Web & Mobile Apps',
    text: 'Web apps with React and Spring Boot APIs, and Android and iPhone apps with Flutter and Firebase. Logins, roles and live reports included.',
  },
  {
    icon: 'phone',
    title: 'Websites & Shopify Stores',
    text: 'Responsive, SEO-friendly business websites, plus Shopify store setup, development and day-to-day management, including linking the store to your ERP.',
  },
  {
    icon: 'gauge',
    title: 'Deploy, Support & Scale',
    text: 'Docker, PostgreSQL and Redis setups, cloud deployment, backups and ongoing improvements after launch.',
  },
]

// slug = simple-icons name. If a logo is missing the label is still shown.
export const stackRow1 = [
  ['Java', 'openjdk'], ['Spring Boot', 'springboot'], ['React', 'react'], ['JavaScript', 'javascript'],
  ['PostgreSQL', 'postgresql'], ['Redis', 'redis'], ['Tailwind CSS', 'tailwindcss'], ['Vite', 'vite'],
  ['HTML5', 'html5'], ['CSS3', 'css'],
]
export const stackRow2 = [
  ['Docker', 'docker'], ['Git', 'git'], ['GitHub', 'github'], ['Maven', 'apachemaven'],
  ['Flyway', 'flyway'], ['npm', 'npm'], ['Node.js', 'nodedotjs'], ['Nginx', 'nginx'],
  ['MySQL', 'mysql'], ['Figma', 'figma'], ['Shopify', 'shopify'], ['GraphQL', 'graphql'], ['REST APIs', 'openapiinitiative'],
  ['Flutter', 'flutter'], ['Dart', 'dart'], ['Firebase', 'firebase'], ['GitHub Actions', 'githubactions'],
]

export const skillGroups = [
  {
    title: 'What I build',
    items: [
      'ERP Systems', 'Billing & POS', 'Inventory Management', 'Sales & Purchase Modules', 'Accounting & Ledgers',
      'Role-Based Access', 'Dashboards & Reports', 'Business Websites', 'Shopify Stores & Integration', 'REST APIs',
    ],
  },
  { title: 'Technology', items: ['Java 17', 'Spring Boot 3', 'Spring Security (JWT)', 'JPA / Hibernate', 'React 18', 'Tailwind CSS', 'Vite', 'REST APIs', 'GraphQL', 'Shopify (Liquid, Admin API)'] },
  { title: 'Mobile', items: ['Flutter 3', 'Dart 3', 'Firebase Auth', 'Cloud Firestore', 'Android & iOS builds'] },
  { title: 'Data & Tools', items: ['PostgreSQL', 'Redis caching', 'Flyway migrations', 'Docker Compose', 'Git & GitHub', 'GitHub Actions CI'] },
]

// Jay Jewellers ERP is a real project. Others are PLACEHOLDERS: replace with your own work.
export const projects = [
  {
    no: '01', category: 'ERP · Retail · Jewellery', title: 'Jay Jewellers ERP',
    text: 'Full retail ERP for a jewellery business: items, barcodes, stock, daily metal rates, purchase, sales invoices, payments and ledgers. Connects to a Shopify store, so online and shop stock and sales stay in one place.',
    tags: ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'Redis', 'Docker', 'Shopify'], image: './demo/shots-v2/dashboard.png', demo: './jewellery-erp.html', link: '',
  },
  {
    no: '02', category: 'Mobile App · Attendance · HR', title: 'Attendance App',
    text: 'Selfie and GPS attendance for teams. Staff check in and out from their phone, request leave or corrections, and an admin approves them, runs reports and exports to CSV, Excel or PDF.',
    tags: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore', 'Android', 'iOS', 'Node.js', 'GitHub Actions'],
    image: './projects/attendance.svg', link: '',
  },
]

// PLACEHOLDER timeline: replace with your real journey
export const experience = [
  { place: 'BuildByMeet', role: 'Founder & Software Developer', date: '2025 - Present', s: 2025, e: 2026.9, live: true, text: 'Designing and building custom ERP, billing and web software for small and mid-size businesses.' },
  { place: 'Freelance Projects', role: 'Full-Stack Developer', date: '2023 - 2025', s: 2023, e: 2025, text: 'PLACEHOLDER: Delivered Java Spring Boot and React applications for retail clients.' },
]
export const education = [
  { place: 'University / College Name', role: 'Degree, Field of Study', date: 'Year - Year', text: 'PLACEHOLDER: Add your real education details here.' },
  { place: 'Self-learning', role: 'Java, Spring Boot, React, PostgreSQL', date: 'Ongoing', text: 'Building real projects, reading docs and shipping software end to end.' },
]

// Numbers shown in the stats grid. All counted from the two real repos; edit freely.
export const stats = [
  { n: 2, suffix: '', label: 'Real products built end to end' },
  { n: 28, suffix: '', label: 'Database tables in the jewellery ERP' },
  { n: 8, suffix: '', label: 'Report types in the attendance app' },
  { n: 20, suffix: '+', label: 'Languages, frameworks and tools I use' },
]

export const manifest =
  'I write software that businesses run on every day: billing, stock, attendance and reports. I also manage and develop Shopify stores and connect them to the ERP. I do the server, the database and the screens myself, so nothing gets lost between people.'

export const socials = () =>
  [
    ['LinkedIn', profile.linkedin],
    ['Instagram', profile.instagram],
    ['Website', profile.website],
    ['Email', `mailto:${profile.email}`],
  ].filter(([, href]) => href)
