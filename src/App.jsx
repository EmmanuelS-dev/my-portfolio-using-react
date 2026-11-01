import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, NavLink, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, Shield, Terminal, X, ChevronRight, Activity, Fingerprint, MoveUpRight } from 'lucide-react';
import PatternWaves from './components/PatternWaves/PatternWaves.jsx';
import ElectricLogo from './components/ElectricLogo/ElectricLogo.jsx';
import CircularCarousel from './components/CircularCarousel/CircularCarousel.jsx';

const projects = [
  { n: '01', slug: '8-bit-mini-cpu-simulator', title: '8-Bit Mini CPU Simulator', kind: 'EDUCATIONAL SOFTWARE', desc: 'A web-based teaching simulator that demonstrates the operation of a small 8-bit CPU step by step.', detail: 'An interactive teaching simulator for exploring how an 8-bit CPU operates.' },
  { n: '02', slug: 'civic-issue-reporting', title: 'Crowdsourced Civic Issue Reporting and Resolution System', kind: 'HACKATHON CONCEPT · SIH25031', desc: 'A team project concept for making civic issue reporting and resolution more structured.', detail: 'A crowdsourced concept for reporting civic issues and following their resolution.' },
  { n: '03', slug: 'industrial-approval-platform', title: 'Intelligent Industrial Approval & Compliance Platform', kind: 'HACKATHON CONCEPT · SIH26130', desc: 'A prototype concept for navigating industrial approval and compliance workflows.', detail: 'An AI-assisted concept exploring industrial approval dependencies and compliance workflows.' },
  { n: '04', slug: 'truth-table-generator', title: 'Propositional Logic Truth Table Generator', kind: 'EDUCATIONAL SOFTWARE', desc: 'A truth-table generator for evaluating propositional logic expressions.', detail: 'The project information describes a C and WebAssembly implementation. It explores expression evaluation and presenting logic results in a form that is easier to inspect.' },
  { n: '05', slug: 'oyster-alumni-portal', title: 'Rajagiri OYSTER Alumni Portal', kind: 'WEB APPLICATION', desc: 'A web application project for the Rajagiri OYSTER alumni portal.', detail: 'A web application project listed in the portfolio.' },
];

