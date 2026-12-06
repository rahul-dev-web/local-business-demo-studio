"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import { RoamingRocket } from "@/components/roaming-rocket";
import AnyxLaunchIntro from "@/components/anyx-studio-launch-intro";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, BadgeCheck, BriefcaseBusiness, Check,
  CheckCircle2, ChevronLeft, ChevronRight, CirclePlay, Eye, Filter, Home, Images,
  Layers3, Menu, MessageCircle, Package, Play, Plus, Search, ShieldCheck, FileImage,
  ShoppingBag, Sparkles, Upload, UserRound, X, Zap
} from "lucide-react";

const BASE = "/anyx-studio";

const services = [
  { id: "posters", name: "Gaming Posters", tag: "01 / STATIC GRAPHICS", description: "Matchday, roster reveal, tournament and winner artwork with a clear visual direction.", outputs: ["Matchday posters", "Roster announcements", "Tournament key art", "Winner / MVP graphics"], fit: "Teams, tournament organisers and gaming communities", tone: "violet" },
  { id: "gfx", name: "GFX & Social Systems", tag: "02 / SOCIAL DESIGN", description: "A consistent visual system for teams, players, creators and campaign drops.", outputs: ["Social post templates", "Player cards", "Announcement graphics", "Campaign visual kits"], fit: "Esports teams, creators and social-first brands", tone: "coral" },
  { id: "vfx", name: "VFX & Motion", tag: "03 / MOTION DESIGN", description: "Energy, transitions and cinematic accents for short-form edits and highlight content.", outputs: ["Motion overlays", "Impact frames", "Transitions", "Logo animation concepts"], fit: "Editors, streamers and video-led campaigns", tone: "blue" },
  { id: "stream", name: "Stream Assets", tag: "04 / BROADCAST", description: "A coordinated on-screen identity for streams, broadcasts and live events.", outputs: ["Stream overlays", "Panels and alerts", "Starting / ending screens", "Broadcast layout concepts"], fit: "Streamers, production teams and event hosts", tone: "orange" },
  { id: "motion", name: "Motion & Video", tag: "05 / VIDEO", description: "Launch edits, reels and motion-first social content built around the brief.", outputs: ["Launch teasers", "Short-form edits", "Hype videos", "Motion social assets"], fit: "Creators, teams and campaign owners", tone: "pink" },
  { id: "identity", name: "Esports Branding", tag: "06 / IDENTITY", description: "A distinctive identity direction that can carry across team graphics and digital touchpoints.", outputs: ["Logo direction", "Color and type system", "Team identity graphics", "Usage direction"], fit: "New teams, organisations and creator brands", tone: "lime" }
] as const;

const projects = [
  { id: "neon-matchday", name: "Neon Matchday", game: "Valorant", category: "Posters", tone: "violet", label: "TOURNAMENT GRAPHICS", intro: "A high-contrast matchday concept built around electric violet, sharp type and a clear event hierarchy.", brief: "Create a tournament announcement system that makes the match-up, date and event identity readable at a glance.", direction: "A dark arena palette, luminous accents, layered geometry and a strong information grid.", deliverables: ["Matchday poster concept", "Square social crop", "Story layout direction", "Typography and color notes"] },
  { id: "velocity-jersey", name: "Velocity Identity", game: "Free Fire", category: "Branding", tone: "coral", label: "TEAM IDENTITY", intro: "A fast, energetic identity exploration for a competitive team concept.", brief: "Explore a recognisable team look that can extend from player announcements to social graphics.", direction: "Coral highlights, sharp diagonal forms and a compact identity system.", deliverables: ["Identity direction board", "Player card concept", "Social announcement layout", "Color and type notes"] },
  { id: "cyber-arena", name: "Cyber Arena", game: "BGMI", category: "Stream Assets", tone: "blue", label: "BROADCAST SYSTEM", intro: "A broadcast environment concept with cool blue lighting and modular screen framing.", brief: "Build a visual language for event screens and stream graphics that feels connected across formats.", direction: "Cyan-blue gradients, technical linework and structured information panels.", deliverables: ["Broadcast overlay concept", "Lower-third direction", "Event screen layout", "Stream panel concepts"] },
  { id: "impact-fx", name: "Impact FX", game: "Valorant", category: "VFX", tone: "orange", label: "MOTION STUDY", intro: "A motion-led visual study focused on impact, movement and energetic transitions.", brief: "Explore a visual treatment for highlight edits and short-form video moments.", direction: "Warm light trails, layered frames and punchy transitions.", deliverables: ["Motion frame concepts", "Transition direction", "Effect palette", "Social teaser layout"] },
  { id: "finals-poster", name: "Finals Poster", game: "BGMI", category: "Posters", tone: "lime", label: "EVENT KEY ART", intro: "A finals-day artwork direction using an electric-lime accent and bold editorial hierarchy.", brief: "Make a decisive final-event graphic that separates event information from decorative elements.", direction: "Lime accent, deep charcoal, oversized numbering and compact match information.", deliverables: ["Finals key-art concept", "Winner announcement layout", "Mobile poster crop", "Type scale notes"] },
  { id: "team-identity", name: "Team Identity", game: "Esports", category: "Branding", tone: "pink", label: "BRAND SYSTEM", intro: "A visual identity exploration for a modern esports team and creator network.", brief: "Create a flexible design language that can support social, broadcast and team communication.", direction: "Vibrant pink-violet palette, geometric forms and a repeatable graphic motif.", deliverables: ["Brand moodboard concept", "Social identity set", "Stream visual direction", "Color and type notes"] }
] as const;

const products = [
  { id: "neon-matchday", name: "Neon Matchday", category: "Posters", game: "Valorant", price: 499, type: "Tournament graphics", tone: "violet", description: "A high-energy matchday poster concept with a flexible event layout and social crop direction.", formats: "To be confirmed for final asset", resolution: "To be confirmed for final asset", includes: ["Editable layout concept", "High-resolution export plan", "Quick-start usage notes"] },
  { id: "velocity-jersey", name: "Velocity Jersey", category: "GFX", game: "Free Fire", price: 699, type: "Jersey design", tone: "coral", description: "An esports jersey concept with a matching roster announcement and social visual direction.", formats: "To be confirmed for final asset", resolution: "To be confirmed for final asset", includes: ["Jersey visual concept", "Roster announcement direction", "Color reference"] },
  { id: "cyber-arena", name: "Cyber Arena", category: "Packs", game: "BGMI", price: 899, type: "Background pack", tone: "blue", description: "An arena-inspired background concept for streams, match posters and competitive event visuals.", formats: "To be confirmed for final asset", resolution: "To be confirmed for final asset", includes: ["Background concept set", "Event screen direction", "Usage notes"] },
  { id: "impact-fx", name: "Impact FX", category: "VFX", game: "Valorant", price: 349, type: "Motion effects", tone: "orange", description: "A motion effects concept for highlight edits and launch-video direction.", formats: "To be confirmed for final asset", resolution: "To be confirmed for final asset", includes: ["Motion effect concepts", "Transition direction", "Preview frames"] },
  { id: "finals-poster", name: "Finals Poster", category: "Posters", game: "BGMI", price: 299, type: "Finals graphics", tone: "lime", description: "A finals-day graphic concept for tournament broadcasts, social posts and winner reveals.", formats: "To be confirmed for final asset", resolution: "To be confirmed for final asset", includes: ["Finals artwork concept", "Social crop direction", "Typography notes"] },
  { id: "team-identity", name: "Team Identity", category: "Stream Assets", game: "Esports", price: 1299, type: "Branding kit", tone: "pink", description: "A compact identity concept for teams and creators, including social and stream-ready directions.", formats: "To be confirmed for final asset", resolution: "To be confirmed for final asset", includes: ["Brand moodboard concept", "Social identity direction", "Stream visual direction"] }
] as const;

