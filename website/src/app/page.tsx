import { BillCheck } from "@/components/BillCheck";
import { ComponentKit } from "@/components/ComponentKit";
import { LoadRace } from "@/components/LoadRace";
import { awards, jobs, profile, projects } from "@/content";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="field">
        <header className="wrap top">
          <a href="#main" className="mark">
            {profile.name}
          </a>
          <nav aria-label="Main">
            <a href="#work">Work</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>
        <main id="main">
          <section className="wrap hero">
            <div className="hero-copy">
              <h1>I make web apps load faster.</h1>
              <p>
                I’m {profile.name}, a {profile.role.toLowerCase()} in {profile.location}. {profile.intro}
              </p>
              <p className="actions">
                <a className="button" href={`mailto:${profile.email}`}>
                  Email me
                </a>
                <a className="plain" href={profile.github}>
                  GitHub
                </a>
                <a className="plain" href={profile.linkedin}>
                  LinkedIn
                </a>
              </p>
            </div>
            <LoadRace />
          </section>

          <section id="work" className="sheet">
            <div className="wrap">
              <h2>Work</h2>
              <ul className="jobs">
                {jobs.map((job) => (
                  <li key={job.company}>
                    <strong>{job.company}</strong>
                    <span>{job.title}</span>
                    <span className="quiet">{job.period}</span>
                  </li>
                ))}
              </ul>

              <article className="feature">
                <div>
                  <h3>One component system, 35% faster delivery</h3>
                  <p>
                    At OfBusiness I built a shared component system with Bit, so teams reuse the same tested pieces
                    instead of rebuilding them. Try it: change the design once and every screen follows.
                  </p>
                </div>
                <ComponentKit />
              </article>

              <article className="feature flip">
                <div>
                  <h3>AI bill checks, 20% fewer errors</h3>
                  <p>
                    I worked on AI bill verification that compares a supplier’s bill with the order and points people
                    to the lines that don’t match, before anyone pays.
                  </p>
                </div>
                <BillCheck />
              </article>

              <p className="awards">
                <strong>Hackathons</strong>
                {awards.map((award) => (
                  <span key={award}>{award}</span>
                ))}
              </p>
            </div>
          </section>

          <section id="projects" className="wrap projects">
            <h2>Projects</h2>
            <ul>
              {projects.map((project) => (
                <li key={project.name}>
                  <h3>{project.name}</h3>
                  <div>
                    <p>{project.summary}</p>
                    <p className="stack">{project.stack}</p>
                    <p className="links">
                      {project.demo && <a href={project.demo}>Open the demo</a>}
                      {project.code && <a href={project.code}>Read the code</a>}
                      {project.status && <span className="status">{project.status}</span>}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </main>

        <footer id="contact" className="contact">
          <div className="wrap">
            <h2>Say hello</h2>
            <a className="mail" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <p>
              <a href={profile.github}>GitHub</a>
              <a href={profile.linkedin}>LinkedIn</a>
              <span>{profile.location}</span>
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
