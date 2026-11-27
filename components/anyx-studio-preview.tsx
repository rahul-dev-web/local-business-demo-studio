"use client";

import { useMemo, useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import {
  ArrowRight, ArrowUpRight, BadgeCheck, BriefcaseBusiness, Check, CheckCircle2,
  ChevronLeft, ChevronRight, Download, Home, Images, LogIn, MessageCircle,
  Package, Play, Plus, Search, ShieldCheck, ShoppingBag, Sparkles, Star,
  Upload, UserRound, Users, X, Zap
} from "lucide-react";

const BASE = "/anyx-studio";
const services = [
  ["Gaming Posters", "High-impact matchday, roster reveal and tournament poster systems."],
  ["GFX", "Scroll-stopping graphics for teams, players, creators and campaigns."],
  ["VFX", "Energy, particles, transitions and cinematic visual effects."],
  ["Stream Assets", "Overlays, alerts, panels and complete broadcast packages."],
  ["Motion & Video", "Launch videos, reels, edits and motion-first social content."],
  ["Esports Creative", "Brand identities and visual systems made for competitive teams."]
] as const;
const portfolio = [
  ["Neon Matchday", "Valorant • Tournament Graphics", "violet"],
  ["Velocity Jersey", "Free Fire • Jersey Design", "coral"],
  ["Cyber Arena", "BGMI • Backgrounds", "blue"],
  ["Impact FX", "Valorant • VFX", "orange"],
  ["Finals Poster", "BGMI • GFX", "lime"],
  ["Team Identity", "Esports • Branding", "pink"]
] as const;
const games = ["Valorant", "BGMI", "Free Fire", "Call of Duty", "Fortnite", "Esports"];
const products = [
  { id: "neon-matchday", name: "Neon Matchday", category: "Posters", game: "Valorant", price: 499, type: "Tournament graphics", tone: "violet", description: "A high-energy matchday poster set with editable layouts, social exports and a complete team announcement system." },
  { id: "velocity-jersey", name: "Velocity Jersey", category: "GFX", game: "Free Fire", price: 699, type: "Jersey design", tone: "coral", description: "A sharp esports jersey concept with a matching roster announcement and social media visual kit." },
  { id: "cyber-arena", name: "Cyber Arena", category: "Packs", game: "BGMI", price: 899, type: "Background pack", tone: "blue", description: "A coordinated set of arena-inspired backgrounds for streams, match posters and competitive events." },
  { id: "impact-fx", name: "Impact FX", category: "VFX", game: "Valorant", price: 349, type: "Motion effects", tone: "orange", description: "Punchy visual effects and motion overlays designed for highlight edits and launch videos." },
  { id: "finals-poster", name: "Finals Poster", category: "Posters", game: "BGMI", price: 299, type: "Finals graphics", tone: "lime", description: "A bold finals-day graphic system for tournament broadcasts, social posts and winner reveals." },
  { id: "team-identity", name: "Team Identity", category: "Stream Assets", game: "Esports", price: 1299, type: "Branding kit", tone: "pink", description: "A compact visual identity kit for teams and creators, including social and stream-ready assets." }
];

function StudioLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return <a href={href} className={className}>{children}</a>;
}

function Dock({ pathname }: { pathname: string }) {
  const links = [
    [BASE, "Home", Home],
    [BASE + "/services", "Services", Sparkles],
    [BASE + "/portfolio", "Work", Images],
    [BASE + "/shop", "Shop", ShoppingBag],
    [BASE + "/about", "About", BriefcaseBusiness]
  ] as const;
  return <nav className="anyx-bottom-dock" aria-label="ANYX Studio navigation">
    <div className="anyx-dock-links">
      {links.map(([href, label, Icon]) => <a key={href} href={href} title={label} aria-label={label} className={pathname === href || (href !== BASE && pathname.startsWith(href + "/")) ? "is-active" : ""}><Icon size={18}/><span>{label}</span></a>)}
    </div>
    <a className="anyx-dock-support" href={BASE + "/contact"}><MessageCircle size={18}/><span>WhatsApp support</span></a>
  </nav>;
}