const games = ["Valorant", "BGMI", "Free Fire", "Call of Duty", "Fortnite", "Esports", "Other"];
const projectCategories = ["All Work", "Posters", "Branding", "VFX", "Stream Assets"];

function Artwork({ tone, label, name }: { tone: string; label: string; name: string }) {
  return <div className={"anyx-artwork artwork-" + tone} aria-label={name + " concept artwork"}>
    <div className="artwork-orbit artwork-orbit-one"/><div className="artwork-orbit artwork-orbit-two"/>
    <div className="artwork-shard artwork-shard-one"/><div className="artwork-shard artwork-shard-two"/>
    <span className="artwork-index">ANYX / CONCEPT STUDY</span>
    <strong>{name}</strong>
    <small>{label}</small>
    <b className="artwork-watermark">AX</b>
  </div>;
}

function SiteNavigation({ pathname, motionEnabled, onToggleMotion, showMotionToggle = true }: { pathname: string; motionEnabled: boolean; onToggleMotion: () => void; showMotionToggle?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    [BASE, "Home", Home],
    [BASE + "/services", "Services", Sparkles],
    [BASE + "/portfolio", "Work", Images],
    [BASE + "/shop", "Shop", ShoppingBag],
    [BASE + "/about", "Studio", BriefcaseBusiness]
  ] as const;
  return <>
    <header className="anyx-top-nav">
      <Link href={BASE} className="anyx-nav-brand" aria-label="ANYX Studio home"><span>ANYX</span><b>STUDIO</b><i>®</i></Link>
      <nav className="anyx-nav-links" aria-label="Main navigation">
        {links.map(([href, label]) => <Link key={href} href={href} className={pathname === href || (href !== BASE && pathname.startsWith(href + "/")) ? "is-active" : ""}>{label}</Link>)}
      </nav>
      <div className="anyx-nav-actions">
        {showMotionToggle && <button type="button" className="anyx-motion-toggle" onClick={onToggleMotion} aria-pressed={motionEnabled} title="Toggle decorative motion"><span className={motionEnabled ? "motion-dot is-on" : "motion-dot"}/>{motionEnabled ? "Motion on" : "Motion off"}</button>}
        <Link href={BASE + "/login"} className="anyx-nav-login">Workspace <ArrowUpRight size={14}/></Link>
        <Link href={BASE + "/contact"} className="anyx-nav-cta">Start a project <ArrowUpRight size={15}/></Link>
      </div>
    </header>

    <nav className="anyx-mobile-dock" aria-label="Mobile navigation">
      <Link href={BASE} className={pathname === BASE ? "is-active" : ""}><Home size={19}/><span>Home</span></Link>
      <Link href={BASE + "/portfolio"} className={pathname.startsWith(BASE + "/portfolio") ? "is-active" : ""}><Images size={19}/><span>Work</span></Link>
      <Link href={BASE + "/shop"} className={pathname.startsWith(BASE + "/shop") ? "is-active" : ""}><ShoppingBag size={19}/><span>Shop</span></Link>
      <button type="button" className={menuOpen ? "is-active" : ""} onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}><Menu size={19}/><span>More</span></button>
    </nav>
    {menuOpen && <div className="anyx-mobile-menu">
      <div className="anyx-mobile-menu-head"><b>Explore ANYX</b><button type="button" onClick={() => setMenuOpen(false)} aria-label="Close navigation"><X size={18}/></button></div>
      <div className="anyx-mobile-menu-grid">
        <Link href={BASE + "/services"} onClick={() => setMenuOpen(false)}><Sparkles size={17}/> Services</Link>
        <Link href={BASE + "/about"} onClick={() => setMenuOpen(false)}><BriefcaseBusiness size={17}/> About studio</Link>
        <Link href={BASE + "/contact"} onClick={() => setMenuOpen(false)}><MessageCircle size={17}/> Start a project</Link>
        <Link href={BASE + "/login"} onClick={() => setMenuOpen(false)}><UserRound size={17}/> Workspace login</Link>
      </div>
      {showMotionToggle && <button type="button" className="anyx-mobile-motion" onClick={onToggleMotion}><span className={motionEnabled ? "motion-dot is-on" : "motion-dot"}/>{motionEnabled ? "Turn decorative motion off" : "Turn decorative motion on"}</button>}
    </div>}
  </>;
}

function Footer() {
  return <footer className="anyx-studio-footer">
    <div className="anyx-footer-cta"><div><span>HAVE A BRIEF?</span><h2>Let&apos;s make your next<br/><em>drop unforgettable.</em></h2></div><Link href={BASE + "/contact"}>Start a project <ArrowUpRight size={17}/></Link></div>
    <div className="anyx-footer-grid">
      <div><Link className="anyx-footer-brand" href={BASE}><b>ANYX</b> STUDIO<span>®</span></Link><p>A gaming creative studio for teams, creators and competitive communities. Posters, GFX, VFX, motion and digital asset concepts — built to play loud.</p></div>
      <div><b>EXPLORE</b><Link href={BASE + "/portfolio"}>Selected work</Link><Link href={BASE + "/shop"}>Asset shop</Link><Link href={BASE + "/services"}>Services</Link><Link href={BASE + "/about"}>Studio story</Link></div>
      <div><b>CONNECT</b><Link href={BASE + "/contact"}>Start a project</Link><Link href={BASE + "/login"}>Workspace access</Link><span>Social links can be connected when official profiles are ready.</span></div>
    </div>
    <div className="anyx-footer-bottom"><span>© 2026 ANYX Studio. Front-end concept preview.</span><span>Made for the next match.</span></div>
  </footer>;
}

function PageHero({ eyebrow, title, accent, text, variant = "" }: { eyebrow: string; title: string; accent: string; text: string; variant?: string }) {
  return <section className={"anyx-page-hero " + variant}>
    <div className="anyx-editorial-container">
      <span>{eyebrow}</span><h1>{title}<br/><em>{accent}</em></h1><p>{text}</p>
    </div>
    <div className="anyx-hero-stamp">ANYX<br/>STUDIO<br/><b>01</b></div>
  </section>;
}

