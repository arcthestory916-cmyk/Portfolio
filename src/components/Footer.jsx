import { personal } from '../data/portfolio'
import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.inner}>
          <p className={styles.copy}>
            © {year} {personal.name} &nbsp;·&nbsp; Crafted with care
          </p>
          <a href="#home" className={styles.top}>Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
