import { formatMoney } from '../../../shared/lib'
import styles from './CategoryChart.module.css'

export function CategoryChart({ items }) {
  if (!items.length) {
    return (
      <section className={styles.card}>
        <p className={styles.empty}>Немає транзакцій за цією категорією у вибраному періоді</p>
      </section>
    )
  }

  const maxAmount = Math.max(...items.map((item) => item.amount), 1)

  return (
    <section className={styles.card}>
      <div className={styles.chart}>
        {items.map((item, index) => {
          const heightPercent = Math.max(Math.round((item.amount / maxAmount) * 100), 6)
          const isAccent = index % 3 === 0

          return (
            <div key={item.label} className={styles.column}>
              <span className={styles.value}>{formatMoney(item.amount)} грн</span>
              <div className={styles.barTrack}>
                <div className={isAccent ? `${styles.bar} ${styles.accent}` : styles.bar} style={{ height: `${heightPercent}%` }} />
              </div>
              <span className={styles.label}>{item.label}</span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
