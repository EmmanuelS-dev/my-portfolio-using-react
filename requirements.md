# Project requirements

## Product
- Responsive React portfolio for Emmanuel Sundar Raj, an Integrated MCA student and aspiring software developer.
- Distinctive dark navy and blue art direction with restrained motion and clear typography.
- Home page includes a live, interactive Three.js network visualization.
- Navigation, project detail pages, an interactive command terminal, email and social links, and responsive mobile menu.
- Pages for projects, education and background, skills, certificates, and contact.
- Support reduced-motion preferences and provide accessible labels for icon-only controls.
- Provide canonical page metadata, Open Graph previews, robots.txt, an XML sitemap, and Netlify SPA route handling.

## Technology
- React 18 and Vite for the application and development server.
- `@vitejs/plugin-react` for Vite's React JSX transform and Fast Refresh integration.
- `ogl` for the React Bits PatternWaves and ElectricLogo WebGL effects.
- Three.js for the animated network scene on the landing page.
- `react-router-dom` for Home, Work, About, Contact, project-detail, and not-found routes.
- CircularCarousel for the interactive skills presentation.
- Lucide React for interface icons.
- CSS for responsive layout, animation, and visual styling.

### npm dependencies
- Runtime: `react`, `react-dom`, `react-router-dom`, `three`, `ogl`, and `lucide-react`.
- Development: `vite` and `@vitejs/plugin-react`.
- Vite's React plugin is enabled in `vite.config.js`.

## Setup
- Node.js 18 or newer and npm.
- Run `npm install`, then `npm run dev` to start the local development server.
- Run `npm run build` to create a production build.
- On Netlify, set `SITE_URL` to the canonical custom domain when one is configured; otherwise the build uses Netlify's production `URL`.

## Content accuracy
- Preserve student-level wording and distinguish skills being learned from established expertise.
- Link only to public repositories and approved project material.
- Keep project dates, deployment links, participation status, and individual contributions limited to verified information.
