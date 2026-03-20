import { projects } from "../data/portfolio";
import { useScrollReveal } from "../hooks/useScrollReveal";
import styles from "./Projects.module.css";

export default function Projects() {
  const ref = useScrollReveal();

  return (
    <section id="projects" ref={ref}>
      <div className="container">
        <div className="fade-up">
          <p className="section-label">Projects</p>
          <h2 className="section-heading">
            Selected <em>work</em>
          </h2>
        </div>

        <div className={styles.grid}>
          {projects.map(
            ({ year, title, description, tech, liveUrl, githubUrl }, i) => (
              <div
                key={title}
                className={`${styles.card} fade-up delay-${(i % 2) + 1}`}
              >
                <p className={styles.year}>{year}</p>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.desc}>{description}</p>
                <div className={styles.tech}>
                  {tech.map((t) => (
                    <span key={t} className={styles.techTag}>
                      {t}
                    </span>
                  ))}
                </div>
                <div className={styles.links}>
                  {liveUrl && liveUrl !== "#" && (
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.link}
                    >
                      Live Demo
                    </a>
                  )}
                  {githubUrl && githubUrl !== "#" && (
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.link}
                    >
                      GitHub
                    </a>
                  )}
                  {liveUrl === "#" && (
                    <span className={styles.linkMuted}>↗ Live Demo</span>
                  )}
                  {githubUrl === "#" && (
                    <span className={styles.linkMuted}>⌥ GitHub</span>
                  )}
                </div>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
