# Emmanuel Sundar Raj — Portfolio

A responsive portfolio for an Integrated MCA student and aspiring software developer. The site presents academic background, skills in progress, and student software projects using a deep blue theme, interactive WebGL effects, and a skills carousel.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Vite prints the local URL after the dev server starts. To create a production build, run `npm run build`; use `npm run preview` to serve that build locally.

## Deploy to Netlify

The repository includes `netlify.toml` with the Vite build command and `dist` publish directory. Netlify builds the sitemap and robots file using its production site URL. If using a custom domain, set the `SITE_URL` environment variable in Netlify to the canonical origin (for example, `https://portfolio.example.com`, without a trailing slash). Each route is emitted with its own title, description, canonical URL, and social preview metadata. The build also writes an SPA fallback for direct route visits.

After deployment, check `/sitemap.xml` and `/robots.txt` on the live domain and submit the sitemap URL to Google Search Console or Bing Webmaster Tools.

## Interactions

- The Three.js network visualization rotates gently and responds to pointer movement.
- Use the PatternWaves canvas on the landing page as an interactive backdrop; the ElectricLogo responds to pointer movement.
- Drag the CircularCarousel on the About page to browse skills.
- Open a project from the Work page to see its case-study route.
- Use **Open terminal** and type `help` for commands, page navigation, command history, and system information.
- Use the email link to start an email.
- Home, Work, About, Contact, individual project case studies, and a not-found page have dedicated routes. Route changes return to the top of the page.
- Layout and navigation adapt for narrow screens, and motion is reduced when the operating system requests reduced motion.

## Customize

Edit project entries in the `projects` array in `src/App.jsx`. Add a project there and its details page is created from its `slug`; the Home page uses the entries marked `home: true`. Project screenshots go in `public/projects/` and use root-relative paths such as `/projects/minicpu.webp`. The Certificates page uses the `certificates` array in the same file; place certificate images in `public/certificates/` and reference them as `/certificates/name.webp`.

Update `scripts/generate-seo.mjs` whenever you add a project route or another page so its sitemap and pre-rendered metadata stay in sync. Colors, responsive styles, and motion are in `src/styles.css`. The WebGL component source and styles are in `src/components`. These React Bits components were supplied for this project; `ogl` powers their rendering. Confirm repository visibility before linking individual projects. See [requirements.md](requirements.md) for the product and setup requirements.