function ProjectCard({ project }: { project: typeof projects[number] }) {
  return <Link href={BASE + "/portfolio/" + project.id} className={"anyx-project-card " + project.tone}>
    <Artwork tone={project.tone} label={project.label} name={project.name}/>
    <div className="anyx-project-card-copy"><div><span>{project.game} · {project.category}</span><b>CONCEPT PREVIEW</b></div><h3>{project.name}</h3><p>{project.intro}</p><span className="anyx-project-card-link">Explore case study <ArrowUpRight size={15}/></span></div>
  </Link>;
}

function HomePage() {
  const reel = [
    { title: "Roster reveal", category: "GFX / SOCIAL", tone: "coral" },
    { title: "Finals key art", category: "POSTER / EVENT", tone: "lime" },
    { title: "Arena broadcast", category: "STREAM / UI", tone: "blue" },
    { title: "Impact frames", category: "VFX / MOTION", tone: "orange" }
  ];
  const [activeReel, setActiveReel] = useState(0);
  const selected = reel[activeReel];
  return <main className="anyx-home">
    <section className="anyx-ref-hero">
      <div className="anyx-ref-haze haze-one"/><div className="anyx-ref-haze haze-two"/><div className="anyx-ref-haze haze-three"/>
      <div className="anyx-ref-availability"><i/> Available for new creative briefs <span>•</span> GFX · VFX · Motion</div>
      <div className="anyx-home-hero-grid">
        <div className="anyx-ref-hero-copy">
          <span className="anyx-ref-kicker"><Sparkles size={13}/> GAMING, BUILT TO STAND OUT</span>
          <h1>MAKE YOUR<br/><em>NEXT MOVE.</em></h1>
          <p className="anyx-ref-hero-tagline">Creative systems for teams, creators and communities ready to own the frame.</p>
          <div className="anyx-ref-hero-actions"><Link href={BASE + "/contact"} className="anyx-ref-primary">Start a project <ArrowUpRight size={17}/></Link><Link href={BASE + "/portfolio"} className="anyx-ref-text-link"><Play size={15}/> Explore selected work</Link></div>
          <div className="anyx-home-capabilities"><span>GFX & POSTERS</span><i/><span>VFX & MOTION</span><i/><span>TEAM IDENTITY</span></div>
        </div>
        <div className="anyx-home-visual">
          <div className="anyx-home-visual-top"><span>THE CREATIVE FLOOR / 001</span><span>CONCEPT ART DIRECTION</span></div>
          <div className="anyx-home-visual-main"><Artwork tone="violet" label="MATCHDAY / KEY ART" name="OWN THE ARENA"/></div>
          <div className="anyx-home-floating-card float-card-one"><span>01 / MOTION</span><b>IMPACT<br/>IN EVERY FRAME</b><i/></div>
          <div className="anyx-home-floating-card float-card-two"><span>02 / IDENTITY</span><b>BUILT TO<br/>BE REMEMBERED</b></div>
          <div className="anyx-home-visual-foot"><span>DESIGN WITH INTENT</span><span>ANYX STUDIO · 2026</span></div>
        </div>
      </div>
      <span className="anyx-hero-index">CREATIVE UNIT / 001</span>
    </section>

    <section className="anyx-home-proof">
      <span>ONE CREATIVE PARTNER</span><i/><b>POSTERS</b><i/><b>GFX</b><i/><b>VFX</b><i/><b>MOTION</b><i/><b>IDENTITY</b>
    </section>

    <section className="anyx-showcase anyx-home-reel">
      <div className="anyx-showcase-head"><span>THE ANYX SHOWCASE / INTERACTIVE PREVIEW</span><h2>Ideas with<br/><em>impact.</em></h2><p>Explore a few visual directions across the studio&apos;s creative disciplines. These are concept previews, not commissioned client work.</p></div>
      <div className="anyx-reel-layout">
        <div className={"anyx-reel-stage tone-" + selected.tone}><Artwork tone={selected.tone} label={selected.category} name={selected.title.toUpperCase()}/><div className="anyx-reel-stage-badge"><CirclePlay size={17}/> CONCEPT REEL / 0{activeReel + 1}</div></div>
        <div className="anyx-reel-list">{reel.map((item, index) => <button type="button" key={item.title} className={activeReel === index ? "is-active" : ""} onClick={() => setActiveReel(index)}><span>0{index + 1}</span><div><b>{item.title}</b><small>{item.category}</small></div><ArrowUpRight size={17}/></button>)}</div>
      </div>
    </section>

    <section className="anyx-featured-work">
      <div className="anyx-section-heading"><div><span>SELECTED CONCEPTS / 2026</span><h2>Work that<br/><em>speaks first.</em></h2></div><Link href={BASE + "/portfolio"}>Explore all work <ArrowUpRight size={16}/></Link></div>
      <div className="anyx-project-grid">{projects.slice(0, 3).map(project => <ProjectCard project={project} key={project.id}/>)}</div>
    </section>

    <section className="anyx-home-services">
      <div className="anyx-section-heading"><div><span>WHAT WE CREATE</span><h2>One brief.<br/><em>Many ways to stand out.</em></h2></div><Link href={BASE + "/services"}>Explore services <ArrowUpRight size={16}/></Link></div>
      <div className="anyx-home-service-grid">{services.slice(0, 4).map((service, index) => <Link href={BASE + "/services"} key={service.id} className="anyx-home-service"><span>0{index + 1}</span><b>{service.name}</b><p>{service.description}</p><ArrowUpRight size={18}/></Link>)}</div>
    </section>

    <section className="anyx-home-cta"><span>HAVE A CREATIVE BRIEF?</span><h2>LET&apos;S BUILD<br/><em>YOUR NEXT DROP.</em></h2><Link href={BASE + "/contact"} className="anyx-ref-primary">Tell us what you&apos;re making <ArrowUpRight size={17}/></Link></section>
  </main>;
}

