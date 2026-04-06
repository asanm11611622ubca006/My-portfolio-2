# 🌌 Chandra Kumar S — AI Engineer Portfolio

> A cinematic, animated single-page portfolio built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion. Features a stunning liquid-glass morphism UI design with real video backgrounds and smooth scroll animations.

![Portfolio Preview](https://ckportfolio-psi.vercel.app)

---

## 🚀 Live Demo

🔗 **[ckportfolio-psi.vercel.app](https://ckportfolio-psi.vercel.app)**

---

## ✨ Features

- 🎬 **Cinematic Video Backgrounds** — Auto-playing videos with crossfade loop animations
- 🪟 **Liquid Glass UI** — Custom glassmorphism design with backdrop-blur and gradient borders
- 🎞️ **Framer Motion Animations** — Smooth scroll-triggered reveal animations throughout
- 📱 **Fully Responsive** — Works perfectly on mobile, tablet, and desktop
- ⚡ **Lightning Fast** — Powered by Vite for blazing-fast development and builds
- 🔗 **Single-Page Navigation** — Smooth anchor scroll to Projects, About, and Contact sections

---

## 🗂️ Project Structure

```
src/
├── components/
│   ├── HeroSection.tsx        # Hero + Navbar + Video background
│   ├── AboutSection.tsx       # About / scroll reveal section
│   ├── FeaturedVideoSection.tsx # Featured video with glass overlay card
│   ├── PhilosophySection.tsx  # Projects showcase (2-column layout)
│   └── ServicesSection.tsx    # More projects (card grid with hover effects)
├── App.tsx                    # Root component with section anchors
├── index.css                  # Tailwind + liquid-glass styles + Google Fonts
└── main.tsx                   # React entry point
```

---

## 🛠️ Tech Stack

| Technology       | Purpose                         |
|------------------|---------------------------------|
| React 18         | UI Framework                    |
| TypeScript       | Type Safety                     |
| Vite             | Build Tool & Dev Server         |
| Tailwind CSS v4  | Utility-First Styling           |
| Framer Motion    | Scroll Animations               |
| Lucide React     | Icon Library                    |
| Google Fonts     | Instrument Serif typography     |

---

## 📦 Getting Started

### Prerequisites

Make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v18 or above)
- npm (comes with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/asanm11611622ubca006/My-portfolio-2.git

# 2. Move into the project folder
cd My-portfolio-2

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

The app will be running at **http://localhost:5173**

---

## 🏗️ Building for Production

```bash
# Build the production bundle
npm run build

# Preview the production build locally
npm run preview
```

The output will be in the `dist/` folder, ready to deploy on any static host (Vercel, Netlify, GitHub Pages, etc.).

---

## 🌐 Deployment (Vercel)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click **"New Project"** and import this repository
4. Set the framework preset to **Vite**
5. Click **Deploy**

Your portfolio will be live in under 60 seconds! 🎉

---

## 🧩 Customization Guide

### Changing Personal Info
All personal text content is in the component files:
- **Name / Title / Description** → `src/components/HeroSection.tsx`
- **About / Summary / Location** → `src/components/FeaturedVideoSection.tsx` & `AboutSection.tsx`
- **Projects** → `src/components/PhilosophySection.tsx` & `ServicesSection.tsx`
- **Contact Links** → `src/components/HeroSection.tsx` (social footer)

### Changing Video Backgrounds
Replace the `src` URL in each `<video>` tag inside the component files with your own hosted video URL.

### Changing Colors / Fonts
Edit `src/index.css`:
- **Glass effect** → `.liquid-glass` class
- **Font** → Google Fonts `@import` at the top

---

## 📁 Key Projects Showcased

| Project | Tech Used |
|---|---|
| Multi-Modal AI Desktop Agent | Gemini Vision, Whisper, CrewAI, FastAPI, ChromaDB |
| AI Power BI Dashboard Generator | Gemini LLM API, FastAPI, Pandas, React, AWS |
| AutoML Full-Stack Platform | FastAPI, Python, ML frameworks |
| Jewellery E-Commerce System | FastAPI, React, Dynamic Pricing |

---

## 📞 Contact

| Platform | Link |
|----------|------|
| 📧 Email | [chandruchandru9045@gmail.com](mailto:chandruchandru9045@gmail.com) |
| 📱 Phone | [9791402934](tel:9791402934) |
| 💼 LinkedIn | [Chandra Kumar S](https://www.linkedin.com/in/chandra-kumar-8a1a7b318/) |
| 🐙 GitHub | [asanm11611622ubca006](https://github.com/asanm11611622ubca006) |
| 🌐 Portfolio | [ckportfolio-psi.vercel.app](https://ckportfolio-psi.vercel.app) |

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">
  Made with ❤️ by <strong>Chandra Kumar S</strong> — AI Engineer | MCA Student
</div>
