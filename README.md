# Pranav Mehta - Portfolio Website

A minimalist portfolio website built with Next.js 14, TypeScript, and Tailwind CSS.

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
```

This will create an optimized build in the `.next` folder and export static files to the `out` folder.

### Deploying to GitHub Pages

1. Create a new repository on GitHub named `pmehta98.github.io`

2. Add your resume PDF to the `public` folder and rename it to `resume.pdf`

3. Build the project:
```bash
npm run build
```

4. The `out` folder will contain your static site. Deploy this to GitHub Pages:
```bash
# Option 1: Using gh-pages package
npm install -g gh-pages
gh-pages -d out

# Option 2: Manual deployment
# Copy all files from 'out' folder to your repo
# Commit and push to the main branch
```

5. Your site will be live at `https://pmehta98.github.io`

## Project Structure

```
portfolio-nextjs/
├── app/                  # Next.js app directory
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Homepage
│   └── globals.css      # Global styles
├── components/          # React components
│   ├── Navbar.tsx       # Navigation component
│   └── ThemeProvider.tsx # Theme provider
├── public/              # Static assets
│   └── resume.pdf       # Your resume (add this)
├── package.json         # Dependencies
├── tsconfig.json        # TypeScript config
├── tailwind.config.ts   # Tailwind config
└── next.config.js       # Next.js config
```

## Customization

### Update Content
- Edit `app/page.tsx` to update your work experience, projects, and bio
- Add your resume PDF to the `public` folder

### Change Colors
- Edit `tailwind.config.ts` to change the accent color and other theme settings

### Add More Pages
- Create new folders in the `app` directory (e.g., `app/projects/page.tsx`)

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Font**: JetBrains Mono
- **Theme**: next-themes (dark mode support)

## License

MIT License - feel free to use this template for your own portfolio!