function ServicesPage() {
  const [active, setActive] = useState("posters");
  const selected = services.find(service => service.id === active) || services[0];
  return <main className="anyx-editorial-page">
    <PageHero eyebrow="ANYX SERVICES / CREATIVE DEPARTMENT" title="MAKE EVERY" accent="DROP COUNT." text="A focused creative partner for teams, creators and gaming brands that need more than another template." variant="service-page-hero"/>
    <section className="anyx-services-explorer">
      <div className="anyx-section-heading"><div><span>THE CREATIVE MENU</span><h2>Find your<br/><em>visual edge.</em></h2></div><p>Choose a discipline to explore the kind of work and deliverables that can be shaped around your brief.</p></div>
      <div className="anyx-service-explorer-grid">
        <div className="anyx-service-tabs" role="tablist" aria-label="Creative services">
          {services.map((service, index) => <button type="button" role="tab" aria-selected={active === service.id} className={active === service.id ? "is-active" : ""} key={service.id} onClick={() => setActive(service.id)}><span>0{index + 1}</span><b>{service.name}</b><ArrowUpRight size={17}/></button>)}
        </div>
        <article className={"anyx-service-detail tone-" + selected.tone}>
          <div className="anyx-service-detail-art"><Artwork tone={selected.tone} label={selected.tag} name={selected.name.toUpperCase()}/></div>
          <div className="anyx-service-detail-copy"><span>{selected.tag}</span><h3>{selected.name}</h3><p>{selected.description}</p><b>Typical deliverable directions</b><ul>{selected.outputs.map(output => <li key={output}><Check size={15}/>{output}</li>)}</ul><small>Good fit for: {selected.fit}.</small><Link href={BASE + "/contact"} className="anyx-ref-primary">Request this service <ArrowUpRight size={16}/></Link></div>
        </article>
      </div>
    </section>
    <section className="anyx-service-packages"><div><span>WAYS TO START</span><h2>Creative systems,<br/><em>not one-off guesswork.</em></h2><p>Packages below are planning directions, not fixed-price products. Scope, deliverables and timing are confirmed after a brief review.</p></div><div className="anyx-package-grid">
      {[["STARTER DROP","A focused single deliverable","One poster, announcement or motion asset direction."],["TEAM IDENTITY","A connected visual language","A coordinated identity and social direction for a team."],["EVENT SYSTEM","A full tournament look","A family of event, matchday and winner graphics."]].map((item, index) => <article key={item[0]}><span>0{index + 1} / {item[0]}</span><h3>{item[1]}</h3><p>{item[2]}</p><Link href={BASE + "/contact"}>Discuss this scope <ArrowUpRight size={15}/></Link></article>)}
    </div></section>
    <section className="anyx-service-end"><span>HAVE A BRIEF?</span><h2>LET&apos;S TURN IT<br/>INTO A VISUAL <em>WEAPON.</em></h2><Link href={BASE + "/contact"}>Start a project <ArrowUpRight size={17}/></Link></section>
  </main>;
}

function AboutPage() {
  return <main className="anyx-editorial-page">
    <PageHero eyebrow="ABOUT ANYX / THE STUDIO" title="CREATIVE WITH" accent="A COMPETITIVE EDGE." text="A gaming-first creative direction for teams, creators and communities who want their visuals to feel intentional, distinctive and ready for the next stage." variant="about-page-hero"/>
    <section className="anyx-about-story">
      <div className="anyx-about-story-main"><span>THE STUDIO POINT OF VIEW</span><h2>Not just another<br/><em>graphic drop.</em></h2><p>ANYX is built around the idea that strong creative work should do more than decorate a feed. It should give a team a recognisable voice, make an event easier to follow and help a community feel part of something.</p><Link href={BASE + "/contact"}>Bring us your brief <ArrowUpRight size={16}/></Link></div>
      <div className="anyx-about-story-art"><Artwork tone="pink" label="IDENTITY / CONCEPT STUDY" name="MAKE IT YOURS"/></div>
    </section>
    <section className="anyx-about-values">{[["01","ORIGINALITY","A visual direction that feels considered, not copied from the last trend."],["02","CLARITY","Strong hierarchy so the important message lands before the decoration."],["03","CONSISTENCY","A connected system that works across posts, streams and event screens."]].map(([number,title,description]) => <article key={number}><span>{number}</span><h2>{title}</h2><p>{description}</p></article>)}</section>
    <section className="anyx-about-process"><div><span>HOW A BRIEF MOVES</span><h2>From first thought<br/>to <em>final frame.</em></h2></div><div className="anyx-about-process-steps">{[["01","Listen","Understand the goal, audience, format and references."],["02","Direct","Set a visual direction, scope and deliverable plan."],["03","Create","Build the creative assets and review the work together."],["04","Deliver","Prepare the approved outputs and handover notes."]].map(([number,title,description]) => <article key={number}><b>{number}</b><div><h3>{title}</h3><p>{description}</p></div></article>)}</div></section>
    <section className="anyx-about-note"><span>THE CREATIVE FLOOR</span><h2>SMALL DETAILS.<br/><em>LOUD RESULTS.</em></h2><p>Every brief deserves a clear direction, a thoughtful process and visuals made for the moment they need to own.</p></section>
  </main>;
}

function PortfolioPage() {
  const [category, setCategory] = useState("All Work");
  const filtered = useMemo(() => category === "All Work" ? projects : projects.filter(project => project.category === category), [category]);
  return <main className="anyx-editorial-page">
    <PageHero eyebrow="ANYX WORK / SELECTED CONCEPTS" title="BUILT TO" accent="BE SEEN." text="A visual playground for posters, team identities, broadcast systems and motion directions." variant="work-page-hero"/>
    <section className="anyx-portfolio-intro"><span>THE PORTFOLIO</span><p>Explore concept explorations created to demonstrate visual directions. Replace these with approved client work and production artwork when available.</p></section>
    <section className="anyx-portfolio-gallery">
      <div className="anyx-portfolio-filter" aria-label="Filter work">{projectCategories.map(item => <button type="button" key={item} onClick={() => setCategory(item)} className={category === item ? "is-active" : ""}><Filter size={13}/>{item}</button>)}</div>
      <div className="anyx-project-grid anyx-portfolio-grid">{filtered.map(project => <ProjectCard project={project} key={project.id}/>)}</div>
      {filtered.length === 0 && <p className="catalog-empty">No concept previews in this category yet.</p>}
    </section>
    <section className="anyx-portfolio-note"><Layers3 size={22}/><div><b>Every project starts with a brief.</b><p>Explore a concept, then tell us what you want to make. Scope and final deliverables are confirmed together.</p></div><Link href={BASE + "/contact"}>Create your project <ArrowUpRight size={15}/></Link></section>
    <section className="anyx-service-end"><span>YOUR TURN</span><h2>READY FOR YOUR<br/>NEXT <em>DROP?</em></h2><Link href={BASE + "/contact"}>Start a project <ArrowUpRight size={17}/></Link></section>
  </main>;
}

function PortfolioCaseStudyPage({ slug }: { slug: string }) {
  const project = projects.find(item => item.id === slug) || projects[0];
  return <main className="anyx-case-study">
    <div className="anyx-case-breadcrumb"><Link href={BASE}>Home</Link><span>/</span><Link href={BASE + "/portfolio"}>Work</Link><span>/</span><b>{project.name}</b></div>
    <section className={"anyx-case-hero tone-" + project.tone}><div className="anyx-case-hero-copy"><span>CONCEPT CASE STUDY / {project.category.toUpperCase()}</span><h1>{project.name}<br/><em>CREATIVE DIRECTION.</em></h1><p>{project.intro}</p><b>DEMO CONCEPT / NOT CLIENT COMMISSION</b></div><div className="anyx-case-hero-art"><Artwork tone={project.tone} label={project.label} name={project.name.toUpperCase()}/></div></section>
    <section className="anyx-case-overview"><article><span>01 / THE BRIEF</span><h2>What needed<br/><em>to land.</em></h2><p>{project.brief}</p></article><article><span>02 / CREATIVE DIRECTION</span><h2>A visual idea<br/><em>with purpose.</em></h2><p>{project.direction}</p></article></section>
    <section className="anyx-case-deliverables"><div><span>03 / OUTPUT SYSTEM</span><h2>Designed to work<br/>across the <em>frame.</em></h2></div><div className="anyx-case-output-grid">{project.deliverables.map((deliverable, index) => <article key={deliverable}><span>0{index + 1}</span><b>{deliverable}</b><small>Concept direction / sample output</small></article>)}</div></section>
    <section className="anyx-case-bottom"><Link href={BASE + "/portfolio"}><ArrowLeft size={16}/> Back to selected work</Link><Link href={BASE + "/contact"}>Build a project like this <ArrowUpRight size={16}/></Link></section>
  </main>;
}

