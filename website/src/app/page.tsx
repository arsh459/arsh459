import { BillCheck } from "@/components/BillCheck";
import { BoardDemo } from "@/components/BoardDemo";
import { ChatPreview } from "@/components/ChatPreview";
import { ComponentKit } from "@/components/ComponentKit";
import { LoadRace } from "@/components/LoadRace";
import { awards, jobs, profile, projects } from "@/content";

const previews = { board: BoardDemo, chat: ChatPreview };

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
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
          <h1>
            Hi, I’m Arsh,
            <br />a {profile.role.toLowerCase()}.
          </h1>
          <p className="intro">
            {profile.intro} My work there covers a shared component system, faster page loads and AI bill checks.
          </p>
          <p className="actions">
            <a className="button" href={`mailto:${profile.email}`}>
              Email me
            </a>
            <a href={profile.github}>GitHub</a>
            <a href={profile.linkedin}>LinkedIn</a>
          </p>
        </section>

        <section id="work" className="wrap band">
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

          <article className="result">
            <div>
              <p className="figure">Half</p>
              <h3>the load time with React and Zustand</h3>
              <p>
                Moving an OfBusiness app to React and Zustand cut its load time by about half. The race is slowed down
                so you can see it.
              </p>
            </div>
            <LoadRace />
          </article>

          <article className="result">
            <div>
              <p className="figure">35%</p>
              <h3>faster delivery with one component system</h3>
              <p>
                At OfBusiness I built a shared component system with Bit, so teams reuse the same tested pieces instead
                of rebuilding them. Try it: change the design once and every screen follows.
              </p>
            </div>
            <ComponentKit />
          </article>

          <article className="result">
            <div>
              <p className="figure">20%</p>
              <h3>fewer errors with AI bill checks</h3>
              <p>
                I worked on AI bill verification that compares a supplier’s bill with the order and points people to the
                lines that don’t match, before anyone pays.
              </p>
            </div>
            <BillCheck />
          </article>

          <div className="awards">
            <h3>Hackathons</h3>
            {awards.map((award) => (
              <span key={award}>{award}</span>
            ))}
          </div>
        </section>

        <section id="projects" className="wrap band">
          <h2>Projects</h2>
          <ul className="pair">
            {projects.map((project) => {
              const Preview = previews[project.id];
              return (
                <li key={project.id} className="project">
                  <Preview />
                  <h3>{project.name}</h3>
                  <p>{project.summary}</p>
                  <p className="stack">{project.stack}</p>
                  <p className="links">
                    {project.demo && <a href={project.demo}>Open the demo</a>}
                    {project.code && <a href={project.code}>Read the code</a>}
                    {project.status && <span>{project.status}</span>}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>
      </main>

      <footer id="contact" className="wrap band contact">
        <h2>Say hello</h2>
        <a className="mail" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <p>
          <a href={profile.github}>GitHub</a>
          <a href={profile.linkedin}>LinkedIn</a>
          <span>{profile.location}</span>
        </p>
      </footer>
    </>
  );
}
