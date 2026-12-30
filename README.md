# Eswar Chowdary Gorantla — Portfolio

Personal portfolio website for **Eswar Chowdary Gorantla** (`Computer Science Student | AI & ML Enthusiast | Aspiring Software Engineer`).

## Highlights

- Modern dark glassmorphism UI with smooth Framer Motion transitions and reduced-motion support
- Interactive **Local RAG-Based Research Paper Analyzer** architecture pipeline explorer
- Filterable technical skills, student projects, education (`CGPA: 9.68`), certifications, leadership, and contact section
- Direct embedded PDF resume viewer & download (`public/resume.pdf`)
- Centralized content configuration in `src/data/portfolio.js`
- Code-split production build optimized for **Vercel**

## Tech Stack

- React 19 + Vite
- Tailwind CSS v4
- Framer Motion
- Lucide React

## Local Development

```bash
npm install
npm run dev
```

## Build & Lint

```bash
npm run lint
npm run build
npm run preview
```

## Deployment (Vercel)

Configured via `vercel.json` with:
- Framework: `Vite`
- Build command: `npm run build`
- Output directory: `dist`