function Footer() {
  return <footer className="anyx-studio-footer">
    <div className="anyx-footer-grid">
      <div><a className="anyx-footer-brand" href={BASE}><b>ANYX</b> STUDIO<span>®</span></a><p>A gaming creative studio for teams, creators and competitive communities. Posters, GFX, VFX, motion and digital assets — built to play loud.</p></div>
      <div><b>EXPLORE</b><a href={BASE + "/portfolio"}>Selected work</a><a href={BASE + "/shop"}>Asset shop</a><a href={BASE + "/services"}>Services</a></div>
      <div><b>CONNECT</b><a href={BASE + "/contact"}>Start a project</a><a href={BASE + "/login"}>Workspace access</a><span>Instagram · Discord · YouTube</span></div>
    </div>
    <div className="anyx-footer-bottom"><span>© 2026 ANYX Studio. UI preview.</span><span>Designed for the next match.</span></div>
  </footer>;
}

function HomePage() {
  const gallery = [
    ["Valorant", "Roster Reveal", "GFX"], ["BGMI", "Finals Poster", "POSTER"], ["Free Fire", "Velocity Edit", "MOTION"],
    ["Esports", "Team Identity", "BRANDING"], ["Stream", "Neon Overlay", "STREAM"], ["VFX", "Impact Frames", "VFX"]
  ];
  const rows = [gallery, [...gallery].reverse(), [...gallery.slice(2), ...gallery.slice(0, 2)]];
  return <main className="anyx-reference-home">
    <section className="anyx-ref-hero">
      <div className="anyx-ref-haze haze-one"/><div className="anyx-ref-haze haze-two"/><div className="anyx-ref-haze haze-three"/>
      <div className="anyx-ref-availability"><i/> Available for new drops <span>•</span> GFX · VFX · Motion</div>
      <div className="anyx-ref-hero-copy">
        <span className="anyx-ref-kicker"><Sparkles size={13}/> Built for the next match</span>
        <h1>ANYX <span>STUDIO</span></h1>
        <p className="anyx-ref-hero-tagline">Your game. Our creative.</p>
        <div className="anyx-ref-hero-actions"><a href={BASE + "/contact"} className="anyx-ref-primary">Start a project <ArrowUpRight size={17}/></a><a href={BASE + "/login"} className="anyx-ref-text-link"><LogIn size={16}/> Customer login</a></div>
      </div>
      <nav className="anyx-ref-dock" aria-label="Quick navigation"><a href={BASE + "/services"}>Services</a><a href={BASE + "/portfolio"}>Work</a><a href={BASE + "/shop"}>Shop</a><a href={BASE + "/about"}>About</a><a href={BASE + "/contact"} className="dock-cta">Let's talk <ArrowUpRight size={15}/></a></nav>
      <span className="anyx-hero-index">CREATIVE UNIT / 001</span>
    </section>

    <section className="anyx-showcase" aria-label="Recent ANYX work">
      <div className="anyx-showcase-head"><span>RECENT WORK / SELECTED DROPS</span><h2>Built to stop<br/><em>the scroll.</em></h2><p>GFX, VFX, posters and motion work from the ANYX creative floor.</p></div>
      <div className="anyx-showcase-rows">{rows.map((row, rowIndex) => <div key={rowIndex} className={"anyx-showcase-row row-" + rowIndex}><div className="anyx-showcase-track">{[...row, ...row].map(([game, title, type], index) => <a href={BASE + "/portfolio"} className={"anyx-showcase-card card-" + ((index + rowIndex) % 6)} key={rowIndex + "-" + index}><span>{type}</span><strong>{title}</strong><small>{game} · ANYX Studio</small><i/></a>)}</div></div>)}</div>
    </section>
    <section className="anyx-showcase-actions"><p>Want instant packs or a custom creative direction?</p><div><a href={BASE + "/shop"} className="anyx-ref-primary">Visit store <ArrowUpRight size={17}/></a><a href={BASE + "/contact"} className="anyx-showcase-order">Customized work order <ArrowRight size={17}/></a></div></section>
    <section className="anyx-ref-games"><span>BUILT FOR</span>{games.map(game => <b key={game}>{game}</b>)}</section>
  </main>;
}

function PageHero({ eyebrow, title, accent, text, variant = "" }: { eyebrow: string; title: string; accent: string; text: string; variant?: string }) {
  return <section className={"anyx-page-hero " + variant}><div className="anyx-editorial-container"><span>{eyebrow}</span><h1>{title}<br/><em>{accent}</em></h1><p>{text}</p></div><div className="anyx-hero-stamp">ANYX<br/>STUDIO<br/><b>01</b></div></section>;
}

