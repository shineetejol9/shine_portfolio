import { useState, useSyncExternalStore } from "react";
import MobileApp from "./MobileApp.jsx";
import { portfolio as d } from "./data/portfolio.js";

const { intro, about, contact, files } = d;
const NAV = ["About", "Skills", "Projects", "Certifications", "Education", "Contact"];
const Ext = ({ href, children, ...p }) => (
  <a href={href} target="_blank" rel="noreferrer" {...p}>{children}<span className="sr"> (opens in new tab)</span></a>
);
// Icon shapes from Simple Icons
const ICONS = {
  Email: "M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z",
  GitHub: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  LinkedIn: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  LeetCode: "M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z",
};
const Icon = ({ name }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d={ICONS[name]} /></svg>
);
const Section = ({ id, title, children }) => (
  <section id={id} aria-labelledby={id + "-h"}>
    <h2 id={id + "-h"}>{title}</h2>
    {children}
  </section>
);
const CMDS = {
  whoami: intro.title.split("|").map((s) => s.trim()),
  stack: d.skills["Tech Stack"],
  fun_facts: about.funFacts.split("\n"),
};
const spot = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", e.clientX - r.left + "px");
  e.currentTarget.style.setProperty("--y", e.clientY - r.top + "px");
};

const phone = window.matchMedia("(max-width: 700px), (pointer: coarse) and (max-height: 500px)");
const watch = (cb) => { phone.addEventListener("change", cb); return () => phone.removeEventListener("change", cb); };

export default function App() {
  const isPhone = useSyncExternalStore(watch, () => phone.matches);
  return isPhone ? <MobileApp Icon={Icon} /> : <Desktop />;
}

function Desktop() {
  const [cmd, setCmd] = useState("whoami");
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header>
        <a className="logo" href="#top" aria-label="Back to top">&gt;_ shinee</a>
        <nav aria-label="Main">{NAV.map((n) => <a key={n} href={"#" + n.toLowerCase()}>{n}</a>)}</nav>
      </header>
      <main id="main">
        <div className="hero" id="top">
          <div>
            <h1>{intro.name}</h1>
            <p className="lead">{intro.text}</p>
            <div className="row">
              <a className="btn solid" href="#projects">See my projects</a>
              <a className="btn" href={files.resume} download>Download resume</a>
              <a className="btn" href={files.cv} download>Download CV</a>
            </div>
          </div>
          <div className="term">
            <div className="bar" aria-hidden="true"><i /><i /><i /><span>shinee@portfolio</span></div>
            <img src="/shine-white.svg" alt={"Animated cartoon avatar of " + intro.name} width="280" height="300" />
            <div className="row" role="group" aria-label="Terminal commands">
              {Object.keys(CMDS).map((c) => (
                <button key={c} aria-pressed={cmd === c} onClick={() => setCmd(c)}>{c}</button>
              ))}
            </div>
            <ul className="out" aria-live="polite">{CMDS[cmd].map((l) => <li key={l}>{l}</li>)}</ul>
          </div>
        </div>

        <Section id="about" title="About me">
          <p className="big">{about.description}</p>
          <div className="grid three">
            <div className="card wide"><h3>Experience</h3><p>{about.experience}</p></div>
            <div className="card"><h3>Hobbies</h3><p>{about.hobbies}</p></div>
          </div>
        </Section>

        <Section id="skills" title="Tech stack">
          <ul className="skills">{d.skills["Tech Stack"].map((s) => <li key={s}>{s}</li>)}</ul>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid two">
            {d.projects.map((p, i) => (
              <article className="card project" key={p.name} onPointerMove={spot}>
                <div className={"art a" + (i % 3)} aria-hidden="true"><b>{p.name.split(" ")[0]}</b></div>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <ul className="tags">{p.technologies.split(",").map((t) => <li key={t}>{t.trim()}</li>)}</ul>
                <div className="row">
                  {p.demo && <Ext className="btn solid" href={p.demo}>Live demo</Ext>}
                  {p.github && <Ext className="btn" href={p.github}>Source code</Ext>}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="certifications" title="Certifications">
          <ul className="grid three certs">
            {d.certifications.map((c) => (
              <li className="card" key={c.url}>
                <h3>{c.name}</h3>
                <p>{c.issuer}, {c.date}</p>
                <Ext href={c.url}>{c.linkLabel || "View certificate"}</Ext>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="education" title="Education">
          <ol className="timeline">
            {d.education.map((e) => (
              <li key={e.degree}>
                <h3>{e.degree}</h3>
                <p>{e.institution}</p>
                <p className="mint">{e.dates}<br />{e.qualifications}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="contact" title="Let’s talk">
          <p className="big">{contact.email}</p>
          <div className="row">
            <a className="btn icon" href={"mailto:" + contact.email} aria-label="Email me" title="Email me"><Icon name="Email" /></a>
            <Ext className="btn icon" href={contact.github} title="GitHub"><Icon name="GitHub" /><span className="sr">GitHub</span></Ext>
            <Ext className="btn icon" href={contact.linkedin} title="LinkedIn"><Icon name="LinkedIn" /><span className="sr">LinkedIn</span></Ext>
            <Ext className="btn icon" href="https://leetcode.com/u/shinee_tejol/" title="LeetCode"><Icon name="LeetCode" /><span className="sr">LeetCode</span></Ext>
            <a className="btn" href={files.resume} download>Download resume</a>
            <a className="btn" href={files.cv} download>Download CV</a>
          </div>
        </Section>
      </main>
      <footer>{intro.name}</footer>
    </>
  );
}