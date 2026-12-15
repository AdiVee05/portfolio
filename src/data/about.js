// Everything for the About, Experience, and home page sections.
// Pulled from your resume, shortened for the web. Your full bullets stay on your resume.

export const about = {
  // Keep it short: who you are, what you're into, what you've done. The rest of the site has the details.
  bio: [
    "Hi, I'm Aditya (Adi for short), a Computer Engineering junior at Texas A&M. I like getting hands-on with as much of the field as I can, especially cloud systems and automation.",
    "I've interned on Wendy's IT team and at Leonardo DRS, and on my own I built a pricing data pipeline on Azure. Always glad to connect with people in the industry.",
  ],
  // Small facts shown next to the bio
  facts: [
    { label: 'Based in', value: 'Dallas, TX' },
    { label: 'Looking for', value: 'Summer 2027 internships' },
  ],
}

// School card on the About page, themed in Texas A&M colors
export const school = {
  company: 'Texas A&M University',
  badge: 'logos/tamu.png',
  badgeFull: true, // logo has its own maroon background
  bg: 'logos/tamu-bg.jpg', // Aggie sticker collage behind the header
  bgFade: true,
  color: '#500000', // Aggie maroon
  accent: '#707373', // A&M gray
  role: 'B.S. in Computer Engineering',
  location: 'College Station, TX',
  dates: 'Expected May 2028',
  chipsLabel: 'Key classes',
  chips: [
    'Data Structures and Algorithms',
    'Computer Systems (OS concepts)',
    'Computer Architecture',
    'Digital Systems',
    'Signals and Systems',
  ],
}

// Home page content below the latest project: internships and school.
// The featured chapter (your project) is the big panel.
export const story = [
  {
    chapter: 'Latest project',
    kicker: 'Personal project',
    title: "Wednesday's Pricing Pipeline",
    featured: true,
    text: 'A cloud data pipeline for a made-up fast food chain. It ingests daily sales on Azure and estimates how price changes move demand.',
    link: { to: '/projects/restaurant-pricing-pipeline', label: 'Read the project' },
  },
  {
    chapter: 'Internships',
    title: 'Two internships',
    wins: [
      { logo: 'logos/wendys-face.png', org: "Wendy's", role: 'IT Intern', when: 'Summer 2026', text: 'Helped design a cloud-based pricing system, turning business requirements into technical specs.' },
      { logo: 'logos/leonardo-icon.svg', dark: true, org: 'Leonardo DRS', role: 'Engineering Intern', when: 'Summer 2025', text: 'Moved 54+ PowerShell scripts into production on Azure Automation.' },
    ],
    link: { to: '/experience', label: 'See everything I did' },
  },
  {
    chapter: 'School',
    title: 'B.S. Computer Engineering, Texas A&M',
    when: 'Class of 2028',
    classes: [
      'Data Structures and Algorithms',
      'Computer Systems (OS concepts)',
      'Computer Architecture',
      'Digital Systems',
      'Signals and Systems',
    ],
  },
]

// Grouped skills (from your resume). Only list things you could talk about in an interview.
export const skills = [
  { group: 'Languages', items: ['Python', 'C++', 'SQL', 'PostgreSQL', 'PowerShell', 'Bash', 'Rust (basic)'] },
  { group: 'Frameworks and tools', items: ['pandas', 'NumPy', 'SQLAlchemy', 'FastAPI', 'Excel', 'Git', 'GDB', 'Linux (basic)', 'Networking (basic)'] },
  { group: 'Cloud and automation', items: ['Azure Automation', 'Azure WebJobs', 'Azure SQL', 'Azure Blob Storage', 'Google Cloud', 'AWS (basic)'] },
  { group: 'AI tools', items: ['GitHub Copilot', 'Claude'] },
]