function ServicesPage() {
  return <main className="anyx-editorial-page">
    <PageHero eyebrow="ANYX SERVICES / CREATIVE DEPARTMENT" title="MAKE EVERY" accent="DROP COUNT." text="Built for teams, creators and gaming brands that need more than another template." variant="service-page-hero"/>
    <section className="anyx-services-list">{services.map(([name, description], i) => <article key={name}><div className="service-list-number">0{i + 1}</div><div><h2>{name}</h2><p>{description}</p></div><div className="service-list-meta"><span><Check size={15}/> Custom creative direction</span><span><Check size={15}/> Fast review workflow</span><span><Check size={15}/> Ready to publish</span></div><a href={BASE + "/contact"} className="service-list-action">Explore <ArrowUpRight size={19}/></a></article>)}</section>
    <section className="anyx-service-end"><span>HAVE A BRIEF?</span><h2>WE'LL TURN IT<br/>INTO A VISUAL <em>WEAPON.</em></h2><a href={BASE + "/contact"}>Start a project <ArrowUpRight size={17}/></a></section>
  </main>;
}

function PortfolioPage() {
  return <main className="anyx-editorial-page">
    <PageHero eyebrow="ANYX WORK / SELECTED DROPS" title="BUILT TO" accent="BE SEEN." text="Every frame is made for a scroll stop, a stream reveal or a win screen." variant="work-page-hero"/>
    <section className="anyx-portfolio-wall">{portfolio.map(([name, category, tone], i) => <article className={"portfolio-wall-item wall-" + i + " " + tone} key={name}><div className="wall-backword">ANYX</div><span>{category}</span><h2>{name}</h2><a href={BASE + "/contact"}>Create something like this <ArrowUpRight size={16}/></a><i className="wall-orbit"/></article>)}</section>
    <section className="anyx-service-end"><span>YOUR TURN</span><h2>READY FOR YOUR<br/>NEXT <em>DROP?</em></h2><a href={BASE + "/contact"}>Start a project <ArrowUpRight size={17}/></a></section>
  </main>;
}

function AboutPage() {
  return <main className="anyx-editorial-page">
    <PageHero eyebrow="ABOUT ANYX / EST. 2026" title="WE MAKE GAMING" accent="LOOK LOUD." text="ANYX Studio is a creative unit for teams, creators and communities that want their work to feel built for the main stage." variant="about-page-hero"/>
    <section className="anyx-about-grid"><div className="about-big-copy">NOT JUST<br/>ANOTHER<br/><em>DESIGNER.</em></div><div className="about-copy"><span>THE STUDIO MINDSET</span><p>We take an idea, a deadline and a reference — and turn it into visuals made for feeds, lobbies, streams and launch days.</p><a href={BASE + "/contact"}>Work with ANYX <ArrowUpRight size={16}/></a></div><div className="about-stat"><b>01</b><span>ONE STUDIO<br/>MANY DIRECTIONS</span></div></section>
    <section className="anyx-about-values">{[["01", "OUR MISSION", "Make gaming brands impossible to scroll past."], ["02", "HOW WE WORK", "Request → direction → production → review → delivery."], ["03", "BUILT FOR", "Teams, creators, orgs, tournaments and launches."]].map(([n, title, text]) => <article key={n}><span>{n}</span><h2>{title}</h2><p>{text}</p></article>)}</section>
    <section className="anyx-about-note"><span>THE CREATIVE FLOOR</span><h2>SMALL DETAILS.<br/><em>LOUD RESULTS.</em></h2><p>One brief, one clear creative direction, and visuals that feel like they belong on the main stage.</p></section>
  </main>;
}

