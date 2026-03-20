import { useEffect, useRef } from 'react'
import { personal } from '../data/portfolio'
import styles from './Hero.module.css'

export default function Hero() {
  const itemsRef = useRef([])

  useEffect(() => {
    itemsRef.current.forEach((el, i) => {
      if (!el) return
      setTimeout(() => el.classList.add(styles.visible), 150 + i * 130)
    })
  }, [])

  const ref = (i) => (el) => { itemsRef.current[i] = el }

  return (
    <section className={styles.hero} id="home">
      <div className={`container ${styles.inner}`}>
        <div className={styles.fadeItem} ref={ref(0)}>
          <span className={styles.badge}>{personal.tagline}</span>
        </div>

        <div className={styles.fadeItem} ref={ref(1)}>
          <h1 className={styles.name}>
            {personal.shortName}
            <em className={styles.nameEm}>tosh</em>
            <br />
            <span className={styles.nameLast}>Bhardwaj</span>
          </h1>
        </div>

        <div className={styles.fadeItem} ref={ref(2)}>
          <p className={styles.role}>{personal.role}</p>
        </div>

        <div className={styles.fadeItem} ref={ref(3)}>
          <p className={styles.desc}>
            Building responsive, interactive interfaces with React & modern web tools.
            I focus on smooth user experiences, clean architecture, and pixel-perfect execution.
          </p>
        </div>

        <div className={styles.fadeItem} ref={ref(4)}>
          <div className={styles.btns}>
            <a href="#projects" className={styles.btnPrimary}>View Projects →</a>
            <a href="#contact"  className={styles.btnOutline}>Get in Touch</a>
          </div>
        </div>
      </div>

      <div className={styles.decoBlobTop} aria-hidden="true" />
      <div className={styles.decoBlobBot} aria-hidden="true" />
    </section>
  )
}
