import { personal } from "../data/portfolio";
import { useScrollReveal } from "../hooks/useScrollReveal";
import styles from "./About.module.css";

export default function About() {
  const ref = useScrollReveal();

  return (
    <section id="about" ref={ref}>
      <div className="container">
        <div className={styles.grid}>
          {/* Avatar / Image placeholder */}
          <div className="fade-up">
            <div className={styles.imageWrapper}>
              <div className={styles.imagePlaceholder}>
                <img src="/your-photo.jpg" alt="Aashutosh Bhardwaj" />
              </div>
              <div className={styles.imageDeco} aria-hidden="true" />
            </div>
          </div>

          {/* Text */}
          <div>
            <div className="fade-up">
              <p className="section-label">About Me</p>
              <h2 className="section-heading">
                Crafting interfaces
                <br />
                that <em>feel right</em>
              </h2>
            </div>

            <div className={`${styles.text} fade-up delay-1`}>
              {personal.about.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className={`${styles.stats} fade-up delay-2`}>
              {personal.stats.map(({ value, label }) => (
                <div key={label} className={styles.stat}>
                  <span className={styles.statValue}>{value}</span>
                  <span className={styles.statLabel}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
