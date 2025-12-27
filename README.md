# Swastik Aryan - Portfolio Website

A modern, responsive developer portfolio built with React, Vite, and Tailwind CSS.

![Portfolio Preview](./preview.png)

## 🚀 Features

- **Modern Design** - Clean, minimalist aesthetic with blue accent color
- **Dark/Light Mode** - System preference detection + manual toggle with localStorage persistence
- **Fully Responsive** - Mobile-first design that looks great on all devices
- **Fast Performance** - Built with Vite for lightning-fast development and optimized production builds
- **SEO Optimized** - Proper meta tags and semantic HTML
- **Accessible** - ARIA labels and keyboard navigation support

## 📁 Project Structure

```
portfolio/
├── index.html              # HTML entry with SEO meta tags
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind with custom blue palette
├── postcss.config.js       # PostCSS configuration
├── public/
│   └── favicon.svg         # Custom favicon
└── src/
    ├── main.jsx            # React entry point
    ├── App.jsx             # Main app component
    ├── index.css           # Global styles + Tailwind
    ├── components/
    │   ├── layout/
    │   │   ├── Navbar.jsx  # Navigation with theme toggle
    │   │   └── Footer.jsx  # Footer with social links
    │   └── sections/
    │       ├── Hero.jsx        # Hero with name, headline, CTAs
    │       ├── About.jsx       # Professional summary
    │       ├── Skills.jsx      # Categorized skills display
    │       ├── Projects.jsx    # Project cards with links
    │       ├── Experience.jsx  # Work experience timeline
    │       ├── Education.jsx   # Education details
    │       ├── Achievements.jsx # Awards and recognition
    │       └── Contact.jsx     # Contact info and socials
    ├── data/
    │   └── content.js      # All portfolio content (easy to customize!)
    └── hooks/
        └── useTheme.js     # Theme management hook
```

## 🛠️ Quick Start

### Prerequisites
- Node.js 18+ installed

### Installation

```bash
# Navigate to project directory
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view the site.

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## ✏️ Customization

All content is centralized in `src/data/content.js`. Simply edit this file to update:

- Personal information (name, headline, summary)
- Social links (GitHub, LinkedIn, email)
- Skills (organized by category)
- Projects (title, description, tech stack, links)
- Experience (company, role, responsibilities, achievements)
- Education (degree, institution, specialization)
- Achievements (awards, hackathons, certifications)

**No need to modify component code for content changes!**

### Example: Update Your Name

```javascript
// src/data/content.js
export const personalInfo = {
  name: "Your Name",
  headline: "Your Headline",
  // ...
};
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Deploy with default settings

Or via CLI:
```bash
npm i -g vercel
vercel
```

### Netlify

1. Run `npm run build`
2. Drag and drop `dist/` folder to [Netlify](https://netlify.com)

Or connect GitHub repo for auto-deployments.

### GitHub Pages

1. Update `vite.config.js`:
```javascript
export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/',
})
```

2. Build and deploy:
```bash
npm run build
# Deploy dist/ folder to gh-pages branch
```

## 🎨 Tech Stack

- **React 18** - UI library
- **Vite 6** - Build tool
- **Tailwind CSS 3** - Utility-first CSS
- **Lucide React** - Icons
- **Inter Font** - Typography

## 📄 License

MIT License - feel free to use this template for your own portfolio!

---

Built with ❤️ by Swastik Aryan