const skillItems = [
  { src: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=900&q=85&auto=format&fit=crop', alt: 'Blue server racks in a data center', title: 'Databases', subtitle: 'PostgreSQL · SQL' },
  { src: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=900&q=85&auto=format&fit=crop', alt: 'A security analyst looking at network displays', title: 'Cybersecurity', subtitle: 'Currently learning' },
  { src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=85&auto=format&fit=crop', alt: 'Circuit board and computer hardware', title: 'Systems thinking', subtitle: 'Hardware & networks' },
  { src: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900&q=85&auto=format&fit=crop', alt: 'Engineers collaborating around a laptop', title: 'Collaboration', subtitle: 'Student projects' },
  { src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900&q=85&auto=format&fit=crop', alt: 'Laptop with code open on screen', title: 'Frontend', subtitle: 'HTML · CSS · JavaScript · React' },
  { src: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900&q=85&auto=format&fit=crop', alt: 'Blue network visualization of the earth', title: 'APIs', subtitle: 'REST · Django · FastAPI' },
  { src: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=900&q=85&auto=format&fit=crop', alt: 'Code editor on a laptop display', title: 'Programming', subtitle: 'Python · C · JavaScript' },
  { src: 'https://images.unsplash.com/photo-1516321310764-8d8b6d7a2ed4?w=900&q=85&auto=format&fit=crop', alt: 'Hands typing on a keyboard', title: 'Computer architecture', subtitle: 'Learning with Logisim' },
];

const skills = ['HTML · CSS · JavaScript', 'Python · C', 'React · TypeScript', 'SQL · PostgreSQL', 'Django · Django REST Framework', 'FastAPI · REST APIs', 'Git · GitHub · Vite', 'Computer architecture · Logisim'];
const ThreeNetwork = lazy(() => import('./components/ThreeNetwork.jsx'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function RouteMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const project = pathname.startsWith('/work/')
      ? projects.find(item => `/work/${item.slug}` === pathname)
      : null;
    const page = project
      ? { title: `${project.title} | Emmanuel Sundar Raj`, description: project.desc }
      : ({
          '/': { title: 'Emmanuel Sundar Raj | Software Development Student', description: 'Integrated MCA student at Rajagiri College of Social Sciences, interested in software development, web technologies, programming, and computer systems.' },
          '/work': { title: 'Projects | Emmanuel Sundar Raj', description: 'Student and personal projects by Emmanuel Sundar Raj in web development, programming, propositional logic, and computer architecture.' },
          '/about': { title: 'About | Emmanuel Sundar Raj', description: 'About Emmanuel Sundar Raj, an Integrated MCA student at Rajagiri College of Social Sciences.' },
          '/contact': { title: 'Contact | Emmanuel Sundar Raj', description: 'Contact Emmanuel Sundar Raj about internship opportunities, project collaboration, and professional networking.' },
        })[pathname] || { title: 'Page not found | Emmanuel Sundar Raj', description: 'The requested page could not be found.' };
    document.title = page.title;
    const setMeta = (selector, attribute, value) => {
      let element = document.head.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(selector.includes('property=') ? 'property' : 'name', selector.includes('property=') ? selector.match(/property="([^"]+)/)[1] : selector.match(/name="([^"]+)/)[1]);
        document.head.appendChild(element);
      }
      element.setAttribute(attribute, value);
    };
    const canonical = `${window.location.origin}${pathname}`;
    setMeta('meta[name="description"]', 'content', page.description);
    setMeta('meta[property="og:title"]', 'content', page.title);
    setMeta('meta[property="og:description"]', 'content', page.description);
    setMeta('meta[property="og:url"]', 'content', canonical);
    let canonicalLink = document.head.querySelector('link[rel="canonical"]');
    if (!canonicalLink) { canonicalLink = document.createElement('link'); canonicalLink.rel = 'canonical'; document.head.appendChild(canonicalLink); }
    canonicalLink.href = canonical;
  }, [pathname]);
  return null;
}

function Header({ openTerminal }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return <>
    <div className="topline"><span>INTEGRATED MCA · STUDENT DEVELOPER</span><span className="topline-right">KERALA, INDIA</span></div>
    <header className="nav wrap">
      <NavLink className="brand" to="/" onClick={closeMenu} aria-label="Emmanuel S home"><span className="brand-mark"><Shield size={19}/></span><span>Emmanuel<span className="brand-dim"> S</span></span></NavLink>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        <NavLink to="/" onClick={closeMenu}>Home</NavLink><NavLink to="/work" onClick={closeMenu}>Work</NavLink><NavLink to="/about" onClick={closeMenu}>About</NavLink><NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
        <button className="nav-terminal" onClick={() => { openTerminal(); closeMenu(); }}><Terminal size={15}/> <span>Open terminal</span></button>
      </nav>
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>
  </>;
}

function Footer() { return <footer className="footer wrap"><NavLink className="brand" to="/"><span className="brand-mark"><Shield size={16}/></span><span>Emmanuel<span className="brand-dim"> S</span></span></NavLink><span>INTEGRATED MCA · RAJAGIRI COLLEGE</span><span>© {new Date().getFullYear()} EMMANUEL SUNDAR RAJ</span><a href="#top" className="back-top">BACK TO TOP ↑</a></footer>; }

function ProjectList({ limit }) {
  const list = limit ? projects.slice(0, limit) : projects;
  return <div className="project-list">{list.map(p => <article className="project-row" key={p.n}>
    <span className="project-num">{p.n}</span><div className="project-main"><span className="project-kind">{p.kind}</span><h3>{p.title}</h3><p>{p.desc}</p><p className="project-detail">{p.detail}</p></div>
    <div className="project-art" aria-hidden="true"><div className="art-grid"/><div className="art-ring ring-one"/><div className="art-ring ring-two"/><div className="art-core"><Shield size={19}/></div></div><NavLink className="project-open" to={`/work/${p.slug}`} aria-label={`Open ${p.title} details`}><ArrowUpRight size={19}/></NavLink>
  </article>)}</div>;
}

function HomePage() {
  const [focusIndex, setFocusIndex] = useState(0);
  const focusItems = ['Web Development', 'Also Exploring Cybersecurity', 'Programming with Python & C', 'Exploring Computer Architecture'];
  useEffect(() => { const timer = window.setInterval(() => setFocusIndex(index => (index + 1) % focusItems.length), 3200); return () => window.clearInterval(timer); }, []);
  return <>
    <main id="top">
      <section className="hero wrap" id="home">
        <div className="landing-waves"><PatternWaves preset="silk" pattern="line" color="#368fd0" backgroundColor="transparent" spacing={13} markSize={0.48} depth={0.62} shine={0.7} speed={0.24} scale={1.2} fade="edges" fadeSize={0.68} interactive cursorSize={72} cursorStrength={0.34}/></div>
        <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line"/> ASPIRING SOFTWARE DEVELOPER</div>
          <h1>Emmanuel<br/><span className="blue-text">Sundar Raj</span></h1>
          <p className="hero-intro">Integrated MCA student at Rajagiri College of Social Sciences. I’m learning software development by building projects in web technologies, programming, databases, and computer systems.</p>
          <div className="hero-actions"><NavLink className="button-primary" to="/work">Explore my work <ArrowDown size={16}/></NavLink><NavLink className="text-link" to="/contact">Get in touch <ArrowUpRight size={16}/></NavLink></div>
          <div className="hero-index"><span>IMCA · RAJAGIRI</span><div className="index-track"><i/></div><span>KERALA, INDIA</span></div>
        </div>
        <div className="hero-visual"><div className="scene-glow"/><div className="scene-frame"><div className="hero-electric"><ElectricLogo color="#8ed8ff" glowColor="#167fe0" scale={0.58} strands={3} bend={0.35} crackle={0.75} arcs={0.65} speed={1.4} interactive cursorIntensity={0.45}/></div><Suspense fallback={<div className="network-orbit" aria-hidden="true"/>}><ThreeNetwork/></Suspense></div><div className="scene-label"><span>COMPUTER SYSTEMS</span><span>INTERACTIVE</span></div><div className="scene-coords">LEARNING THROUGH PROJECTS <span>·</span> KERALA, INDIA</div><div className={`globe-popup popup-position-${focusIndex}`} key={focusIndex}><span className="popup-node" aria-hidden="true"/><span className="popup-copy">{focusItems[focusIndex]}</span></div></div>
      </section>
      <div className="ticker"><div className="ticker-track">{['WEB DEVELOPMENT','·','PROGRAMMING','·','DATABASES','·','COMPUTER ARCHITECTURE','·','WEB DEVELOPMENT','·','PROGRAMMING','·','DATABASES','·','COMPUTER ARCHITECTURE','·'].map((t,i)=><span key={i}>{t}</span>)}</div></div>
      <section className="section work-section wrap"><div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> PROJECTS</div><h2>Selected <span className="serif-italic">work.</span></h2></div><span className="section-note">ACADEMIC & INDEPENDENT<br/>PROJECTS</span></div><ProjectList limit={3}/><NavLink className="archive-link" to="/work">View all projects <ArrowRight size={16}/></NavLink></section>
    </main>
  </>;
}

function WorkPage() {
  return <main className="page-main work-page wrap" id="top"><div className="page-intro"><div className="eyebrow"><span className="eyebrow-line"/> PROJECTS</div><h1>Academic and<br/><span className="serif-italic">independent work.</span></h1><p>Student and personal projects in web development, programming, logic, and computer architecture.</p></div><ProjectList/><p className="work-footnote">Some project repositories may be private. Visit the <a href="https://github.com/EmmanuelS-dev" target="_blank" rel="noreferrer">GitHub profile <MoveUpRight size={14}/></a> for public work.</p></main>;
}

function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find(item => item.slug === slug);
  if (!project) return <NotFound/>;
  return <main className="page-main project-page wrap" id="top"><NavLink className="back-work" to="/work">← All projects</NavLink><div className="page-intro"><div className="eyebrow"><span className="eyebrow-line"/> {project.kind}</div><h1>{project.title}<span className="period">.</span></h1><p>{project.desc}</p></div><div className="project-case"><div className="project-art case-art"><div className="art-grid"/><div className="art-ring ring-one"/><div className="art-ring ring-two"/><div className="art-core"><Shield size={31}/></div></div><div className="case-copy"><span className="project-kind">PROJECT NOTES</span><p>{project.detail}</p><span className="project-kind">ROLE</span><p>Student developer and project contributor.</p></div></div><NavLink className="text-link next-project" to="/contact">Contact me about projects <ArrowUpRight size={16}/></NavLink></main>;
}