function QuickView({ product, onClose, onAdd }: { product: typeof products[number]; onClose: () => void; onAdd: () => void }) {
  return <div className="anyx-modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="anyx-quick-modal" role="dialog" aria-modal="true" aria-labelledby="quick-view-title">
      <button type="button" className="anyx-modal-close" onClick={onClose} aria-label="Close quick view"><X size={19}/></button>
      <Artwork tone={product.tone} label={product.category.toUpperCase() + " / CONCEPT"} name={product.name.toUpperCase()}/>
      <div className="anyx-quick-modal-copy"><span>DEMO LISTING / {product.category.toUpperCase()}</span><h2 id="quick-view-title">{product.name}</h2><p>{product.description}</p><b>₹{product.price.toLocaleString("en-IN")} <small>sample price</small></b><div><button type="button" onClick={onAdd}><ShoppingBag size={16}/> Add to demo bag</button><Link href={BASE + "/shop/" + product.id} onClick={onClose}>View details <ArrowUpRight size={15}/></Link></div></div>
    </section>
  </div>;
}

function ShopPage() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<string[]>([]);
  const [quickView, setQuickView] = useState<typeof products[number] | null>(null);
  const filtered = useMemo(() => products.filter(product => (category === "All" || product.category === category) && (product.name + " " + product.game + " " + product.type).toLowerCase().includes(query.toLowerCase())), [category, query]);
  const categories = ["All", "GFX", "VFX", "Posters", "Stream Assets", "Packs"];
  const addToBag = (id: string) => setCart(old => old.includes(id) ? old : [...old, id]);
  return <main className="anyx-shop-page">
    <section className="anyx-shop-hero"><div className="anyx-editorial-container"><div className="shop-kicker-row"><span>ANYX ASSET SHOP / 01</span><span>FRONT-END PREVIEW</span></div><div className="anyx-shop-title"><h1>MAKE IT<br/><em>HIT HARDER.</em></h1><p>Digital asset concepts for gaming creatives who want the feed, the lobby and the stream to feel different.</p><Link href={BASE + "/contact"} className="anyx-shop-hero-link">Need a custom asset? <ArrowUpRight size={15}/></Link></div><Artwork tone="violet" label="DIGITAL DROP / CONCEPT" name="ANYX"/></div></section>
    <section className="anyx-shop-collections"><div className="anyx-editorial-container"><div className="shop-collection-heading"><h2>Shop by drop type.</h2><span>{products.length} sample listings</span></div><div className="shop-collection-tiles"><button onClick={() => setCategory("GFX")}><b>GFX</b><span>Matchday & social</span></button><button onClick={() => setCategory("VFX")}><b>VFX</b><span>Effects & transitions</span></button><button onClick={() => setCategory("Stream Assets")}><b>OVERLAYS</b><span>Stream visual systems</span></button><button onClick={() => setCategory("Packs")}><b>PACKS</b><span>Ready-to-use bundles</span></button></div></div></section>
    <section className="anyx-shop-featured"><div className="anyx-editorial-container"><div className="anyx-shop-featured-head"><div><span>EXPLORE ANYX</span><h2>Choose your<br/>creative direction.</h2></div><a href="#asset-catalog">All assets <ArrowUpRight size={16}/></a></div><div className="anyx-featured-drop-grid">{products.slice(0, 3).map(product => <Link href={BASE + "/shop/" + product.id} className={"anyx-featured-drop " + product.tone} key={product.id}><span>{product.game} · {product.category}</span><strong>{product.name}</strong><small>View concept <ArrowUpRight size={14}/></small><i/></Link>)}</div></div></section>
    <section id="asset-catalog" className="anyx-shop-catalog"><div className="anyx-editorial-container"><div className="catalog-head"><div><span>THE ASSET LIBRARY / SAMPLE CATALOG</span><h2>Find your next drop.</h2></div><label className="shop-search"><Search size={16}/><input aria-label="Search sample assets" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search assets..."/></label></div><div className="shop-filter-row">{categories.map(item => <button key={item} onClick={() => setCategory(item)} className={category === item ? "filter-active" : ""}>{item}</button>)}</div><div className="anyx-shop-grid">{filtered.map(product => <article className="anyx-shop-card" key={product.id}><div className={"shop-cover " + product.tone}><Artwork tone={product.tone} label={product.category.toUpperCase()} name={product.name}/></div><div className="shop-card-copy"><span>{product.game} · {product.type}</span><h3>{product.name}</h3><div className="shop-card-actions"><b>₹{product.price.toLocaleString("en-IN")} <small>sample</small></b><button type="button" onClick={() => setQuickView(product)}><Eye size={14}/> Quick view</button></div><button type="button" className="shop-add-button" onClick={() => addToBag(product.id)}>{cart.includes(product.id) ? <><Check size={15}/> Added to demo bag</> : <><ShoppingBag size={15}/> Add to demo bag</>}</button></div></article>)}</div>{filtered.length === 0 && <p className="catalog-empty">No sample assets match that search. Try another title or category.</p>}</div></section>
    <section className="anyx-shop-bottom-cta"><span>NEED SOMETHING MADE FOR YOU?</span><h2>BRING US THE<br/><em>BRIEF.</em></h2><Link href={BASE + "/contact"}>Request custom work <ArrowUpRight size={17}/></Link></section>
    {cart.length > 0 && <div className="anyx-cart-toast" role="status"><ShoppingBag size={16}/>{cart.length} item{cart.length > 1 ? "s" : ""} in demo bag</div>}
    {quickView && <QuickView product={quickView} onClose={() => setQuickView(null)} onAdd={() => { addToBag(quickView.id); setQuickView(null); }}/>}
  </main>;
}