function ShopPage() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<string[]>([]);
  const filtered = useMemo(() => products.filter(p => (category === "All" || p.category === category) && (p.name + " " + p.game + " " + p.type).toLowerCase().includes(query.toLowerCase())), [category, query]);
  const categories = ["All", "GFX", "VFX", "Posters", "Stream Assets", "Packs"];
  return <main className="anyx-shop-page">
    <section className="anyx-shop-hero"><div className="anyx-editorial-container"><div className="shop-kicker-row"><span>ANYX ASSET SHOP / 01</span><span>INSTANT DIGITAL DELIVERY</span></div><div className="anyx-shop-title"><h1>MAKE IT<br/><em>HIT HARDER.</em></h1><p>Premium assets for gaming creatives who want the feed, the lobby and the stream to look different.</p></div><div className="shop-hero-art"><div className="shop-orb"/><span>DROP<br/>SYSTEM</span><b>ANYX</b><i>GFX • VFX • POSTERS • STREAM</i></div><div className="shop-cart-count"><ShoppingBag size={16}/> {cart.length} IN YOUR BAG</div></div></section>
    <section className="anyx-shop-collections"><div className="anyx-editorial-container"><div className="shop-collection-heading"><h2>Shop by drop type.</h2><a href={BASE + "/contact"}>Need custom work? <ArrowUpRight size={15}/></a></div><div className="shop-collection-tiles"><button onClick={() => setCategory("GFX")}><b>GFX</b><span>Matchday & social</span></button><button onClick={() => setCategory("VFX")}><b>VFX</b><span>Effects & transitions</span></button><button onClick={() => setCategory("Stream Assets")}><b>OVERLAYS</b><span>Stream visual systems</span></button><button onClick={() => setCategory("Packs")}><b>PACKS</b><span>Ready-to-use bundles</span></button></div></div></section>
    <section className="anyx-shop-featured"><div className="anyx-editorial-container"><div className="anyx-shop-featured-head"><div><span>EXPLORE ANYX</span><h2>Choose your<br/>creative weapon.</h2></div><a href="#asset-catalog">All assets <ArrowUpRight size={16}/></a></div><div className="anyx-featured-drop-grid">{products.slice(0, 6).map(p => <a href={BASE + "/shop/" + p.id} className={"anyx-featured-drop " + p.tone} key={p.id}><span>{p.game} · {p.category}</span><strong>{p.name}</strong><small>View collection <ArrowUpRight size={14}/></small><i/></a>)}</div></div></section>
    <section id="asset-catalog" className="anyx-shop-catalog"><div className="anyx-editorial-container"><div className="catalog-head"><div><span>THE ASSET LIBRARY</span><h2>Find your next drop.</h2></div><label className="shop-search"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search assets..."/></label></div><div className="shop-filter-row">{categories.map(c => <button key={c} onClick={() => setCategory(c)} className={category === c ? "filter-active" : ""}>{c}</button>)}</div><div className="anyx-shop-grid">{filtered.map(p => <article className="anyx-shop-card" key={p.id}><a href={BASE + "/shop/" + p.id} className={"shop-cover " + p.tone}><span>{p.category}</span><b>{p.name}</b><i>ANYX / 0{products.indexOf(p) + 1}</i></a><div className="shop-card-copy"><span>{p.game} · {p.type}</span><h3>{p.name}</h3><div><b>₹{p.price.toLocaleString("en-IN")}</b><button onClick={() => setCart(old => old.includes(p.id) ? old : [...old, p.id])}>{cart.includes(p.id) ? "Added ✓" : "Add to bag"}</button></div></div></article>)}</div>{filtered.length === 0 && <p className="catalog-empty">No assets match that search. Try another title or category.</p>}</div></section>
    <section className="anyx-shop-bottom-cta"><span>NEED SOMETHING MADE FOR YOU?</span><h2>BRING US THE<br/><em>BRIEF.</em></h2><a href={BASE + "/contact"}>Request custom work <ArrowUpRight size={17}/></a></section>
  </main>;
}

