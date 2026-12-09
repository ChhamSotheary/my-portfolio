# Personal Developer Portfolio

A responsive React portfolio for a junior frontend developer.

## Stack

- React with Vite
- JavaScript and JSX
- Bootstrap 5
- Bootstrap Icons
- Custom CSS

## Run locally

```powershell
npm install
npm run dev
```

Open the local address shown by Vite, usually `http://localhost:5173`.

## Personalize

Update placeholder personal details in `src/sections/Hero.jsx`, `src/sections/Contact.jsx`, and `src/components/Footer.jsx`.

Update skills in `src/data/skills.js`, learning resources in `src/data/lessons.js`, and project cards in `src/data/projects.js`.

To add a certificate, place its image or PDF under `public/images/` and add an entry to `src/data/certificates.js` with a `title`, `issuer`, and optional `date`, `image`, and `url`. Use an image path such as `/images/certificate.png`; the `url` can point to a public credential page or PDF.

Replace:

- `public/images/profile.png`
- `public/images/project-1.png`
- `public/images/project-2.png`
- `public/images/project-3.png`
- `public/cv.pdf`

Do not add invented employment history, clients, awards, certificates, or project claims.

## Build and preview

```powershell
npm run build
npm run preview
```
