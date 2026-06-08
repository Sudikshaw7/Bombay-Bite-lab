import React from 'react'
import { motion } from 'framer-motion'
import styles from './About.module.css'

const team = [
  { name: 'Arjun Mehta', role: 'Head Chef', bio: '20 years across Michelin-starred kitchens in Paris, Tokyo and Mumbai.' },
  { name: 'Priya Nair', role: 'Pastry Chef', bio: 'Trained at Le Cordon Bleu. Creator of our signature dessert menu.' },
  { name: 'Ravi Sharma', role: 'Sommelier', bio: 'Curates our 300-label cellar with an eye for emerging Indian vintages.' },
]

export default function About() {
  return (
    <main className={styles.page}>
      <section className={styles.story}>
        <motion.div
          className={styles.storyText}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className={styles.eyebrow}>Our Story</p>
          <h1>Born from a love of fire and craft</h1>
          <p>
            Ember & Oak began as a conversation between two chefs who believed fine dining
            didn't have to be formal. Since 2019, we've been crafting tasting menus that
            tell the story of India's finest produce — shaped by live fire, wood smoke,
            and quiet obsession.
          </p>
          <p>
            Every ingredient is sourced within 200km. Every dish is redesigned each week.
            Nothing on our menu is more than seven days old.
          </p>
        </motion.div>
        <motion.div
          className={styles.storyVisual}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className={styles.statGrid}>
            {[
              { n: '2019', label: 'Founded' },
              { n: '4.9', label: 'Avg rating' },
              { n: '200km', label: 'Sourcing radius' },
              { n: '52', label: 'Menus per year' },
            ].map(s => (
              <div key={s.n} className={styles.stat}>
                <span>{s.n}</span>
                <p>{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className={styles.team}>
        <h2>The Team</h2>
        <div className={styles.teamGrid}>
          {team.map((t, i) => (
            <motion.div
              key={t.name}
              className={styles.teamCard}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className={styles.avatar}>
                {t.name.split(' ').map(n => n[0]).join('')}
              </div>
              <h3>{t.name}</h3>
              <p className={styles.role}>{t.role}</p>
              <p className={styles.bio}>{t.bio}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  )
}
