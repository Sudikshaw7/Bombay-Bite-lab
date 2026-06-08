import React from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useCartStore } from '../../store/cartStore.js'
import styles from './Order.module.css'

export default function Order() {
  const { items, removeItem, updateQty, clearCart, total, count } = useCartStore()
  const t = total()

  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Your Order
        </motion.h1>

        {items.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>◇</span>
            <p>Your order is empty</p>
            <Link to="/menu" className={styles.btnGold}>Browse the Menu</Link>
          </div>
        ) : (
          <div className={styles.layout}>
            <div className={styles.items}>
              <AnimatePresence>
                {items.map(item => (
                  <motion.div
                    key={item.id}
                    className={styles.item}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20, height: 0, marginBottom: 0 }}
                    layout
                  >
                    <div
                      className={styles.itemThumb}
                      style={{ background: `${item.color}30` }}
                    />
                    <div className={styles.itemInfo}>
                      <h3>{item.name}</h3>
                      <span>₹{item.price * 83}</span>
                    </div>
                    <div className={styles.qtyControl}>
                      <button onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                    </div>
                    <span className={styles.lineTotal}>₹{item.price * item.qty * 83}</span>
                    <button
                      className={styles.removeBtn}
                      onClick={() => removeItem(item.id)}
                      aria-label="Remove item"
                    >
                      ✕
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>

              <button className={styles.clearBtn} onClick={clearCart}>
                Clear all
              </button>
            </div>

            <div className={styles.summary}>
              <h2>Summary</h2>
              <div className={styles.summaryRow}>
                <span>Subtotal ({count()} items)</span>
                <span>₹{t * 83}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Taxes (5%)</span>
                <span>₹{Math.round(t * 83 * 0.05)}</span>
              </div>
              <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
                <span>Total</span>
                <span>₹{Math.round(t * 83 * 1.05)}</span>
              </div>
              <button className={styles.checkoutBtn}>
                Proceed to Checkout
              </button>
              <Link to="/menu" className={styles.continueLink}>
                + Add more items
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
