# Aditya Veeramony: portfolio

My personal site: internships, school, clubs, and my Wednesday's Pricing Pipeline project.
Built with React, Vite, and Tailwind CSS.

## Run it locally
```
npm install
npm run dev
```
Then open the link it prints (usually http://localhost:5173).

## Where things are
- `src/data/profile.js`: name, headline, links, resume file
- `src/data/about.js`: bio, school, skills, jobs, clubs, contact text
- `src/data/projects.js`: projects (add one = add one object)
- `src/pages/`: one file per page (Home, About, Experience, Projects, ProjectPage, Contact)
- `src/components/`: shared pieces (Navbar, Footer, OrgCard, ProjectCard, Photo, SkillIcon)
- `src/index.css`: colors, fonts, buttons
- `public/`: photo, resume PDF, logos, screenshots, icons
- `DESIGN.md`: the design rules this site follows. Read it before changing the look.

## Deploy
1. Push this folder to GitHub.
2. On vercel.com, sign in with GitHub, click Add New > Project, import the repo, click Deploy.
3. Every push to GitHub after that updates the live site automatically.
