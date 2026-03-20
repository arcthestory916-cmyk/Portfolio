# Aashutosh Bhardwaj — Portfolio

A clean, responsive frontend developer portfolio built with **React + Vite**.

## Tech Stack
- React 18
- Vite 5
- CSS Modules (no external CSS framework)
- Google Fonts — Cormorant Garamond + DM Sans

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

---

## Customising Your Content

All personal data lives in **one file**:

```
src/data/portfolio.js
```

Edit that file to update:
- Your name, role, email, LinkedIn, GitHub links
- About Me paragraphs & stats
- Skills / Tech Stack categories
- Projects (title, description, tech, live URL, GitHub URL)

### Adding Your Photo

1. Drop your photo into the `public/` folder (e.g. `public/avatar.jpg`)
2. Open `src/components/About.jsx`
3. Replace `<span className={styles.initials}>AB</span>` with:
   ```jsx
   <img src="/avatar.jpg" alt="Aashutosh Bhardwaj" />
   ```

### Updating Your Resume Link

In `src/data/portfolio.js`, set:
```js
resumeUrl: 'https://your-resume-link.com',
```

---

## Deployment

### Vercel (recommended)
```bash
npm i -g vercel
vercel
```

### Netlify
Create a `public/_redirects` file with:
```
/*  /index.html  200
```
Then drag the `dist/` folder into Netlify.

---

## Project Structure

```
aashu-portfolio/
├── public/
│   ├── favicon.svg
│   └── avatar.jpg          ← add your photo here
├── src/
│   ├── components/
│   │   ├── Navbar.jsx / .module.css
│   │   ├── Hero.jsx   / .module.css
│   │   ├── About.jsx  / .module.css
│   │   ├── Skills.jsx / .module.css
│   │   ├── Projects.jsx / .module.css
│   │   ├── Contact.jsx / .module.css
│   │   └── Footer.jsx / .module.css
│   ├── data/
│   │   └── portfolio.js    ← edit all your content here
│   ├── hooks/
│   │   └── useScrollReveal.js
│   ├── styles/
│   │   └── global.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```"# Portfolio" 