function ProductPage({ slug }: { slug: string }) {
  const product = products.find(p => p.id === slug) || products[0];
  const [active, setActive] = useState(0);
  const [added, setAdded] = useState(false);
  const [saved, setSaved] = useState(false);
  const frames = ["MAIN COVER", "COLOR SYSTEM", "TYPE KIT", "MOTION FRAME"];
  return <main className="anyx-product-page"><div className="anyx-editorial-container"><div className="anyx-breadcrumb"><a href={BASE + "/shop"}>SHOP</a> / {product.category.toUpperCase()} / <b>{product.name.toUpperCase()}</b></div><div className="anyx-product-layout"><div><div className={"anyx-product-stage stage-" + active + " " + product.tone}><div className="stage-graphic"><i/><i/><i/></div><span>{product.category.toUpperCase()} / ANYX DROP</span><strong>{active === 0 ? product.name : frames[active]}</strong><small>01 — ANYX STUDIO</small><button className="stage-play" onClick={() => setActive((active + 1) % frames.length)} aria-label="Next preview"><Play size={17} fill="currentColor"/></button></div><div className="anyx-preview-controls"><button aria-label="Previous preview" onClick={() => setActive((active + frames.length - 1) % frames.length)}><ChevronLeft size={18}/></button><div className="anyx-preview-thumbs">{frames.map((f, i) => <button key={f} onClick={() => setActive(i)} className={"preview-thumb stage-" + i + (active === i ? " active" : "")}><span>0{i + 1}</span></button>)}</div><button aria-label="Next preview" onClick={() => setActive((active + 1) % frames.length)}><ChevronRight size={18}/></button></div><p className="preview-caption"><Play size={13} fill="currentColor"/> {frames[active]} — select a frame to preview</p></div><div className="anyx-product-info"><span className="anyx-mini-label">ANYX DIGITAL ASSET / {product.category.toUpperCase()}</span><h1>{product.name}</h1><div className="product-rating"><Star size={15} fill="currentColor"/> <b>4.9</b> <span>24 community reviews</span></div><p className="product-description">{product.description}</p><div className="product-price">₹{product.price.toLocaleString("en-IN")}</div><div className="product-actions"><button onClick={() => setAdded(!added)} className="product-add"><ShoppingBag size={17}/>{added ? "Added to bag" : "Add to bag"}</button><a href={BASE + "/contact"} className="product-buy">Request purchase</a><button className={"product-heart" + (saved ? " saved" : "")} onClick={() => setSaved(!saved)} aria-label="Save item">♥</button></div><div className="product-assurance"><ShieldCheck size={20}/><span><b>Digital asset preview</b><br/>Final file delivery and checkout are not connected in this UI demo.</span></div><div className="product-includes"><h2>Inside this drop</h2><div>Editable creative asset files</div><div>High-resolution export files</div><div>Quick-start usage guide</div></div><div className="review-box"><div><b>Community reviews</b><p>“Easy to use and looks insane on stream.”</p></div><div className="review-score">4.9 <Star size={14} fill="currentColor"/></div></div></div></div></div></main>;
}

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [service, setService] = useState(services[0][0]);
  const [game, setGame] = useState(games[0]);
  const [files, setFiles] = useState<string[]>([]);
  function submit(e: FormEvent<HTMLFormElement>) { e.preventDefault(); setSent(true); }
  return <main className="anyx-contact-page"><section className="anyx-contact-wrap"><div className="project-head"><div><span className="section-label">START A PROJECT / 01</span><h1>Let's create your next visual drop.</h1><p>Share your requirement, deadline and references. The ANYX team will review it before it moves into production.</p></div><div className="project-steps"><span className="is-current">01 Request</span><span>02 Review</span><span>03 Production</span><span>04 Delivery</span></div></div><form className="project-form" onSubmit={submit}><div className="project-form-main"><label>Your name<input required value={name} onChange={e => setName(e.target.value)} placeholder="Your name or team name"/></label><label>Email for project updates<input type="email" placeholder="you@example.com"/></label><label>What do you need?<select value={service} onChange={e => setService(e.target.value)}>{services.map(([s]) => <option key={s}>{s}</option>)}</select></label><label>Game / community<select value={game} onChange={e => setGame(e.target.value)}>{games.map(g => <option key={g}>{g}</option>)}</select></label><label>Deadline<input type="date"/></label><label className="project-details">Requirements<textarea required placeholder="Tell us about your project, preferred style, deliverables and deadline..."/></label></div><label className="project-upload"><Upload size={23}/><b>Add references</b><span>Images, video or PDF references can be selected for this local preview.</span><input type="file" multiple accept="image/*,video/*,.pdf" onChange={e => setFiles(Array.from(e.target.files || []).map(f => f.name))}/>{files.length > 0 && <small>{files.join(" · ")}</small>}</label><div className="project-form-footer"><div>{sent ? <span className="form-success"><CheckCircle2 size={17}/> Demo request prepared. No data was sent to a server.</span> : <span>UI preview only — submission is not connected.</span>}</div><button type="submit" className="btn btn-primary">{sent ? "Request prepared" : "Preview project request"} <ArrowRight size={17}/></button></div></form></section></main>;
}

