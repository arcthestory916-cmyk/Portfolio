import { skills } from '../data/portfolio'
import { useScrollReveal } from '../hooks/useScrollReveal'
import styles from './Skills.module.css'

export default function Skills() {
  const ref = useScrollReveal()

  return (
    <section id="skills" className={styles.bg} ref={ref}>
      <div className="container">
        <div className="fade-up">
          <p className="section-label">Tech Stack</p>
          <h2 className="section-heading">Tools I <em>work with</em></h2>
        </div>

        <div className={styles.grid}>
          {skills.map(({ category, items }, i) => (
            <div key={category} className={`fade-up delay-${i + 1}`}>
              <p className={styles.category}>{category}</p>
              <div className={styles.tags}>
                {items.map((item) => (
                  <span key={item} className={styles.tag}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
