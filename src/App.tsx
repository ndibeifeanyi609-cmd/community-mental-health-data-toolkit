import { useState } from "react";
import { BookOpen, ChevronRight, Eye, FileCheck2, HeartHandshake, LockKeyhole, Menu, ShieldCheck, Users, X } from "lucide-react";

const modules = [
  { id: "privacy", title: "Privacy and Consent", description: "Understand privacy, informed consent and individual rights.", icon: ShieldCheck, content: ["Mental-health information can be sensitive. People should receive clear information about how information may be collected, accessed and used.", "Informed consent should be understandable, voluntary and specific to the purpose being explained.", "People should be able to ask questions and understand available choices, including how withdrawal works in the relevant setting.", "This guide is educational. It does not collect consent or replace an organisation's approved consent process."] },
  { id: "transparency", title: "Data Access and Transparency", description: "Learn about responsible access and clear data-use practices.", icon: Eye, content: ["Organisations should explain what information is needed, why it is needed and who may access it.", "Access should be limited to an appropriate purpose and governed by clear responsibilities.", "Fictional examples and sample policy templates can help communities ask informed questions."] },
  { id: "oversight", title: "Community Oversight", description: "Explore ways communities can participate in governance.", icon: Users, content: ["Community participation should begin early enough to influence decisions, not only review them after they are made.", "People with lived experience and community representatives should have understandable information and meaningful opportunities to contribute.", "The appropriate structure for oversight must be shaped through consultation with the communities involved."] },
  { id: "accountability", title: "Accountability and Reporting", description: "Understand responsibilities, review and reporting.", icon: FileCheck2, content: ["Governance arrangements should make responsibilities clear.", "Organisations should explain how concerns can be raised, reviewed and answered.", "The toolkit may provide sample registers and reporting templates; these must be adapted and reviewed before use."] },
  { id: "learning", title: "Learning Resources", description: "Find accessible guides and practical educational materials.", icon: BookOpen, content: ["The learning centre is planned to contain plain-language guides, checklists and downloadable resources.", "Materials will be reviewed for clarity, accessibility and relevance with intended users.", "Resources will be added after research and community consultation; this initial prototype contains introductory content only."] }
];

export default function App() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const selected = modules.find((item) => item.id === active);
  const navigate = (id: string) => { setActive(id); setMenuOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return <div className="site-shell">
    <header className="site-header">
      <a className="brand" href="#home" onClick={() => navigate("home")}><span className="brand-mark"><ShieldCheck size={23} aria-hidden="true" /></span><span>Community Data Rights</span></a>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
        <button type="button" onClick={() => navigate("home")}>Home</button><button type="button" onClick={() => navigate("privacy")}>Privacy</button><button type="button" onClick={() => navigate("oversight")}>Governance</button><button type="button" onClick={() => navigate("learning")}>Resources</button><button type="button" onClick={() => navigate("about")}>About</button>
      </nav>
    </header>
    <main id="main-content">
      {active === "home" && <>
        <section className="hero"><span className="eyebrow"><HeartHandshake size={15} /> Community-centred · Open-source initiative</span><h1>Your mental health data.<br /><span>Your rights. Your voice.</span></h1><p className="hero-copy">Understand privacy, consent and how communities can participate in decisions about mental-health data.</p><button className="button button-primary" onClick={() => navigate("privacy")}>Explore your data rights <ChevronRight size={18} /></button></section>
        <section className="content-section" aria-labelledby="modules-heading"><div className="section-heading"><p className="eyebrow">Explore the toolkit</p><h2 id="modules-heading">Knowledge that supports participation</h2><p>Start with a topic that matters to you.</p></div><div className="module-grid">
          {modules.map((item) => { const Icon = item.icon; return <button className="module-card" key={item.id} onClick={() => navigate(item.id)}><span className="module-icon"><Icon size={23} aria-hidden="true" /></span><span className="module-title">{item.title}</span><span className="module-description">{item.description}</span><span className="card-link">Explore <ChevronRight size={16} /></span></button>; })}
        </div></section>
        <section className="privacy-banner"><span className="privacy-icon"><LockKeyhole size={22} /></span><div><h2>Privacy comes first</h2><p>This educational prototype does not collect patient records or sensitive mental-health information.</p></div></section>
      </>}
      {selected && <section className="detail-page"><button className="back-link" onClick={() => navigate("home")}>← Back to toolkit</button><span className="eyebrow">Toolkit module</span><h1>{selected.title}</h1><p className="detail-intro">{selected.description}</p><div className="detail-content">{selected.content.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div><aside className="notice"><LockKeyhole size={20} /><p>Prototype information only. No personal health information is requested or stored here.</p></aside></section>}
      {active === "about" && <section className="detail-page"><button className="back-link" onClick={() => navigate("home")}>← Back to toolkit</button><span className="eyebrow">About this initiative</span><h1>Community participation in data governance</h1><p className="detail-intro">This proposed open-source project explores practical resources that can help communities understand and participate in decisions about mental-health data.</p><div className="detail-content"><p><strong>Current status:</strong> Concept and planning stage. The toolkit has not yet been built or validated with communities.</p><p><strong>Proposed approach:</strong> Research, community engagement, co-design, prototype development and testing with synthetic data.</p><p><strong>Host status:</strong> Slum and Rural Health Initiative (SRHIN) has been contacted to explore possible alignment. No host partnership or commitment has been confirmed.</p><p><strong>Limitations:</strong> This is an educational and governance-oriented prototype, not a clinical system, patient-record platform or legal compliance certification.</p></div></section>}
    </main>
    <footer className="site-footer"><p className="footer-note"><LockKeyhole size={15} /> Privacy-conscious by design</p><p>Community-Controlled Mental Health Data Governance Toolkit</p><p className="footer-small">Concept prototype · Content subject to community review</p></footer>
  </div>;
}