function LoginPage() {
  return <main className="anyx-login-shell"><div className="anyx-login-grid"/><section className="anyx-login-intro"><span>ANYX STUDIO / ACCESS</span><h1>MAKE<br/>THE WORK<br/><em>MATTER.</em></h1><p>One secure place for customers, studio owners, admins and creative workers.</p><div><b>GFX</b><b>VFX</b><b>MOTION</b></div></section><section className="anyx-login-panel"><a href={BASE} className="anyx-login-brand"><span>ANYX</span><b>STUDIO</b></a><div className="anyx-login-card"><span className="anyx-login-kicker">PRIVATE WORKSPACE</span><h2>Welcome back.</h2><p>Explore the role-based workspace screens. Authentication is intentionally disabled in this front-end preview.</p><button className="login-preview-button" onClick={() => document.getElementById("workspace-choices")?.scrollIntoView({ behavior: "smooth" })}><LogIn size={17}/> Preview workspace</button><small><ShieldCheck size={14}/> No account or external sign-in is required for this demo.</small></div><div className="login-role-links" id="workspace-choices"><a href={BASE + "/customer"}><UserRound size={16}/> Customer workspace <ArrowUpRight size={14}/></a><a href={BASE + "/artist"}><Zap size={16}/> Artist portal <ArrowUpRight size={14}/></a><a href={BASE + "/admin"}><ShieldCheck size={16}/> Admin dashboard <ArrowUpRight size={14}/></a></div><a href={BASE} className="anyx-login-exit">← Back to ANYX Studio</a></section></main>;
}