function AboutPage() {
  return <main className="page-main wrap" id="top"><div className="about-page-grid"><div className="page-intro"><div className="eyebrow"><span className="eyebrow-line"/> ABOUT</div><h1>Learning by<br/><span className="serif-italic">building projects.</span></h1><p>I am an Integrated MCA student at Rajagiri College of Social Sciences, interested in software development, web technologies, programming, and computer systems.</p></div><div className="about-narrative"><p>My coursework and project work have covered web development, programming, databases, REST APIs, and computer architecture. I enjoy understanding how systems work and applying what I learn in practical projects.</p><p>I am currently developing my skills in React and TypeScript, full-stack development, AI and machine learning concepts, and cybersecurity. I’m at the beginning of my professional journey and describe these as learning areas, not specialisms.</p><div className="education-card"><span className="project-kind">EDUCATION</span><h2>Integrated MCA</h2><p>Rajagiri College of Social Sciences<br/>Computer Applications · In progress</p><div className="education-result"><span>CBSE CLASS XII</span><strong>85.6%</strong></div></div></div>
      <div className="about-skills"><div className="skill-card-head"><span><Activity size={15}/> SKILLS & TOOLS</span><span>DRAG TO EXPLORE</span></div><div className="carousel-frame"><CircularCarousel items={skillItems} preset="cylinder" intro="rise" cardWidth={210} aspectRatio={0.94} gap={31} autoplay="drift" speed={8} direction="left" fadeColor="#09111b" innerShade={0.88} depthFade={0.76} cornerRadius={7} captions draggable pauseOnHover/></div><div className="skill-list">{skills.map((s,i)=><div className="skill-item" key={s}><span className="skill-index">0{i+1}</span><span>{s}</span><ChevronRight size={15}/></div>)}</div></div>
    </div></main>;
}

