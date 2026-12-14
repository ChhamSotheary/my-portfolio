# CHHAM SOTHEARY — Personal Portfolio

## About

This repository contains the source code for my personal developer portfolio website. It presents my background, studies, skills, projects, and certificates as a Computer Science student and aspiring Junior Frontend Developer.

## About Me

I'm Chham Sotheary, a Computer Science student at Norton University and an aspiring Junior Frontend Developer based in Phnom Penh, Cambodia. I enjoy building clean, responsive, and user-friendly web interfaces with HTML, CSS, JavaScript, and React, and I am continuously improving my skills through hands-on projects and self-learning.

## Technologies Used

- React 19
- Vite 7
- JavaScript (JSX)
- Bootstrap 5
- Bootstrap Icons
- Custom CSS
- OxLint

## Project Features

- Single-page portfolio with smooth-scroll navigation and scroll-spy active states
- Dark/light theme toggle with a saved preference
- Home hero with profile portrait, social links, and CV download
- About page with profile introduction, learning journey timeline, mindset cards, and education overview
- Education section with a school timeline and detail dialogs
- Skills, Lessons, Projects, and Certificates sections — certificate cards include image previews and credential links
- Contact section
- Responsive layouts for desktop, tablet, and mobile screens
- Deployment configured for GitHub Pages (via GitHub Actions) and Vercel

## Project Structure

```text
my-portfolio/
├── .github/workflows/   # GitHub Pages deployment workflow
├── public/              # Static assets (images, CV, favicon)
│   └── images/
├── src/
│   ├── components/      # Navbar, Footer, cards, modal, and buttons
│   ├── data/            # Portfolio content data
│   ├── sections/        # Page sections (Home, About, Skills, Education, ...)
│   └── styles/          # Global and responsive styles
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

## Installation

```bash
git clone https://github.com/ChhamSotheary/my-portfolio.git
cd my-portfolio
npm install
```

## Running the Project

```bash
npm run dev
```

Then open the local address shown by Vite, usually `http://localhost:5173`.

## Production Build

```bash
npm run build
npm run preview
```

To lint the source code:

```bash
npm run lint
```

## Deployment

- **GitHub Pages:** the workflow in `.github/workflows/deploy.yml` builds and deploys the site on pushes to `main`. In the repository settings, Pages must be set to use GitHub Actions as the source.
- **Vercel:** build and output settings are provided in `vercel.json`.

## Contact

- **Email:** chhamsotheary99@gmail.com
- **GitHub:** https://github.com/ChhamSotheary
- **LinkedIn:** https://www.linkedin.com/in/chham-sotheary-187341405/
- **Telegram:** https://t.me/sothearychham20
- **Location:** Phnom Penh, Cambodia
