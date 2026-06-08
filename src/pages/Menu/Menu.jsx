import React, { useState, lazy, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCartStore } from '../../store/cartStore.js'
import { menuData } from '../../store/menuData.js'
import styles from './Menu.module.css'

const DishViewer = lazy(() => import('../../components/DishViewer/DishViewer.jsx'))

const categories = ['all', 'starters', 'mains', 'desserts']

export default function Menu() {
  const [category, setCategory] = useState('all')
  const [selected, setSelected] = useState(null)
  const addItem = useCartStore(s => s.addItem)

  const dishes = category === 'all'
    ? [...menuData.starters, ...menuData.mains, ...menuData.desserts]
    : menuData[category] ?? []

  const handleAdd = (dish) => {
    addItem(dish)
    // Flash feedback
    const el = document.getElementById(`add-${dish.id}`)
    if (el) { el.textContent = 'Added!'; setTimeout(() => { el.textContent = `+ Add` }, 1200) }
  }

  return (
    <main className={styles.page}>
      <div className={styles.header}>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          The Menu
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Click any dish to see it in 3D
        </motion.p>

        <div className={styles.filters}>
          {categories.map(c => (
            <button
              key={c}
              className={`${styles.filter} ${category === c ? styles.active : ''}`}
              onClick={() => setCategory(c)}
            >
              {c.charAt(0).toUpperCase() + c.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.layout}>
        {/* Dish grid */}
        <div className={styles.grid}>
          {dishes.map((dish, i) => (
            <motion.div
              key={dish.id}
              className={`${styles.card} ${selected?.id === dish.id ? styles.selectedCard : ''}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelected(dish)}
            >
              <div
                className={styles.cardThumb}
                style={{ background: `linear-gradient(135deg, ${dish.color}40 0%, ${dish.accentColor}20 100%)` }}
              >
                <span className={styles.thumbIcon}>◈</span>
              </div>
              <div className={styles.cardBody}>
                <div className={styles.cardTop}>
                  <h3>{dish.name}</h3>
                  <span className={styles.price}>₹{dish.price * 83}</span>
                </div>
                <p>{dish.desc}</p>
                <button
                  id={`add-${dish.id}`}
                  className={styles.addBtn}
                  onClick={e => { e.stopPropagation(); handleAdd(dish) }}
                >
                  + Add
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 3D viewer panel */}
        <AnimatePresence>
          {selected && (
            <motion.aside
              className={styles.viewer}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.4 }}
            >
              <button className={styles.closeBtn} onClick={() => setSelected(null)}>✕</button>
              <Suspense fallback={<div className={styles.loading}>Loading 3D...</div>}>
                <DishViewer dish={selected} />
              </Suspense>
              <div className={styles.viewerInfo}>
                <h2>{selected.name}</h2>
                <p>{selected.desc}</p>
                <div className={styles.viewerFooter}>
                  <span className={styles.viewerPrice}>₹{selected.price * 83}</span>
                  <button className={styles.viewerAdd} onClick={() => handleAdd(selected)}>
                    Add to Order
                  </button>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </main>
  )
}