function WorkspacePage({ mode }: { mode: "customer" | "artist" | "admin" }) {
  const [activeTab, setActiveTab] = useState("Overview");
  const [taskState, setTaskState] = useState("Assigned");
  const [showPanel, setShowPanel] = useState(false);
  const isAdmin = mode === "admin";
  const title = mode === "admin" ? "Studio overview" : mode === "artist" ? "My work" : "Welcome, Alex.";
  const nav = mode === "admin" ? ["Overview", "Projects", "Requests", "Clients", "Products"] : mode === "artist" ? ["My tasks", "In review", "Completed"] : ["Overview", "Projects", "Orders", "Downloads", "Wishlist"];
  const status = mode === "artist" ? taskState : "In progress";
  return <main className="anyx-workspace"><div className="workspace-top"><a href={BASE} className="workspace-brand"><b>ANYX</b> STUDIO <span>{mode.toUpperCase()} PREVIEW</span></a><div><a href={BASE + "/contact"}>Need help?</a><a className="workspace-avatar" href={BASE + "/login"}>A</a></div></div><div className="workspace-layout"><aside className="workspace-sidebar"><span>WORKSPACE</span>{nav.map(n => <button key={n} className={activeTab === n ? "active" : ""} onClick={() => setActiveTab(n)}>{n}</button>)}<a href={BASE}>← Back to studio site</a><div className="workspace-side-note"><Sparkles size={16}/><b>ANYX CREATIVE</b><p>Good work. Loud impact.</p></div></aside><section className="workspace-content"><div className="workspace-heading"><div><span>{mode.toUpperCase()} / WORKSPACE</span><h1>{title}</h1><p>{mode === "admin" ? "Manage the creative queue and keep every drop moving." : mode === "artist" ? "Your assigned briefs, deadlines and review status." : "Your orders, project requests, downloads and saved assets."}</p></div><button className="workspace-notice"><BadgeCheck size={16}/> Demo data</button></div><div className="workspace-tabs">{nav.map(n => <button key={n} className={activeTab === n ? "active" : ""} onClick={() => setActiveTab(n)}>{n}</button>)}</div>{isAdmin ? <><div className="workspace-stats">{[["24", "ACTIVE PROJECTS", "Across all teams"], ["08", "NEW REQUESTS", "Needs review"], ["06", "CREATIVE ARTISTS", "On the roster"], ["18", "CLIENTS", "Studio network"]].map(([v, l, s]) => <article key={l}><span>{l}</span><b>{v}</b><small>{s}</small></article>)}</div><div className="workspace-section-head"><div><span>CREATIVE PIPELINE</span><h2>Recent projects</h2></div><button onClick={() => setShowPanel(!showPanel)}><Plus size={16}/> {showPanel ? "Close preview" : "New project"}</button></div>{showPanel && <div className="workspace-preview-panel"><b>New project preview</b><p>Project form UI placeholder — client, brief, artist and deadline fields will be connected during implementation.</p><button onClick={() => setShowPanel(false)}>Close</button></div>}<div className="workspace-table"><div className="workspace-table-head"><span>PROJECT</span><span>CLIENT</span><span>ARTIST</span><span>STATUS</span><span>DUE DATE</span></div>{[["Neon Matchday Pack", "Velocity Esports", "Aarav S.", "In Progress", "Dec 04"], ["Finals Poster Series", "Arena League", "Mira K.", "Review", "Dec 06"], ["Team Identity System", "Nova Collective", "Dev R.", "Assigned", "Dec 09"], ["Stream Overlay Kit", "Rift Gaming", "Aarav S.", "Completed", "Nov 25"]].map(r => <div className="workspace-table-row" key={r[0]}>{r.map((cell, i) => <span key={i}>{i === 3 ? <b className={"status-pill " + cell.toLowerCase().replace(" ", "-")}>{cell}</b> : cell}</span>)}</div>)}</div></> : mode === "artist" ? <><div className="workspace-stats artist-stats"><article><span>ASSIGNED TO YOU</span><b>04</b><small>Active creative briefs</small></article><article><span>IN REVIEW</span><b>02</b><small>Awaiting studio feedback</small></article><article><span>COMPLETED</span><b>18</b><small>Delivered creative tasks</small></article></div><article className="artist-task-card"><div className="task-card-top"><span>PRIORITY / HIGH</span><b className={"status-pill " + status.toLowerCase().replace(" ", "-")}>{status}</b></div><h2>Neon Matchday — Finals Poster</h2><p>Build a high-impact finals poster for Valorant. Use the approved violet / electric-lime direction, keep team names readable and prepare a square social export.</p><div className="task-meta"><span>CLIENT <b>Velocity Esports</b></span><span>DEADLINE <b>04 Dec 2026</b></span><span>DELIVERABLE <b>Poster + social export</b></span></div><div className="task-actions"><button onClick={() => setTaskState("In Progress")}>{taskState === "Assigned" ? "Start work" : "Continue work"}</button><button className="secondary" onClick={() => setTaskState("Submitted")}>Submit for review</button></div></article></> : <><div className="workspace-stats"><article><span>PROJECT REQUESTS</span><b>03</b><small>1 needs attention</small></article><article><span>ORDERS</span><b>02</b><small>Recent asset purchases</small></article><article><span>DOWNLOADS</span><b>08</b><small>Files available</small></article></div><div className="workspace-section-head"><div><span>YOUR STUDIO ACTIVITY</span><h2>{activeTab === "Overview" ? "Active projects" : activeTab}</h2></div><a href={BASE + "/contact"}>Start a project <ArrowUpRight size={15}/></a></div><div className="customer-project-card"><div><span>REQUEST / 001</span><h2>Team Identity & Social Kit</h2><p>Esports Creative · Valorant</p></div><b className="status-pill in-progress">In Progress</b><div className="project-progress"><i/></div><div className="project-progress-meta"><span>Creative direction approved</span><b>65%</b></div></div><div className="customer-order-card"><Package size={19}/><div><b>Neon Matchday Pack</b><span>Digital asset · Order #ANYX-2041</span></div><a href={BASE + "/shop/neon-matchday"}>View asset <ArrowUpRight size={14}/></a></div></>}</section></div></main>;
}

export default function AnyxStudioPreview() {
  const pathname = usePathname() || BASE;
  const parts = pathname.split("/").filter(Boolean).slice(1);
  const route = parts[0] || "home";
  let content: React.ReactNode;
  if (route === "services") content = <ServicesPage/>;
  else if (route === "portfolio") content = <PortfolioPage/>;
  else if (route === "about") content = <AboutPage/>;
  else if (route === "shop" && parts[1]) content = <ProductPage slug={parts[1]}/>;
  else if (route === "shop") content = <ShopPage/>;
  else if (route === "contact") content = <ContactPage/>;
  else if (route === "login") content = <LoginPage/>;
  else if (route === "customer" || route === "artist" || route === "admin") content = <WorkspacePage mode={route}/>;
  else content = <HomePage/>;
  return <div className="anyx-demo"><div className="anyx-demo-shell">{content}<Footer/></div><Dock pathname={pathname}/></div>;
}
