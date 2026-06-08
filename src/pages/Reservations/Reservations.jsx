import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import styles from './Reservations.module.css'

const schema = z.object({
  name:    z.string().min(2, 'Please enter your name'),
  email:   z.string().email('Enter a valid email'),
  phone:   z.string().min(10, 'Enter a valid phone number'),
  date:    z.string().min(1, 'Please select a date'),
  time:    z.string().min(1, 'Please select a time'),
  guests:  z.string().min(1, 'Select number of guests'),
  notes:   z.string().optional(),
})

const timeSlots = ['6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM']

export default function Reservations() {
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) })

  const onSubmit = async (data) => {
    // Replace with real API call
    await new Promise(r => setTimeout(r, 800))
    console.log('Reservation:', data)
    setSubmitted(true)
  }

  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <motion.div
          className={styles.hero}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1>Reserve a Table</h1>
          <p>Book your experience at Ember & Oak. We'll confirm within 24 hours.</p>
        </motion.div>

        {submitted ? (
          <motion.div
            className={styles.success}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <span className={styles.successIcon}>✦</span>
            <h2>Reservation Received</h2>
            <p>Thank you! We'll send a confirmation to your email shortly.</p>
          </motion.div>
        ) : (
          <motion.form
            className={styles.form}
            onSubmit={handleSubmit(onSubmit)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <div className={styles.row}>
              <div className={styles.field}>
                <label>Full Name</label>
                <input {...register('name')} placeholder="Your name" />
                {errors.name && <span className={styles.error}>{errors.name.message}</span>}
              </div>
              <div className={styles.field}>
                <label>Email</label>
                <input {...register('email')} type="email" placeholder="you@example.com" />
                {errors.email && <span className={styles.error}>{errors.email.message}</span>}
              </div>
            </div>

            <div className={styles.row}>
              <div className={styles.field}>
                <label>Phone</label>
                <input {...register('phone')} type="tel" placeholder="+91 98765 43210" />
                {errors.phone && <span className={styles.error}>{errors.phone.message}</span>}
              </div>
              <div className={styles.field}>
                <label>Number of Guests</label>
                <select {...register('guests')}>
                  <option value="">Select guests</option>
                  {[1,2,3,4,5,6,7,8].map(n => (
                    <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>
                  ))}
                </select>
                {errors.guests && <span className={styles.error}>{errors.guests.message}</span>}
              </div>
            </div>

            <div className={styles.row}>
              <div className={styles.field}>
                <label>Date</label>
                <input
                  {...register('date')}
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                />
                {errors.date && <span className={styles.error}>{errors.date.message}</span>}
              </div>
              <div className={styles.field}>
                <label>Time</label>
                <select {...register('time')}>
                  <option value="">Select time</option>
                  {timeSlots.map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                {errors.time && <span className={styles.error}>{errors.time.message}</span>}
              </div>
            </div>

            <div className={styles.field}>
              <label>Special Requests <span>(optional)</span></label>
              <textarea
                {...register('notes')}
                rows={3}
                placeholder="Dietary requirements, celebrations, accessibility needs..."
              />
            </div>

            <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
              {isSubmitting ? 'Confirming...' : 'Confirm Reservation'}
            </button>
          </motion.form>
        )}
      </div>
    </main>
  )
}