function ProductPage({ slug }: { slug: string }) {
  const product = products.find(item => item.id === slug) || products[0];
  const [active, setActive] = useState(0);
  const [added, setAdded] = useState(false);
  const [saved, setSaved] = useState(false);
  const [zoom, setZoom] = useState(false);
  const frames = ["MAIN CONCEPT", "COLOR DIRECTION", "TYPE SYSTEM", "IN USE"];
  return <main className="anyx-product-page"><div className="anyx-editorial-container">
    <div className="anyx-breadcrumb"><Link href={BASE}>HOME</Link><span>/</span><Link href={BASE + "/shop"}>SHOP</Link><span>/</span><b>{product.name.toUpperCase()}</b></div>
    <div className="anyx-product-layout">
      <div className="anyx-product-gallery"><div className={"anyx-product-stage " + product.tone}><Artwork tone={product.tone} label={frames[active]} name={active === 0 ? product.name.toUpperCase() : frames[active]}/><button className="stage-play" onClick={() => setZoom(true)} aria-label="Enlarge concept preview"><Eye size={18}/></button></div>
        <div className="anyx-preview-controls"><button aria-label="Previous preview" onClick={() => setActive((active + frames.length - 1) % frames.length)}><ChevronLeft size={18}/></button><div className="anyx-preview-thumbs">{frames.map((frame, index) => <button type="button" key={frame} onClick={() => setActive(index)} className={"preview-thumb stage-" + index + (active === index ? " active" : "")}><span>0{index + 1}</span><small>{frame}</small></button>)}</div><button aria-label="Next preview" onClick={() => setActive((active + 1) % frames.length)}><ChevronRight size={18}/></button></div><p className="preview-caption"><Eye size={13}/> Concept preview only · final files and exact specifications are confirmed per product.</p>
      </div>
      <div className="anyx-product-info"><span className="anyx-mini-label">SAMPLE LISTING / {product.category.toUpperCase()}</span><h1>{product.name}</h1><p className="product-description">{product.description}</p><div className="anyx-product-price-row"><div className="product-price">₹{product.price.toLocaleString("en-IN")}<small>sample price</small></div><span className="anyx-demo-pill">DEMO PRODUCT</span></div>
        <div className="product-actions"><button onClick={() => setAdded(!added)} className="product-add"><ShoppingBag size={17}/>{added ? "Added to demo bag" : "Add to demo bag"}</button><Link href={BASE + "/contact"} className="product-buy">Request custom version</Link><button className={"product-heart" + (saved ? " saved" : "")} onClick={() => setSaved(!saved)} aria-label={saved ? "Remove from wishlist" : "Save item"} aria-pressed={saved}>♥</button></div>
        <div className="anyx-product-specs"><div><span>FILE FORMAT</span><b>{product.formats}</b></div><div><span>RESOLUTION</span><b>{product.resolution}</b></div><div><span>LICENSE</span><b>Confirmed with final listing</b></div><div><span>DELIVERY</span><b>Not connected in this preview</b></div></div>
        <div className="product-includes"><h2>Inside this concept</h2>{product.includes.map(item => <div key={item}><Check size={15}/>{item}</div>)}</div>
        <div className="product-assurance"><ShieldCheck size={20}/><span><b>Preview, not checkout.</b><br/>This is a front-end sample listing. No payment, download or order is created.</span></div>
      </div>
    </div>
  </div>
  {zoom && <div className="anyx-modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setZoom(false); }}><section className="anyx-zoom-modal" role="dialog" aria-modal="true" aria-label="Enlarged concept preview"><button type="button" onClick={() => setZoom(false)} aria-label="Close enlarged preview"><X size={20}/></button><Artwork tone={product.tone} label={frames[active]} name={product.name.toUpperCase()}/></section></div>}
  </main>;
}

function ContactPage() {
  const [step, setStep] = useState(0);
  const [sent, setSent] = useState(false);
  const [references, setReferences] = useState<Array<{ id: string; name: string; type: string; preview?: string }>>([]);
  const [form, setForm] = useState({ name: "", email: "", service: services[0].name, game: games[0], deadline: "", budget: "Let's discuss", brief: "" });
  const update = (key: keyof typeof form, value: string) => setForm(current => ({ ...current, [key]: value }));
  const steps = ["Project basics", "Your brief", "Review"];
  async function addReferences(files: FileList | null) {
    if (!files) return;
    const previews = await Promise.all(Array.from(files).map(file => new Promise<{ id: string; name: string; type: string; preview?: string }>(resolve => {
      const id = file.name + "-" + file.lastModified + "-" + Math.random().toString(36).slice(2);
      if (file.type.startsWith("image/") && file.size <= 4 * 1024 * 1024) {
        const reader = new FileReader();
        reader.onload = () => resolve({ id, name: file.name, type: file.type, preview: typeof reader.result === "string" ? reader.result : undefined });
        reader.onerror = () => resolve({ id, name: file.name, type: file.type });
        reader.readAsDataURL(file);
      } else resolve({ id, name: file.name, type: file.type });
    })));
    setReferences(current => [...current, ...previews]);
  }
  function finish(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setSent(true); }
  return <main className="anyx-contact-page"><section className="anyx-contact-wrap">
    <div className="project-head"><div><span className="section-label">START A PROJECT / 01</span><h1>Let&apos;s make your next visual drop count.</h1><p>Share the essentials first. Add your brief and references next, then review everything before preparing the request.</p></div><div className="project-steps">{steps.map((label, index) => <span key={label} className={step === index ? "is-current" : step > index ? "is-done" : ""}><b>0{index + 1}</b>{label}</span>)}</div></div>
    <form className="project-form" onSubmit={finish}>
      {sent ? <div className="anyx-request-success"><CheckCircle2 size={34}/><span>REQUEST PREVIEW READY</span><h2>Your brief is prepared.</h2><p>No data was sent and no project was created. Connect a backend to receive real submissions.</p><button type="button" onClick={() => { setSent(false); setStep(0); }}>Edit request</button></div> : <>
        {step === 0 && <div className="anyx-form-step"><div className="anyx-form-step-heading"><span>STEP 01 / PROJECT BASICS</span><h2>What are we creating?</h2><p>Start with the best way to reach you and the creative direction you have in mind.</p></div><div className="project-form-main">
          <label>Your name<input required value={form.name} onChange={event => update("name", event.target.value)} placeholder="Your name or team name"/></label>
          <label>Email for project updates<input required type="email" value={form.email} onChange={event => update("email", event.target.value)} placeholder="you@example.com"/></label>
          <label>Creative service<select value={form.service} onChange={event => update("service", event.target.value)}>{services.map(service => <option key={service.id}>{service.name}</option>)}</select></label>
          <label>Game / community<select value={form.game} onChange={event => update("game", event.target.value)}>{games.map(game => <option key={game}>{game}</option>)}</select></label>
          <label>Target deadline<input type="date" value={form.deadline} onChange={event => update("deadline", event.target.value)}/></label>
          <label>Budget range<select value={form.budget} onChange={event => update("budget", event.target.value)}>{["Let's discuss", "Under ₹2,000", "₹2,000 – ₹5,000", "₹5,000 – ₹10,000", "₹10,000+"].map(value => <option key={value}>{value}</option>)}</select></label>
        </div></div>}
        {step === 1 && <div className="anyx-form-step"><div className="anyx-form-step-heading"><span>STEP 02 / THE BRIEF</span><h2>Give the idea some shape.</h2><p>Tell us about the audience, style, format and anything that should be included.</p></div><label className="anyx-brief-label">Project requirements<textarea required value={form.brief} onChange={event => update("brief", event.target.value)} placeholder="What are you making? Which sizes or deliverables do you need? Share references, style direction and any important dates..."/></label><div className="project-upload"><Upload size={22}/><b>Add references</b><span>Choose image, video or PDF references for this local preview.</span><input type="file" aria-label="Choose image, video or PDF references" multiple accept="image/*,video/*,.pdf" onChange={event => addReferences(event.target.files)}/>{references.length > 0 && <div className="anyx-reference-previews">{references.map(item => <div key={item.id}>{item.preview ? <Image src={item.preview} alt="" width={48} height={48} unoptimized /> : <FileImage size={18}/>}<span>{item.name}</span><button type="button" onClick={() => setReferences(current => current.filter(file => file.id !== item.id))} aria-label={"Remove " + item.name}><X size={13}/></button></div>)}</div>}</div></div>}
        {step === 2 && <div className="anyx-form-step"><div className="anyx-form-step-heading"><span>STEP 03 / REVIEW</span><h2>Check your project brief.</h2><p>Make sure the contact details and scope are correct before preparing the preview.</p></div><div className="anyx-request-summary">{[["Name",form.name],["Email",form.email],["Service",form.service],["Game / community",form.game],["Deadline",form.deadline || "Not specified"],["Budget",form.budget],["References",references.length ? references.map(file => file.name).join(", ") : "None attached"]].map(item => <div key={item[0]}><span>{item[0]}</span><b>{item[1]}</b></div>)}<div className="summary-brief"><span>Project brief</span><p>{form.brief}</p></div></div></div>}
        <div className="project-form-footer"><span>UI PREVIEW ONLY · NO SERVER SUBMISSION</span><div>{step > 0 && <button type="button" className="anyx-form-back" onClick={() => setStep(step - 1)}><ArrowLeft size={15}/> Back</button>}{step < 2 ? <button type="button" className="btn btn-primary" onClick={() => { if (step === 0 && (!form.name.trim() || !form.email.trim())) return; if (step === 1 && !form.brief.trim()) return; setStep(step + 1); }}>Continue <ArrowRight size={16}/></button> : <button type="submit" className="btn btn-primary">Prepare request <CheckCircle2 size={16}/></button>}</div></div>
      </>}
    </form>
  </section></main>;
}

function LoginPage() {
  return <main className="anyx-login-shell"><section className="anyx-login-intro"><span>ANYX STUDIO / ACCESS</span><h1>MAKE THE<br/>WORK <em>MATTER.</em></h1><p>A clear workspace for customers, studio owners and creative artists. Choose a preview role to explore the interface.</p><div><b>GFX</b><b>VFX</b><b>MOTION</b></div></section><section className="anyx-login-panel"><Link href={BASE} className="anyx-login-brand"><span>ANYX</span><b>STUDIO</b></Link><div className="anyx-login-card"><span className="anyx-login-kicker">PRIVATE WORKSPACE</span><h2>Welcome back.</h2><p>Authentication is not connected in this preview. Select a role to explore the sample dashboard screens.</p><div className="login-role-links" id="workspace-choices"><Link href={BASE + "/customer"}><UserRound size={17}/> Customer workspace <ArrowUpRight size={15}/></Link><Link href={BASE + "/artist"}><Zap size={17}/> Artist portal <ArrowUpRight size={15}/></Link><Link href={BASE + "/admin"}><ShieldCheck size={17}/> Admin dashboard <ArrowUpRight size={15}/></Link></div><small><ShieldCheck size={14}/> No account or external sign-in is required for this demo.</small></div><Link href={BASE} className="anyx-login-exit"><ArrowLeft size={15}/> Back to ANYX Studio</Link></section></main>;
}

function WorkspacePage({ mode }: { mode: "customer" | "artist" | "admin" }) {
  const [activeTab, setActiveTab] = useState(mode === "artist" ? "My tasks" : "Overview");
  const [taskState, setTaskState] = useState("Assigned");
  const [showPanel, setShowPanel] = useState(false);
  const [projectSearch, setProjectSearch] = useState("");
  const [projectFilter, setProjectFilter] = useState("All statuses");
  const [references, setReferences] = useState<Array<{ id: string; name: string; type: string; preview?: string }>>([]);
  const isAdmin = mode === "admin";
  const title = mode === "admin" ? "Studio overview" : mode === "artist" ? "My work" : "Welcome, Alex.";
  const nav = mode === "admin" ? ["Overview", "Projects", "Requests", "Clients", "Products"] : mode === "artist" ? ["My tasks", "In review", "Completed"] : ["Overview", "Projects", "Orders", "Downloads", "Wishlist"];
  const tableRows = [["Neon Matchday Pack", "Velocity Esports", "Aarav S.", "In Progress", "Dec 04"], ["Finals Poster Series", "Arena League", "Mira K.", "Review", "Dec 06"], ["Team Identity System", "Nova Collective", "Dev R.", "Assigned", "Dec 09"], ["Stream Overlay Kit", "Rift Gaming", "Aarav S.", "Completed", "Nov 25"]];
  const columnLabels = ["Project", "Client", "Artist", "Status", "Due date"];
  const visibleRows = tableRows.filter(row =>
    (projectFilter === "All statuses" || row[3] === projectFilter) &&
    row.join(" ").toLowerCase().includes(projectSearch.toLowerCase())
  );
  const status = mode === "artist" ? taskState : "In progress";

  async function addReferences(files: FileList | null) {
    if (!files) return;
    const picked = Array.from(files);
    const previews = await Promise.all(picked.map(file => new Promise<{ id: string; name: string; type: string; preview?: string }>(resolve => {
      const id = file.name + "-" + file.lastModified + "-" + Math.random().toString(36).slice(2);
      if (file.type.startsWith("image/") && file.size <= 4 * 1024 * 1024) {
        const reader = new FileReader();
        reader.onload = () => resolve({ id, name: file.name, type: file.type, preview: typeof reader.result === "string" ? reader.result : undefined });
        reader.onerror = () => resolve({ id, name: file.name, type: file.type });
        reader.readAsDataURL(file);
      } else {
        resolve({ id, name: file.name, type: file.type });
      }
    })));
    setReferences(current => [...current, ...previews]);
  }
  return <main className="anyx-workspace">
    <div className="workspace-top"><Link href={BASE} className="workspace-brand"><b>ANYX</b> STUDIO <span>{mode.toUpperCase()} PREVIEW</span></Link><div><Link href={BASE + "/contact"}>Need help?</Link><Link className="workspace-avatar" href={BASE + "/login"}>A</Link></div></div>
    <div className="workspace-layout"><aside className="workspace-sidebar"><span>WORKSPACE</span>{nav.map(item => <button type="button" key={item} className={activeTab === item ? "active" : ""} onClick={() => setActiveTab(item)}>{item}</button>)}<Link href={BASE}>← Back to studio site</Link><div className="workspace-side-note"><Sparkles size={16}/><b>ANYX CREATIVE</b><p>Good work. Loud impact.</p></div></aside>
      <section className="workspace-content"><div className="workspace-heading"><div><span>{mode.toUpperCase()} / WORKSPACE</span><h1>{title}</h1><p>{mode === "admin" ? "Manage the creative queue and keep every drop moving." : mode === "artist" ? "Your assigned briefs, deadlines and review status." : "Your orders, project requests, downloads and saved assets."}</p></div><span className="workspace-notice"><BadgeCheck size={16}/> DEMO DATA</span></div>
        <div className="workspace-tabs">{nav.map(item => <button type="button" key={item} className={activeTab === item ? "active" : ""} onClick={() => setActiveTab(item)}>{item}</button>)}</div>
        {isAdmin ? <><div className="workspace-stats">{[["24", "ACTIVE PROJECTS", "Across all teams"], ["08", "NEW REQUESTS", "Needs review"], ["06", "CREATIVE ARTISTS", "Sample roster"], ["18", "CLIENTS", "Sample workspace"]].map(([value,label,caption]) => <article key={label}><span>{label}</span><b>{value}</b><small>{caption}</small></article>)}</div><div className="workspace-section-head"><div><span>CREATIVE PIPELINE</span><h2>{activeTab === "Overview" ? "Recent projects" : activeTab}</h2></div><button type="button" onClick={() => setShowPanel(!showPanel)}><Plus size={16}/>{showPanel ? "Close preview" : "New project"}</button></div>{showPanel && <div className="workspace-preview-panel"><b>New project preview</b><p>Project creation is a UI placeholder. Client, brief, artist, permissions and deadlines need to be connected before production use.</p><button type="button" onClick={() => setShowPanel(false)}>Close</button></div>}<div className="workspace-table"><div className="workspace-table-head">{columnLabels.map(label => <span key={label}>{label.toUpperCase()}</span>)}</div><div className="workspace-table-tools"><label><Search size={15}/><input aria-label="Search projects" value={projectSearch} onChange={event => setProjectSearch(event.target.value)} placeholder="Search projects, clients or artists"/></label><select aria-label="Filter project status" value={projectFilter} onChange={event => setProjectFilter(event.target.value)}>{["All statuses","In Progress","Review","Assigned","Completed"].map(value => <option key={value}>{value}</option>)}</select></div>{visibleRows.map(row => <div className="workspace-table-row" key={row[0]}>{row.map((cell,index) => <span data-label={columnLabels[index]} key={columnLabels[index]}>{index === 3 ? <b className={"status-pill " + cell.toLowerCase().replace(" ","-")}>{cell}</b> : cell}</span>)}</div>)}{visibleRows.length === 0 && <div className="workspace-empty">No projects match those search and status filters.</div>}</div></> : mode === "artist" ? <><div className="workspace-stats artist-stats"><article><span>ASSIGNED TO YOU</span><b>04</b><small>Sample creative briefs</small></article><article><span>IN REVIEW</span><b>02</b><small>Sample review queue</small></article><article><span>COMPLETED</span><b>18</b><small>Sample task history</small></article></div><article className="artist-task-card"><div className="task-card-top"><span>PRIORITY / HIGH · SAMPLE TASK</span><b className={"status-pill " + status.toLowerCase().replace(" ","-")}>{status}</b></div><h2>Neon Matchday — Finals Poster</h2><p>Build a high-impact finals poster concept for Valorant. Use the approved violet / electric-lime direction, keep team names readable and prepare a square social export.</p><div className="task-meta"><span>CLIENT <b>Velocity Esports</b></span><span>DEADLINE <b>04 Dec 2026</b></span><span>DELIVERABLE <b>Poster + social export</b></span></div><div className="task-actions"><button type="button" onClick={() => setTaskState("In Progress")}>{taskState === "Assigned" ? "Start work" : "Continue work"}</button><button type="button" className="secondary" onClick={() => setTaskState("Submitted")}>Submit for review</button></div><label className="artist-upload-control"><Upload size={15}/> Add work files<input type="file" multiple accept="image/*,video/*,.pdf" onChange={event => addReferences(event.target.files)}/></label>{references.length > 0 && <div className="workspace-reference-list">{references.map(item => <div key={item.id}>{item.preview ? <Image src={item.preview} alt="" width={48} height={48} unoptimized /> : <FileImage size={18}/>}<span>{item.name}</span><button type="button" onClick={() => setReferences(current => current.filter(file => file.id !== item.id))} aria-label={"Remove " + item.name}><X size={14}/></button></div>)}</div>}<p className="workspace-demo-note">Actions and reference selections update this local preview only; no task or upload is submitted.</p></article></> : <><div className="workspace-stats"><article><span>PROJECT REQUESTS</span><b>03</b><small>Sample data</small></article><article><span>ORDERS</span><b>02</b><small>Sample asset orders</small></article><article><span>DOWNLOADS</span><b>08</b><small>Sample files</small></article></div><div className="workspace-section-head"><div><span>YOUR STUDIO ACTIVITY</span><h2>{activeTab === "Overview" ? "Active projects" : activeTab}</h2></div><Link href={BASE + "/contact"}>Start a project <ArrowUpRight size={15}/></Link></div><div className="customer-project-card"><div><span>REQUEST / 001 · SAMPLE</span><h2>Team Identity & Social Kit</h2><p>Esports Creative · Valorant</p></div><b className="status-pill in-progress">In Progress</b><div className="project-progress"><i/></div><div className="project-progress-meta"><span>Creative direction approved</span><b>65%</b></div></div><div className="customer-order-card"><Package size={19}/><div><b>Neon Matchday Pack</b><span>Sample digital asset · Order #ANYX-2041</span></div><Link href={BASE + "/shop/neon-matchday"}>View asset <ArrowUpRight size={14}/></Link></div><div className="workspace-timeline"><b>Project journey / sample</b><div><i className="is-done"/> Request submitted</div><div><i className="is-done"/> Creative direction</div><div><i className="is-current"/> Production preview</div><div><i/> Final delivery</div></div></>}
      </section>
    </div>
  </main>;
}

export default function AnyxStudioPreview() {
  const pathname = usePathname() || BASE;
  const parts = pathname.split("/").filter(Boolean).slice(1);
  const route = parts[0] || "home";
  const compactLayout = route === "login" || route === "customer" || route === "artist" || route === "admin";
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [introVisible, setIntroVisible] = useState(true);
  const [introRevealing, setIntroRevealing] = useState(false);
  const showIntro = route === "home" && introVisible;
  let content: React.ReactNode;
  if (route === "services") content = <ServicesPage/>;
  else if (route === "portfolio" && parts[1]) content = <PortfolioCaseStudyPage slug={parts[1]}/>;
  else if (route === "portfolio") content = <PortfolioPage/>;
  else if (route === "about") content = <AboutPage/>;
  else if (route === "shop" && parts[1]) content = <ProductPage slug={parts[1]}/>;
  else if (route === "shop") content = <ShopPage/>;
  else if (route === "contact") content = <ContactPage/>;
  else if (route === "login") content = <LoginPage/>;
  else if (route === "customer" || route === "artist" || route === "admin") content = <WorkspacePage mode={route}/>;
  else content = <HomePage/>;

  return <div className="anyx-demo"><RoamingRocket enabled={motionEnabled && route !== "home"}/>{!compactLayout && <SiteNavigation pathname={pathname} motionEnabled={motionEnabled} onToggleMotion={() => setMotionEnabled(value => !value)} showMotionToggle={route !== "home"}/>}<div className={"anyx-demo-shell" + (introRevealing ? " is-intro-revealing" : "")}>{content}{!compactLayout && <Footer/>}</div>{showIntro && <AnyxLaunchIntro onReveal={() => setIntroRevealing(true)} onComplete={() => setIntroVisible(false)}/>}</div>;
}
