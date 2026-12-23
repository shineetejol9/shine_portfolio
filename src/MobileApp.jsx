import { portfolio as d } from "./data/portfolio.js";
import "./mobile.css";

const { intro, about, contact, files } = d;
const MENU = ["About", "Skills", "Projects", "Certificates", "Education", "Contact"];
const Out = (p) => <a target="_blank" rel="noreferrer" {...p} />;
const Block = ({ id, title, children }) => (
  <section id={"m-" + id.toLowerCase()}><h2>{title}</h2>{children}</section>
);

export default function MobileApp({ Icon }) {
  const links = [["Email", "mailto:" + contact.email], ["GitHub", contact.github], ["LinkedIn", contact.linkedin], ["LeetCode", "https://leetcode.com/u/shinee_tejol/"]];
  const socials = (
    <div className="socials">
      {links.map(([n, h]) => <Out key={n} href={h} aria-label={n}><Icon name={n} /></Out>)}
    </div>
  );
  return (
    <div className="m">
      <div className="topbar">
        <b>&gt;_ shinee</b>
        <details className="menu" onClick={(e) => e.target.closest("a") && (e.currentTarget.open = false)}>
          <summary aria-label="Menu">☰</summary>
          <div>{MENU.map((n) => <a key={n} href={"#m-" + n.toLowerCase()}>{n}</a>)}</div>
        </details>
      </div>
      <main>
        <div className="intro">
          <img src="/shine-white.svg" alt={"Cartoon avatar of " + intro.name} />
          <h1>{intro.name}</h1>
          <p className="role">{intro.title.split("|")[0].trim()}</p>
          <p>{intro.text}</p>
          <a className="fill" href={files.resume} download>Download resume</a>
          <a className="line" href={files.cv} download>Download CV</a>
          {socials}
        </div>

        <Block id="About" title="About me">
          <p>{about.description}</p>
          <div className="box"><h3>Experience</h3><p>{about.experience}</p></div>
          <div className="box"><h3>Hobbies</h3><p>{about.hobbies}</p></div>
        </Block>

        <Block id="Skills" title="Skills">
          <ul className="grid2">{d.skills["Tech Stack"].map((s) => <li key={s}>{s}</li>)}</ul>
        </Block>

        <Block id="Projects" title="Projects">
          {d.projects.map((p) => (
            <article className="box" key={p.name}>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <ul className="stack">{p.technologies.split(",").map((t) => <li key={t}>{t.trim()}</li>)}</ul>
              <div className="pair">
                {p.demo && <Out className="fill" href={p.demo}>Live demo</Out>}
                {p.github && <Out className="line" href={p.github}>Code</Out>}
              </div>
            </article>
          ))}
        </Block>

        <Block id="Certificates" title="Certificates">
          <div className="box list">
            {d.certifications.map((c) => (
              <Out key={c.url} href={c.url}>
                <span><b>{c.name}</b><small>{c.issuer}, {c.date}</small></span>
                <i aria-hidden="true">↗</i>
              </Out>
            ))}
          </div>
        </Block>

        <Block id="Education" title="Education">
          {d.education.map((e) => (
            <div className="box" key={e.degree}>
              <h3>{e.degree}</h3><p>{e.institution}</p>
              <p className="meta">{e.dates} · {e.qualifications}</p>
            </div>
          ))}
        </Block>

        <Block id="Contact" title="Contact">
          <p className="center">{contact.email}</p>
          {socials}
        </Block>
      </main>
    </div>
  );
}