// Work experience, newest first. Copy one object to add another job.
// Each job can be themed in its company's brand:
//   badge:     logo shown in the big white badge
//   wordmark:  logo-text image used as the company name (their real lettering)
//   nameFont:  (optional) a different font for the name. Left off on purpose: fewer fonts looks more designed.
//   subtitle:  small line under the name (optional)
//   bg:        photo behind the header, with the brand color laid over it
//   band:      custom CSS background for the header (gradients, splits) instead of a photo
//   color:     main brand color   accent: second brand color
//   bullet:    marker in front of each bullet: 'check', 'burger', 'sunburst', 'gear', 'flask', 'hands', 'logo' (the badge image), or 'dot'
export const experience = [
  {
    company: "Wendy's",
    badge: 'logos/wendys-face.png',
    wordmark: 'logos/wendys-wordmark-white.png',
    bg: 'logos/wendys-bg.jpg',
    color: '#d01828', // Wendy's red
    accent: '#8c0f1c', // darker Wendy's red
    bgFade: true, // solid red behind the text, photo shows through on the right
    bullet: 'burger',
    role: 'IT Intern',
    location: 'Dublin, Ohio',
    dates: 'Jun 2026 - Aug 2026',
    bullets: [
      "Helped design a cloud-based pricing system, turning business requirements into technical specs.",
      "Built a Power Automate workflow that combined pricing data from 40+ stores, cutting manual analysis time by 40%+ for the UK menu rollout.",
      "Built an SLA tracker that cut overdue IT helpdesk tickets by 30%.",
      "Documented pricing rules (markups, tiers, surcharges) with the international team.",
      "Troubleshot POS, kiosk, and Aloha issues during promo launches.",
    ],
  },
  {
    company: 'Leonardo DRS',
    badge: 'logos/leonardo-icon.svg',
    badgeBg: '#0d0d0d', // red sunburst on black, like their dark logo
    dots: true, // comic dots on the black header
    dotColor: 'rgba(224, 0, 32, 0.45)', // red dots
    wordmark: 'logos/leonardo-wordmark.svg',
    wordmarkSmall: true,
    bullet: 'sunburst',
    color: '#0b0b0b', // black
    accent: '#e00020', // Leonardo red
    role: 'Engineering Intern',
    location: 'Dallas, TX (Remote)',
    dates: 'Jun 2025 - Aug 2025',
    bullets: [
      "Moved 54+ PowerShell scripts into production on Azure Automation.",
      "Automated repetitive IT work in Python and PowerShell, saving 15+ hours a week.",
      "Built Python tools to check engineering requirements automatically.",
      "Took part in code reviews on an agile Scrum team.",
    ],
  },
  {
    company: 'extern',
    badge: 'logos/extern-x.png',
    subtitle: 'Happy Sneeze Market Research Externship',
    color: '#111111', // Extern black
    accent: '#00e028', // Extern green
    bullet: 'check',
    role: 'Extern / Analyst',
    location: 'Remote',
    dates: 'Jun 2024 - Jul 2024',
    bullets: [
      "Built reports and charts that fed into strategy for a women's health startup.",
      "Researched the market and analyzed data to spot trends and risks.",
    ],
  },
]

// Clubs and leadership (shown on the About page). Same format as experience.
export const clubs = [
  {
    company: 'THETA TAU',
    nameSmall: true,
    subtitle: 'Professional Engineering Fraternity',
    badge: 'logos/theta-tau.png',
    band: 'linear-gradient(115deg, #590000 0 80%, #996e00 80% 100%)', // maroon and gold, like their banner
    color: '#590000', // Theta Tau maroon
    accent: '#996e00', // Theta Tau gold
    bullet: 'gear',
    role: 'Treasurer & Brotherhood Chair',
    location: 'Texas A&M',
    dates: 'Jan 2026 - Present', // member since Jan 2026; officer roles since Aug 2026
    bullets: [
      "Manage the chapter's dues, budget, reimbursements, and cash flow.",
      "Plan biweekly brotherhood events for 30+ members.",
    ],
  },
  {
    company: 'TURTLE Robotics',
    nameSmall: true,
    badge: 'logos/turtle-robotics.png',
    badgeFull: true, // logo already has its own background
    band: 'linear-gradient(90deg, #120000, #4a0002)', // black to deep red, like their logo
    color: '#2a0001',
    accent: '#f1d420', // TURTLE gold
    bullet: 'logo', // their own logo as the bullet
    role: 'Member',
    location: 'Texas A&M',
    dates: 'Aug 2025 - Dec 2025',
    bullets: [
      "Prototyped a health-focused robotic wearable with Arduino-based motor control.",
    ],
  },
  {
    company: 'SASE',
    subtitle: 'Society of Asian Scientists and Engineers',
    badge: 'logos/sase.png',
    color: '#1068b0', // SASE blue
    accent: '#88c040', // SASE green
    bullet: 'flask', // from the flask in their logo
    role: 'Member',
    location: 'College Station, TX',
    dates: 'Sep 2024 - May 2025',
    bullets: [
      "Went to cultural and industry events and met people working in the field.",
    ],
  },
  {
    company: 'TAMU ASSIST',
    subtitle: 'Freshman Leadership Organization',
    badge: 'logos/tamu-assist.png',
    badgeFull: true,
    nameSmall: true,
    color: '#0b8f8f', // deep ASSIST teal (keeps white text readable)
    accent: '#1ae4e4', // ASSIST bright teal
    bullet: 'hands', // from the hands in their logo
    role: 'Member',
    location: 'College Station, TX',
    dates: 'Aug 2024 - May 2025',
    bullets: [
      "Helped plan outreach in a freshman-led leadership org.",
      "Organized tailgates and intramurals for 80+ students.",
    ],
  },
]

// Contact page
export const contact = {
  heading: "Let's talk",
  message: "I'm open to Summer 2027 internships. Send me a message and I'll get back to you.",
  // Where the contact form sends messages. Free setup at formspree.io:
  // make a form there, then paste its URL here, like 'https://formspree.io/f/abcdwxyz'.
  // Until you do, the form opens the visitor's email app with the message filled in.
  formEndpoint: '',
}
