import React from 'react'
import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logo}>Ember <em>&</em> Oak</span>
          <p>Fine dining at its most memorable.</p>
        </div>

        <div className={styles.col}>
          <h4>Navigate</h4>
          <Link to="/menu">Menu</Link>
          <Link to="/reservations">Reservations</Link>
          <Link to="/order">Order Online</Link>
          <Link to="/about">About Us</Link>
        </div>

        <div className={styles.col}>
          <h4>Hours</h4>
          <span>Mon – Thu: 6pm – 11pm</span>
          <span>Fri – Sat: 6pm – 12am</span>
          <span>Sunday: 5pm – 10pm</span>
        </div>

        <div className={styles.col}>
          <h4>Contact</h4>
          <span>12 Ashwood Lane</span>
          <span>+91 98765 43210</span>
          <span>hello@emberandoak.in</span>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} Ember & Oak. All rights reserved.</span>
      </div>
    </footer>
  )
}
