import type { Project } from './data';
import { articles, certificates, education, experience, languages, mediumProfile, profile, projects, skills } from './data';

const nav = [
   { id: 'about', label: 'About' },
   { id: 'projects', label: 'Projects' },
   { id: 'articles', label: 'Articles' },
   { id: 'experience', label: 'Experience' },
   { id: 'skills', label: 'Skills' },
   { id: 'contact', label: 'Contact' },
];

function ProjectCard({ project }: { project: Project }) {
   return (
      <article className="card project">
         <header className="project__head">
            {project.image && <img className="project__icon" src={project.image} alt="" width={56} height={56} />}
            <div>
               <h3>{project.name}</h3>
               <p className="muted">{project.kind}</p>
            </div>
         </header>
         <p>{project.description}</p>
         <ul className="points">
            {project.highlights.map((h) => (
               <li key={h}>{h}</li>
            ))}
         </ul>
         {project.screenshots && project.screenshots.length > 0 && (
            <div className={`shots${project.wideScreenshots ? ' shots--wide' : ''}`}>
               {project.screenshots.map((src, i) => (
                  <img key={src} src={src} alt={`${project.name} screen ${i + 1}`} loading="lazy" />
               ))}
            </div>
         )}
         <ul className="tags" aria-label="Tech stack">
            {project.stack.map((s) => (
               <li key={s}>{s}</li>
            ))}
         </ul>
         {project.links && (
            <p className="links">
               {project.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                     {l.label} →
                  </a>
               ))}
            </p>
         )}
         {project.note && <p className="note">{project.note}</p>}
      </article>
   );
}

export default function App() {
   return (
      <>
         <header className="topbar">
            <div className="wrap topbar__inner">
               <a className="brand" href="#top">
                  HM
               </a>
               <nav aria-label="Sections">
                  {nav.map((n) => (
                     <a key={n.id} href={`#${n.id}`}>
                        {n.label}
                     </a>
                  ))}
               </nav>
            </div>
         </header>

         <main id="top">
            <section className="hero wrap">
               <p className="eyebrow">
                  {profile.location} · <span className="ok">{profile.availability}</span>
               </p>
               <h1>{profile.name}</h1>
               <p className="hero__title">{profile.title}</p>
               <p className="hero__lead">
                  I build fast, reliable interfaces for complex enterprise products with <strong>React</strong> and{' '}
                  <strong>TypeScript</strong>, and mobile apps with <strong>Flutter</strong>.
               </p>
               <div className="actions">
                  <a className="btn btn--primary" href={profile.cv} download>
                     Download CV
                  </a>
                  <a className="btn" href={`mailto:${profile.email}`}>
                     Email me
                  </a>
                  <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
                     LinkedIn
                  </a>
                  <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
                     GitHub
                  </a>
               </div>
            </section>

            <section id="about" className="wrap section">
               <h2>About</h2>
               <p className="lead">{profile.summary}</p>
            </section>

            <section id="projects" className="wrap section">
               <h2>Projects</h2>
               <div className="grid">
                  {projects.map((p) => (
                     <ProjectCard key={p.name} project={p} />
                  ))}
               </div>
            </section>

            <section id="articles" className="wrap section">
               <h2>Articles</h2>
               <p className="lead">I write about React, state management and web security on Medium.</p>
               <ul className="articles">
                  {articles.map((a) => (
                     <li key={a.href}>
                        <a className="card article" href={a.href} target="_blank" rel="noreferrer">
                           <span className="article__meta">
                              {a.topic} · {a.date}
                           </span>
                           <span className="article__title">{a.title}</span>
                        </a>
                     </li>
                  ))}
               </ul>
               <p className="links">
                  <a href={mediumProfile} target="_blank" rel="noreferrer">
                     All articles on Medium →
                  </a>
               </p>
            </section>

            <section id="experience" className="wrap section">
               <h2>Experience</h2>
               {experience.map((e) => (
                  <article key={e.company} className="card">
                     <header className="row">
                        <h3>
                           {e.role} · {e.company}
                        </h3>
                        <span className="muted">
                           {e.period} · {e.location}
                        </span>
                     </header>
                     <ul className="points">
                        {e.points.map((p) => (
                           <li key={p}>{p}</li>
                        ))}
                     </ul>
                  </article>
               ))}
            </section>

            <section id="skills" className="wrap section">
               <h2>Skills</h2>
               <div className="grid grid--2">
                  {skills.map((s) => (
                     <div key={s.group} className="card">
                        <h3>{s.group}</h3>
                        <ul className="tags">
                           {s.items.map((i) => (
                              <li key={i}>{i}</li>
                           ))}
                        </ul>
                     </div>
                  ))}
               </div>
            </section>

            <section className="wrap section">
               <div className="grid grid--3">
                  <div className="card">
                     <h3>Education</h3>
                     {education.map((ed) => (
                        <p key={ed.school}>
                           <strong>{ed.school}</strong>
                           <br />
                           {ed.degree}
                           <br />
                           <span className="muted">{ed.period}</span>
                        </p>
                     ))}
                  </div>
                  <div className="card">
                     <h3>Certificates</h3>
                     <ul className="plain">
                        {certificates.map((c) => (
                           <li key={c}>{c}</li>
                        ))}
                     </ul>
                  </div>
                  <div className="card">
                     <h3>Languages</h3>
                     <ul className="plain">
                        {languages.map((l) => (
                           <li key={l}>{l}</li>
                        ))}
                     </ul>
                  </div>
               </div>
            </section>

            <section id="contact" className="wrap section contact">
               <h2>Let’s work together</h2>
               <p className="lead">Have a role or a project in React, TypeScript or Flutter in mind? I’d be happy to hear about it.</p>
               <div className="actions">
                  <a className="btn btn--primary" href={`mailto:${profile.email}`}>
                     {profile.email}
                  </a>
                  <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
                     LinkedIn
                  </a>
               </div>
            </section>
         </main>

         <footer className="wrap footer muted">
            © {new Date().getFullYear()} {profile.name} · Built with React and TypeScript
         </footer>
      </>
   );
}
