# Czyra Fenix — Virtual Administrative Assistant Portfolio

A modern, responsive portfolio website built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

## ✨ Features

- 🌸 Feminine-professional design with warm cream + pink + blue-grey palette
- 🌙 Dark mode toggle (persisted via localStorage)
- 📱 Fully responsive (mobile, tablet, desktop)
- ✨ Scroll-reveal animations
- 🎯 All 6 sections: Hero, About, Services, Why Me, Experience, Contact
- 💌 Contact form with success state
- ⚡ Built with Next.js App Router

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
czyra-portfolio/
├── app/
│   ├── components/
│   │   ├── Navbar.tsx        # Sticky nav with mobile menu
│   │   └── ThemeToggle.tsx   # Dark/light mode toggle
│   ├── globals.css       # Global styles, font imports, CSS vars
│   ├── layout.tsx        # Root layout with metadata
│   └── page.tsx          # Main page (all sections)
├── tailwind.config.js    # Tailwind + color palette config
├── tsconfig.json
└── package.json
```

## 🎨 Color Palette

| Token         | Light Mode     | Dark Mode      |
|---------------|----------------|----------------|
| Background    | `#faf7f2` cream | `#1a2227` deep |
| Surface       | `#f2ede4` warm  | `#263238`      |
| Blue-grey     | `#37474f`       | `#b0bec5`      |
| Pink accent   | `#e91e8c`       | `#e91e8c`      |
| Text muted    | `#607d8b`       | `#90a4ae`      |

## 🛠️ Customization

- **Name / bio**: Edit `app/page.tsx` — search for `Czyra Fenix`
- **Services**: Update the `services` array in `app/page.tsx`
- **Experience**: Update the `timeline` array in `app/page.tsx`
- **Colors**: Modify `tailwind.config.js`
- **Fonts**: Change the Google Fonts import in `app/globals.css`

## 📦 Deployment

Deploy easily to **Vercel** (recommended):

```bash
npx vercel
```

Or push to GitHub and connect to Vercel for automatic deployments.
