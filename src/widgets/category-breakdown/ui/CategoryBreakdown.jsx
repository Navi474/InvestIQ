import { formatMoney } from '../../../shared/lib'
import { CategoryIcon } from './CategoryIcon'
import styles from './CategoryBreakdown.module.css'

export function CategoryBreakdown({ type, onToggleType, items, selectedId, onSelect }) {
  const title = type === 'expense' ? 'ВИТРАТИ' : 'ДОХОДИ'

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <button type="button" className={styles.navBtn} onClick={onToggleType}>‹</button>
        <h2 className={styles.title}>{title}</h2>
        <button type="button" className={styles.navBtn} onClick={onToggleType}>›</button>
      </div>

      {items.length === 0 ? (
        <p className={styles.empty}>Немає категорій за цей період</p>
      ) : (
        <ul className={styles.grid}>
          {items.map((item) => {
            const isActive = item.id === selectedId
            return (
              <li key={item.id}>
                <button type="button" className={isActive ? `${styles.item} ${styles.active}` : styles.item} onClick={() => onSelect(item.id)}>
                  <span className={styles.amount}>{formatMoney(item.total)}</span>
                  <span className={styles.iconBox}><CategoryIcon id={item.id} /></span>
                  <span className={styles.name}>{item.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
