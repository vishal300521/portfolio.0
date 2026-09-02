import React, { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import MemoryRoundedIcon from "@mui/icons-material/MemoryRounded";
import StorageRoundedIcon from "@mui/icons-material/StorageRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import ArrowDownwardRoundedIcon from "@mui/icons-material/ArrowDownwardRounded";
import profileImage from "./components/profile.png";
import instituteWebsite from "./assets/images/institute-website.png";
import medicineDispenser from "./assets/images/medicine-dispenser.png";
import "./index.scss";

const githubUrl = "https://github.com/vishal300521";
const linkedInUrl = "https://www.linkedin.com/in/vishal-kumar11/";

function App() {
  const [lightMode, setLightMode] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [sending, setSending] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const goTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const sendEmail = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.current) return;
    setSending(true);
    setFormStatus("");
    try {
      await emailjs.sendForm("service_gmail", "template_rw7gg5d", form.current, { publicKey: "1ORUh_Ta0mC7Nl1-N" });
      form.current.reset();
      setFormStatus("Thanks — your message is on its way. I’ll reply soon.");
    } catch {
      setFormStatus("That didn’t send. Please email me directly at vm603662@gmail.com.");
    } finally {
      setSending(false);
    }
  };

  return <main className={lightMode ? "portfolio light" : "portfolio"}>
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
      <button className="wordmark" onClick={() => goTo("top")} aria-label="Back to top">VK<span>.</span></button>
      <nav aria-label="Main navigation"><button onClick={() => goTo("about")}>About</button><button onClick={() => goTo("work")}>Work</button><button onClick={() => goTo("journey")}>Journey</button><button onClick={() => goTo("contact")}>Contact</button></nav>
      <button className="theme-toggle" onClick={() => setLightMode(!lightMode)} aria-label="Toggle color theme">{lightMode ? <DarkModeOutlinedIcon /> : <LightModeOutlinedIcon />}</button>
    </header>

    <section id="top" className="hero section-shell">
      <div className="hero-copy reveal"><p className="overline"><i /> Available for collaborations</p><p className="intro-name">Hi, I’m <span>Vishal Kumar</span></p><h1>Building ideas<br />into <em>interfaces.</em></h1><p className="hero-intro">I’m a Computer Science student exploring thoughtful web experiences, intelligent systems, and the craft of turning a concept into something useful.</p><div className="hero-actions"><button className="primary-button" onClick={() => goTo("work")}>Explore my work <ArrowOutwardIcon /></button><a className="text-button" href="mailto:vm603662@gmail.com">Let’s connect <ArrowOutwardIcon /></a></div></div>
      <div className="hero-visual reveal reveal-delayed"><div className="orbit orbit-large" /><div className="orbit orbit-small" /><div className="portrait-card"><img src={profileImage} alt="Vishal Kumar" /></div><div className="status-card"><span className="pulse" /> CSE student <b>2025—29</b></div><div className="location-card">Based in <b>India</b><ArrowOutwardIcon /></div></div>
      <button className="scroll-cue" onClick={() => goTo("about")} aria-label="Scroll to about"><span>Scroll to discover</span><ArrowDownwardRoundedIcon /></button>
    </section>

    <section id="about" className="about section-shell"><div className="section-label">01 / About me</div><div className="about-main"><h2>A curious builder with a growing love for the <em>details.</em></h2><div className="about-text"><p>I’m currently pursuing a BTech in Computer Science & Engineering at Lovely Professional University. I enjoy the moment where a technical challenge starts becoming clear—and the clean, simple product that follows.</p><p>My learning sits at the intersection of web development, programming fundamentals, databases, and AI/ML exploration.</p></div></div><div className="skill-grid"><article className="skill-card"><CodeRoundedIcon /><p className="skill-number">01</p><h3>Web development</h3><p>Responsive interfaces built with HTML, CSS, and JavaScript.</p><div className="tags"><span>HTML</span><span>CSS</span><span>JavaScript</span></div></article><article className="skill-card offset"><MemoryRoundedIcon /><p className="skill-number">02</p><h3>Problem solving</h3><p>Strengthening my programming mindset with C, C++, and DSA.</p><div className="tags"><span>C</span><span>C++</span><span>DSA</span></div></article><article className="skill-card"><StorageRoundedIcon /><p className="skill-number">03</p><h3>Data foundations</h3><p>Learning how well-structured data supports useful applications.</p><div className="tags"><span>DBMS</span><span>SQL</span></div></article></div></section>

    <section id="work" className="work section-shell"><div className="section-heading-row"><div><div className="section-label">02 / Selected work</div><h2>Made to be <em>useful.</em></h2></div><p>A small selection of things I’ve designed and built while learning.</p></div><div className="project-list"><article className="project-feature"><div className="project-shot blue-shot"><img src={instituteWebsite} alt="Institute Website preview" /></div><div className="project-copy"><p className="project-index">01 — Web design</p><h3>Institute Website</h3><p>A clean informational website for an educational institute, designed with intuitive navigation, course information, and a responsive layout.</p><div className="tags"><span>HTML</span><span>CSS</span><span>JavaScript</span></div></div></article><article className="project-feature reverse"><div className="project-shot violet-shot"><img src={medicineDispenser} alt="Automatic Medicine Dispenser preview" /></div><div className="project-copy"><p className="project-index">02 — Embedded systems</p><h3>Automatic Medicine Dispenser</h3><p>An assistive device for scheduled medicine dispensing, combining a microcontroller, reminders, and practical electronic components.</p><div className="tags"><span>ESP32</span><span>OLED</span><span>Sensors</span><span>Buzzer</span></div></div></article></div></section>

    <section id="journey" className="journey section-shell"><div className="section-label">03 / Learning journey</div><div className="journey-layout"><h2>Always moving<br /><em>forward.</em></h2><div className="timeline"><article><span>2025 — 2029</span><div><SchoolRoundedIcon /><h3>BTech, Computer Science & Engineering</h3><p>Lovely Professional University · Building a foundation in programming, web development, databases, and problem solving.</p></div></article><article><span>Completed</span><div><SchoolRoundedIcon /><h3>Cyber Security Course</h3><p>Infosys Springboard · Explored fundamental cybersecurity concepts.</p></div></article><article><span>In progress</span><div><CodeRoundedIcon /><h3>Full Stack Web Development</h3><p>Udemy · Expanding into modern application development.</p></div></article></div></div></section>

    <section id="credentials" className="credentials section-shell"><div className="section-heading-row"><div><div className="section-label">04 / Credentials</div><h2>Proof of the <em>progress.</em></h2></div><p>Open any document to view it in a new tab.</p></div><div className="credential-grid"><a className="credential-card resume-document" href="/documents/vishal-kumar-resume.pdf" target="_blank" rel="noreferrer"><span className="document-type">CV / 01</span><h3>Vishal Kumar<br />Resume</h3><span className="document-action">View resume <ArrowOutwardIcon /></span></a><a className="credential-card" href="/documents/infosys-cyber-security-certificate.pdf" target="_blank" rel="noreferrer"><span className="document-type">Certificate / 02</span><h3>Cyber Security<br />Course</h3><p>Infosys Springboard</p><span className="document-action">View certificate <ArrowOutwardIcon /></span></a><a className="credential-card" href="/documents/saylor-python-certificate.pdf" target="_blank" rel="noreferrer"><span className="document-type">Certificate / 03</span><h3>Introduction<br />to Python</h3><p>Saylor Academy · CS105</p><span className="document-action">View certificate <ArrowOutwardIcon /></span></a></div></section>

    <section id="contact" className="contact section-shell"><div className="contact-panel"><div className="contact-copy"><p className="overline"><i /> Have an idea?</p><h2>Let’s make something <em>great.</em></h2><p>I’m always happy to talk about projects, opportunities, or technology.</p><a className="contact-email" href="mailto:vm603662@gmail.com">vm603662@gmail.com <ArrowOutwardIcon /></a><div className="contact-socials"><a href={githubUrl} target="_blank" rel="noreferrer"><GitHubIcon /> GitHub</a><a href={linkedInUrl} target="_blank" rel="noreferrer"><LinkedInIcon /> LinkedIn</a></div></div><form ref={form} className="contact-form" onSubmit={sendEmail}><label>Your name<input required name="name" placeholder="Your name" /></label><label>Email address<input required type="email" name="email" placeholder="you@example.com" /></label><label>Subject<input required name="title" placeholder="What’s this about?" /></label><label>Message<textarea required name="message" rows={4} placeholder="Tell me a little about it..." /></label><button className="primary-button send-button" disabled={sending} type="submit">{sending ? "Sending..." : "Send message"} <ArrowOutwardIcon /></button>{formStatus && <p className="form-status" role="status">{formStatus}</p>}</form></div></section>
    <style>{`.credentials {padding: 130px 0}.credential-grid {display:grid; grid-template-columns:repeat(3,1fr); gap:16px}.credential-card {min-height:255px; display:flex; flex-direction:column; align-items:flex-start; padding:25px; border:1px solid var(--line); border-radius:20px; color:var(--text); text-decoration:none; background:var(--surface); backdrop-filter:blur(18px); transition:transform .3s ease, border-color .3s ease, background .3s ease}.credential-card:hover {transform:translateY(-8px); border-color:var(--accent); background:color-mix(in srgb, var(--surface) 75%, var(--accent))}.resume-document {background:linear-gradient(145deg, color-mix(in srgb,var(--accent) 34%,var(--surface)), var(--surface))}.document-type {color:var(--accent); font: .65rem 'DM Mono', monospace; letter-spacing:.08em; text-transform:uppercase}.credential-card h3 {margin:48px 0 7px; font-size:1.55rem; line-height:1.07}.credential-card p {margin:0; color:var(--muted); font-size:.8rem}.document-action {display:flex; align-items:center; gap:7px; margin-top:auto; color:var(--muted); font-size:.75rem; font-weight:700}.document-action svg {font-size:1rem; transition:transform .2s}.credential-card:hover .document-action svg {transform:translate(3px,-3px); color:var(--accent)}@media (max-width: 760px) {.credentials {padding:80px 0}.credential-grid {grid-template-columns:1fr}.credential-card {min-height:215px}.contact-panel {grid-template-columns: 1fr; gap: 30px}.contact-form {grid-template-columns: 1fr}.contact-form label {grid-column: 1 / -1}.intro-name {margin-top: 20px}}`}</style>
    <footer><span>© {new Date().getFullYear()} Vishal Kumar</span><span>Designed with intention.</span></footer>
  </main>;
}
export default App;
