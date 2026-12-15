// Your personal info. Everything on the site that's about YOU comes from here.
export const profile = {
  name: 'Adi',
  // Shown as the logo in the top-left. Put your full name here if you want it there.
  fullName: '',
  legalName: 'Aditya Veeramony', // used in the footer
  role: 'Computer Engineering @ Texas A&M',
  // Your photo on the About page. It lives in public/ with this name.
  photo: 'me.jpg',
  // One line, in your own words. How you'd introduce yourself at a career fair.
  // Headline under your name: what you study, what you work on, where you've worked.
  headline: {
    school: 'Computer Engineering at Texas A&M',
    focus: 'Cloud, data, and automation',
    previously: [
      { name: "Wendy's", logo: 'logos/wendys-face.png' },
      { name: 'Leonardo DRS', logo: 'logos/leonardo-icon.svg', dark: true },
    ],
  },
  // Optional one-line intro under your name. Empty = no line (the Highlights below already say it).
  tagline: '',
  links: {
    github: 'https://github.com/AdiVee05',
    linkedin: 'https://www.linkedin.com/in/adityaveeramony',
    email: 'aditya.dfw@gmail.com',
    // Web copy of the resume (phone number removed). Lives in public/.
    resume: 'Aditya-Veeramony-Resume.pdf',
  },
}
