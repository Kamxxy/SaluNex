import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ArrowRight, HeartPulse, MapPin, Stethoscope, ShieldCheck, Search, ClipboardCheck, Users, ChevronRight } from "lucide-react";
import Logo from "../components/Logo";
import Button from "../components/Button";
import SectionHeading from "../components/SectionHeading";

const features = [
  { icon: ClipboardCheck, title: "Understand your symptoms", text: "Use a guided symptom assessment to learn what steps may be appropriate. It is not a medical diagnosis." },
  { icon: MapPin, title: "Find nearby care", text: "Explore healthcare facilities and discover care options in your area." },
  { icon: Stethoscope, title: "Connect with practitioners", text: "Find healthcare professionals and learn how to access their services." }
];
const steps = [
  ["01", "Tell us what you need", "Start with a symptom assessment or search for a healthcare facility."],
  ["02", "Explore your options", "Review helpful information and relevant care options."],
  ["03", "Take your next step", "Use the information to decide how to seek appropriate care."]
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container nav-wrap">
          <Logo />
          <button className="mobile-nav-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
          <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`}>
            <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About us</a>
            <a href="#resources" onClick={() => setMenuOpen(false)}>Health resources</a>
            <div className="mobile-nav-actions"><Link to="/patient/login">Patient sign in</Link><Link to="/practitioner/login">Practitioner sign in</Link></div>
          </nav>
          <div className="nav-actions"><Link className="nav-login" to="/patient/login">Sign in</Link><Button to="/patient/register">Get started <ArrowRight size={16}/></Button></div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="hero-kicker"><span className="kicker-dot"/> HEALTHCARE, MORE CONNECTED</div>
              <h1>Better health starts with <em>the right connection.</em></h1>
              <p className="hero-lead">Find helpful health information, explore nearby healthcare facilities, and connect with healthcare professionals — all in one place.</p>
              <div className="hero-actions"><Button to="/patient/register">Explore SaluNex <ArrowRight size={17}/></Button><Button to="/practitioner/register" variant="outline">Join as a practitioner</Button></div>
              <div className="hero-trust"><ShieldCheck size={17}/><span>Designed around clarity, privacy and informed care.</span></div>
            </div>
            <div className="hero-visual">
              <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
              <div className="hero-main-card">
                <div className="hero-card-top"><span className="soft-icon"><HeartPulse size={22}/></span><span className="status-pill">Your health journey</span></div>
                <p className="card-overline">A more connected experience</p>
                <h3>Care begins with knowing where to turn.</h3>
                <div className="hero-card-divider"/>
                <div className="mini-feature"><span className="mini-icon blue"><ClipboardCheck size={18}/></span><div><strong>Health guidance</strong><small>Understand possible next steps</small></div><ChevronRight size={17}/></div>
                <div className="mini-feature"><span className="mini-icon green"><MapPin size={18}/></span><div><strong>Nearby facilities</strong><small>Explore care in your area</small></div><ChevronRight size={17}/></div>
                <div className="mini-feature"><span className="mini-icon purple"><Users size={18}/></span><div><strong>Professional support</strong><small>Discover healthcare practitioners</small></div><ChevronRight size={17}/></div>
              </div>
              <div className="floating-note note-top"><span className="note-check"><ShieldCheck size={16}/></span><div><strong>People-first care</strong><small>Clear. Considerate. Connected.</small></div></div>
              <div className="floating-note note-bottom"><span className="note-pin"><MapPin size={17}/></span><div><strong>Find care around you</strong><small>Explore local facilities</small></div></div>
            </div>
          </div>
          <div className="hero-bottom-line"><div className="container"><span>HEALTH INFORMATION</span><i/><span>CARE DISCOVERY</span><i/><span>PROFESSIONAL CONNECTIONS</span></div></div>
        </section>

        <section className="section section-features" id="services">
          <div className="container">
            <SectionHeading eyebrow="WHAT YOU CAN DO" title="A clearer path to healthcare" text="SaluNex brings useful health tools and care discovery together, so your next step feels easier to find." centered/>
            <div className="feature-grid">{features.map(({icon: Icon, title, text}, i) => <article className="feature-card" key={title}><div className={`feature-icon feature-${i}`}><Icon size={23}/></div><h3>{title}</h3><p>{text}</p><a href="#how-it-works">Learn more <ArrowRight size={15}/></a></article>)}</div>
          </div>
        </section>

        <section className="section how-section" id="how-it-works">
          <div className="container how-grid">
            <div className="how-intro"><span className="eyebrow">HOW SALUNEX WORKS</span><h2>Small steps.<br/><em>Better direction.</em></h2><p>Whether you are looking for information or trying to find care, SaluNex helps you navigate the options with more confidence.</p><Button to="/patient/register">Get started <ArrowRight size={16}/></Button></div>
            <div className="steps-list">{steps.map(([num, title, text]) => <div className="step" key={num}><span className="step-number">{num}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div>
          </div>
        </section>

        <section className="section audience-section" id="about">
          <div className="container">
            <SectionHeading eyebrow="BUILT FOR BOTH SIDES OF CARE" title="One platform. Two connected experiences." text="A dedicated space for people seeking care and professionals supporting them." centered/>
            <div className="audience-grid">
              <article className="audience-card patient-card"><div className="audience-icon"><HeartPulse size={25}/></div><span className="eyebrow">FOR PATIENTS</span><h3>Your health journey, made easier.</h3><p>Explore health guidance, discover nearby facilities and find healthcare professionals.</p><Button to="/patient/register">Create a patient account <ArrowRight size={16}/></Button><small>Already have an account? <Link to="/patient/login">Sign in</Link></small></article>
              <article className="audience-card practitioner-card"><div className="audience-icon"><Stethoscope size={25}/></div><span className="eyebrow">FOR PRACTITIONERS</span><h3>Make your professional services easier to discover.</h3><p>Build a professional profile and, in future releases, manage appointments and patient connections.</p><Button to="/practitioner/register" variant="dark">Join SaluNex <ArrowRight size={16}/></Button><small>Already registered? <Link to="/practitioner/login">Sign in</Link></small></article>
            </div>
          </div>
        </section>

        <section className="section resources-section" id="resources"><div className="container resource-banner"><div><span className="eyebrow">HEALTH KNOWLEDGE</span><h2>Good information is a good place to start.</h2><p>Explore clear, accessible health resources to help you make informed decisions.</p></div><div className="resource-search"><Search size={20}/><span>Health resources are coming soon</span><span className="coming-soon">COMING SOON</span></div></div></section>
      </main>

      <footer className="site-footer"><div className="container footer-top"><div className="footer-brand"><Logo light/><p>Connecting you to better health.</p></div><div className="footer-links"><div><strong>Explore</strong><a href="#services">Services</a><a href="#how-it-works">How it works</a><a href="#about">About SaluNex</a></div><div><strong>Accounts</strong><Link to="/patient/login">Patient sign in</Link><Link to="/practitioner/login">Practitioner sign in</Link><Link to="/practitioner/register">Join as a practitioner</Link></div><div><strong>Information</strong><a href="#privacy">Privacy</a><a href="#terms">Terms of use</a><a href="#contact">Contact</a></div></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} SaluNex. All rights reserved.</span><span>Built around people. Connected by care.</span></div></footer>
    </div>
  );
}