function ContactPage() {
  return <main className="contact-page wrap" id="top"><div className="contact-page-visual"><div className="contact-orb"><div className="contact-orb-inner"><Shield size={30}/></div></div><div className="contact-electric"><ElectricLogo color="#8ed8ff" glowColor="#167fe0" scale={0.42} strands={3} bend={0.28} crackle={0.8} arcs={0.5} speed={1} interactive={false}/></div></div><div className="eyebrow"><span className="eyebrow-line"/> CONTACT</div><h1>Let’s connect<span className="period">.</span></h1><p>For internship opportunities, project collaboration, or professional networking, contact me by email or LinkedIn.</p><div className="contact-buttons"><a className="button-primary" href="mailto:emmanuel.sundar.dev@gmail.com"><Mail size={16}/>emmanuel.sundar.dev@gmail.com <ArrowUpRight size={15}/></a><a className="social-button" href="https://www.linkedin.com/in/emmanuel-s-251294420" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19}/></a><a className="social-button" href="https://github.com/EmmanuelS-dev" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19}/></a></div></main>;
}

function NotFound() { return <main className="page-main wrap not-found"><div className="eyebrow"><span className="eyebrow-line"/> 404 · PAGE NOT FOUND</div><h1>Page not<br/>found<span className="period">.</span></h1><NavLink className="button-primary" to="/">Return home <ArrowRight size={16}/></NavLink></main>; }

