import { personal } from "../data/portfolio";
import { useScrollReveal } from "../hooks/useScrollReveal";
import styles from "./Contact.module.css";

export default function Contact() {
  const ref = useScrollReveal();

  return (
    <section id="contact" className={styles.bg} ref={ref}>
      <div className="container">
        <div className={styles.inner}>
          <div className="fade-up">
            <p className="section-label center">Contact</p>
            <h2 className={`section-heading ${styles.heading}`}>
              Let's <em>work together</em>
            </h2>
          </div>

          <p className={`${styles.desc} fade-up delay-1`}>
            I'm open to frontend developer roles and freelance projects. Whether
            it's a full-time position, a gig, or just a conversation — I'd love
            to hear from you.
          </p>

          <div className="fade-up delay-2">
            <a href={`mailto:${personal.email}`} className={styles.email}>
              {personal.email}
            </a>
          </div>

          <div className={`${styles.socials} fade-up delay-3`}>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.social}
            >
              LinkedIn
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.social}
            >
              GitHub
            </a>
            {/* <a href={personal.resumeUrl} target="_blank" rel="noopener noreferrer" className={styles.social}>
              Resume ↓
            </a> */}
          </div>
        </div>
      </div>
    </section>
  );
}
