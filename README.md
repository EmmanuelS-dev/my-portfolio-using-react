# Emmanuel Sundar Raj — Portfolio

A responsive portfolio for an Integrated MCA student and aspiring software developer. The site presents academic background, skills in progress, and student software projects using a deep blue theme, interactive WebGL effects, and a skills carousel.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Vite prints the local URL after the dev server starts. To create a production build, run `npm run build`; use `npm run preview` to serve that build locally.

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

Edit project and skills data, contact information, and links in `src/App.jsx`. Colors, responsive styles, and motion are in `src/styles.css`. The WebGL component source and styles are in `src/components`. These React Bits components were supplied for this project; `ogl` powers their rendering. Confirm repository visibility before linking individual projects. See [requirements.md](requirements.md) for the product and setup requirements.