function TerminalWindow({ close }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [command, setCommand] = useState('');
  const [commands, setCommands] = useState([]);
  const [commandIndex, setCommandIndex] = useState(0);
  const [history, setHistory] = useState([{ prompt: '', result: 'Emmanuel S · Portfolio terminal. Type “help” to see available commands.' }]);
  useEffect(() => { const onKey = event => { if (event.key === 'Escape') close(); }; window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey); }, [close]);
  const recallCommand = event => {
    if (event.key !== 'ArrowUp' || !commands.length) return;
    event.preventDefault();
    const next = Math.max(0, commandIndex - 1);
    setCommandIndex(next);
    setCommand(commands[next] || '');
  };
  const run = event => {
    event.preventDefault();
    const raw = command.trim();
    if (!raw) return;
    const [verb, ...rest] = raw.toLowerCase().split(/\s+/);
    const arg = rest.join(' ');
    const routes = { home: '/', work: '/work', projects: '/work', about: '/about', skills: '/about', contact: '/contact' };
    const route = routes[verb] || (verb === 'open' ? routes[arg] : undefined);
    const results = {
      help: 'help · whoami · ls · pwd · date · about · work · skills · contact · open <page> · clear · exit',
      whoami: 'Emmanuel Sundar Raj — Integrated MCA student, Rajagiri College of Social Sciences, Kerala, India.',
      ls: 'about/   work/   contact/',
      pwd: location.pathname,
      date: new Intl.DateTimeFormat(undefined, { dateStyle: 'full' }).format(new Date()),
      about: 'Integrated MCA student interested in software development, web technologies, programming, and computer systems.',
      clear: '',
      exit: 'Shell closed.'
    };
    let result = route ? `Opening ${verb === 'open' ? arg : verb}…` : (results[verb] ?? (verb === 'open' ? `Unknown page: ${arg}. Try open work, open about, or open contact.` : `Command not found: ${verb}. Type “help” for a list.`));
    if (verb === 'clear') { setHistory([]); setCommand(''); return; }
    if (verb === 'exit') { close(); return; }
    setHistory(items => [...items, { prompt: raw, result }]);
    setCommands(items => [...items, raw]);
    setCommandIndex(commands.length + 1);
    setCommand('');
    if (route) { navigate(route); close(); }
  };
  return <div className="modal-backdrop terminal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)close();}}><section className="terminal-window" role="dialog" aria-modal="true" aria-label="Interactive portfolio terminal"><div className="terminal-title"><span><i/><i/><i/></span><b><Terminal size={14}/> EMMANUEL@PORTFOLIO:~</b><button onClick={close} aria-label="Close terminal"><X size={18}/></button></div><div className="terminal-content" aria-live="polite">{history.map((item,i)=><div className="terminal-entry" key={i}>{item.prompt&&<p className="term-command"><span>visitor@portfolio <b>~</b> $</span> {item.prompt}</p>}<p className={item.prompt?'term-output':'term-muted'}>{item.result}</p></div>)}<form onSubmit={run}><span>visitor@portfolio <b>~</b> $</span><input autoFocus value={command} onChange={e=>setCommand(e.target.value)} onKeyDown={recallCommand} aria-label="Terminal command" autoComplete="off" spellCheck="false"/></form></div><div className="terminal-hint">ENTER TO RUN <span>·</span> ↑ HISTORY <span>·</span> ESC TO CLOSE</div></section></div>;
}

function Portfolio() {
  const [terminalOpen, setTerminalOpen] = useState(false);
  return <BrowserRouter><div className="site-shell"><RouteMetadata/><ScrollToTop/><Header openTerminal={()=>setTerminalOpen(true)}/><Routes><Route path="/" element={<HomePage/>}/><Route path="/work" element={<WorkPage/>}/><Route path="/work/:slug" element={<ProjectPage/>}/><Route path="/about" element={<AboutPage/>}/><Route path="/contact" element={<ContactPage/>}/><Route path="*" element={<NotFound/>}/></Routes><Footer/>{terminalOpen&&<TerminalWindow close={()=>setTerminalOpen(false)}/>}</div></BrowserRouter>;
}

export default Portfolio;
